import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import https from 'https';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection pool
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'vortexa',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
const testConnection = async () => {
  try {
    const [rows] = await db.execute('SELECT 1 as test');
    console.log('✅ Database connected successfully');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('💡 Make sure:');
    console.error('   1. MySQL server is running');
    console.error('   2. Database exists and schema has been imported from database/schema.sql');
    console.error('   3. DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME in .env are correct');
    return false;
  }
};

// JWT middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Middleware to check admin role
const requireAdmin = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    req.user = user;
    next();
  });
};

// ============ AUTH ROUTES ============
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, full_name } = req.body;
    
    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required' });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }
    
    // Check if user already exists
    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE email = ? OR username = ?',
      [email, username]
    );
    
    if (existingUsers && existingUsers.length > 0) {
      return res.status(400).json({ error: 'User with this email or username already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [result] = await db.execute(
      'INSERT INTO users (username, email, password, full_name) VALUES (?, ?, ?, ?)',
      [username, email, hashedPassword, full_name || null]
    );
    
    res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    const [users] = await db.execute(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    
    if (!users || users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const user = users[0];
    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );
    
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        username: user.username, 
        email: user.email, 
        full_name: user.full_name,
        role: user.role,
        profile_picture: user.profile_picture || null
      } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user profile
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const { username, full_name, profile_picture } = req.body;
    const userId = req.user.id;
    
    // Validation
    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }
    
    // Get current user email (email cannot be changed)
    const [currentUsers] = await db.execute(
      'SELECT email FROM users WHERE id = ?',
      [userId]
    );
    
    if (!currentUsers || currentUsers.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const currentEmail = currentUsers[0].email;
    
    // Check if username is already taken by another user
    const [usernameCheck] = await db.execute(
      'SELECT id FROM users WHERE username = ? AND id != ? LIMIT 1',
      [username, userId]
    );
    
    if (usernameCheck && usernameCheck.length > 0) {
      return res.status(400).json({ error: 'Username already taken' });
    }
    
    // Build update query dynamically
    const updateFields = ['username = ?', 'full_name = ?'];
    const updateValues = [username, full_name || null];
    
    // Add profile_picture if provided
    if (profile_picture) {
      updateFields.push('profile_picture = ?');
      updateValues.push(profile_picture);
    }
    
    updateValues.push(userId);
    
    // Update user
    await db.execute(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );
    
    const [updatedUsers] = await db.execute(
      'SELECT id, username, email, full_name, role, profile_picture FROM users WHERE id = ?',
      [userId]
    );
    
    if (!updatedUsers || updatedUsers.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ 
      message: 'Profile updated successfully',
      user: updatedUsers[0]
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Change password
app.put('/api/auth/change-password', authenticateToken, async (req, res) => {
  try {
    const { current_password, new_password, confirm_password } = req.body;
    const userId = req.user.id;
    
    // Validation
    if (!current_password || !new_password || !confirm_password) {
      return res.status(400).json({ error: 'Current password, new password, and confirm password are required' });
    }
    
    if (new_password.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters' });
    }
    
    if (new_password !== confirm_password) {
      return res.status(400).json({ error: 'New password and confirm password do not match' });
    }
    
    // Get current user password
    const [users] = await db.execute(
      'SELECT password FROM users WHERE id = ?',
      [userId]
    );
    
    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Verify current password
    const validPassword = await bcrypt.compare(current_password, users[0].password);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }
    
    // Hash new password
    const hashedPassword = await bcrypt.hash(new_password, 10);
    
    // Update password
    await db.execute(
      'UPDATE users SET password = ? WHERE id = ?',
      [hashedPassword, userId]
    );
    
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ============ NEWS ROUTES ============
// Create sample rock news (for testing/fallback)
app.post('/api/news/sample', async (req, res) => {
  try {
    const sampleNews = [
      {
        title: 'Metallica Announces 2025 World Tour: First Stadium Shows in 5 Years',
        content: 'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia. The tour will kick off in May 2025 and includes stops in major cities worldwide. Fans can expect to hear classic hits from their extensive catalog, including songs from their latest album "72 Seasons".',
        image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
        author: 'Rock News Desk',
        category: 'Rock'
      },
      {
        title: 'AC/DC Reunion: Brian Johnson Returns for New Album and Tour',
        content: 'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour. Fans worldwide are celebrating the return of the iconic frontman. The band is set to release new material and embark on a global tour starting in 2025.',
        image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
        author: 'Rock Editor',
        category: 'Rock'
      },
      {
        title: 'Foo Fighters Release First Single Since Taylor Hawkins\' Passing',
        content: 'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins. The emotional single pays tribute to their late bandmate while showcasing the band\'s resilience. The track has received critical acclaim and emotional responses from fans worldwide.',
        image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
        author: 'Music Correspondent',
        category: 'Rock'
      },
      {
        title: 'Guns N\' Roses Axl Rose Opens Up About Band\'s Reunion Journey',
        content: 'In an exclusive interview, Axl Rose discusses the challenges and triumphs of reuniting with Slash and Duff McKagan, and what fans can expect from the legendary rock band\'s future. The band has been touring extensively and working on new material.',
        image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
        author: 'Rock Journalist',
        category: 'Rock'
      },
      {
        title: 'Led Zeppelin\'s Unreleased Tracks to Be Released in 2025',
        content: 'The legendary band has announced plans to release previously unheard material from their archives, giving fans a rare glimpse into the creative process of one of rock\'s greatest bands. The collection will include studio outtakes, alternate versions, and never-before-heard compositions.',
        image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
        author: 'Classic Rock Writer',
        category: 'Rock'
      },
      {
        title: 'The Rolling Stones Announce 60th Anniversary Celebration Tour',
        content: 'Mick Jagger and the band are set to embark on their most ambitious tour yet, celebrating six decades of rock and roll excellence with shows across the globe. The tour will feature special guest appearances and a setlist spanning their entire career.',
        image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
        author: 'Music Reporter',
        category: 'Rock'
      },
      {
        title: 'Black Sabbath\'s Tony Iommi Reveals Plans for Final Album',
        content: 'The legendary guitarist discusses the band\'s future and his approach to creating one last masterpiece. Iommi shares insights into the creative process and what fans can expect from this final chapter in Black Sabbath\'s storied career.',
        image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
        author: 'Heavy Metal Reporter',
        category: 'Rock'
      },
      {
        title: 'Iron Maiden Announces New Album and European Tour Dates',
        content: 'The British heavy metal legends have announced their first new studio album in several years, along with an extensive European tour. The band promises to deliver their signature sound with new material that honors their legacy while pushing forward.',
        image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
        author: 'Metal News',
        category: 'Rock'
      }
    ];
    
    const savedArticles = [];
    for (const newsItem of sampleNews) {
      try {
        const [existing] = await db.execute(
          'SELECT id FROM news WHERE title = ? LIMIT 1',
          [newsItem.title]
        );
        
        if (!existing || existing.length === 0) {
          const [result] = await db.execute(
            'INSERT INTO news (title, content, image_url, author, category, views) VALUES (?, ?, ?, ?, ?, ?)',
            [newsItem.title, newsItem.content, newsItem.image_url, newsItem.author, newsItem.category, 0]
          );
          
          if (result && result.insertId) {
            savedArticles.push({ id: result.insertId, title: newsItem.title });
          }
        }
      } catch (err) {
        console.error('Error saving sample news:', err.message);
      }
    }
    
    res.json({ 
      message: `Created ${savedArticles.length} sample news articles`,
      saved: savedArticles.length,
      articles: savedArticles
    });
  } catch (error) {
    console.error('Sample news creation error:', error);
    res.status(500).json({ 
      error: 'Failed to create sample news',
      message: error.message 
    });
  }
});

// Get news directly from News API (without saving to DB)
app.get('/api/news/api', async (req, res) => {
  try {
    const NEWS_API_KEY = '488c7a080b79400c8f7e87cac1c78aee';
    
    // Helper function to fetch from News API using https
    const fetchNewsAPI = (url) => {
      return new Promise((resolve, reject) => {
        https.get(url, (res) => {
          let data = '';
          res.on('data', (chunk) => { data += chunk; });
          res.on('end', () => {
            try {
              const jsonData = JSON.parse(data);
              if (res.statusCode !== 200) {
                reject(new Error(`HTTP ${res.statusCode}: ${jsonData.message || 'Unknown error'}`));
                return;
              }
              resolve(jsonData);
            } catch (e) {
              reject(new Error('Failed to parse JSON response: ' + e.message));
            }
          });
        }).on('error', (err) => {
          reject(err);
        });
      });
    };
    
    // Try top-headlines first
    let articles = [];
    try {
      const topHeadlinesUrl = `https://newsapi.org/v2/top-headlines?category=entertainment&language=en&pageSize=30&apiKey=${NEWS_API_KEY}`;
      const data = await fetchNewsAPI(topHeadlinesUrl);
      if (data.status !== 'error' && data.articles) {
        articles = data.articles.filter(article => {
          const title = (article.title || '').toLowerCase();
          const desc = (article.description || '').toLowerCase();
          return title.includes('rock') || title.includes('music') || title.includes('band') ||
                 desc.includes('rock') || desc.includes('music') || desc.includes('band');
        });
      }
    } catch (err) {
      console.error('Error fetching top-headlines:', err.message);
    }
    
    // Transform to match our format
    const transformedNews = articles.slice(0, 20).map((article, index) => ({
      id: index + 1000, // Temporary ID
      title: article.title,
      content: article.description + (article.content ? '\n\n' + article.content.substring(0, 500) : ''),
      image_url: article.urlToImage,
      author: article.author || article.source?.name || 'News API',
      category: 'Rock',
      views: 0,
      date: article.publishedAt,
      created_at: article.publishedAt
    }));
    
    // If no articles from API, return sample news
    if (transformedNews.length === 0) {
      const sampleNews = [
        {
          id: 1,
          title: 'Metallica Announces 2025 World Tour: First Stadium Shows in 5 Years',
          content: 'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia. The tour will kick off in May 2025 and includes stops in major cities worldwide. Fans can expect to hear classic hits from their extensive catalog, including songs from their latest album "72 Seasons".',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Rock News Desk',
          category: 'Rock',
          views: 0,
          date: new Date().toISOString(),
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          title: 'AC/DC Reunion: Brian Johnson Returns for New Album and Tour',
          content: 'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour. Fans worldwide are celebrating the return of the iconic frontman. The band is set to release new material and embark on a global tour starting in 2025.',
          image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          author: 'Rock Editor',
          category: 'Rock',
          views: 0,
          date: new Date().toISOString(),
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          title: 'Foo Fighters Release First Single Since Taylor Hawkins\' Passing',
          content: 'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins. The emotional single pays tribute to their late bandmate while showcasing the band\'s resilience. The track has received critical acclaim and emotional responses from fans worldwide.',
          image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
          author: 'Music Correspondent',
          category: 'Rock',
          views: 0,
          date: new Date().toISOString(),
          created_at: new Date().toISOString()
        }
      ];
      return res.json(sampleNews);
    }
    
    res.json(transformedNews);
  } catch (error) {
    console.error('News API error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch news from News API',
      message: error.message 
    });
  }
});

// Fetch news from News API and sync with database
app.get('/api/news/fetch', async (req, res) => {
  try {
    const NEWS_API_KEY = '488c7a080b79400c8f7e87cac1c78aee';
    // Keywords untuk mencari berita seputar rock music
    const keywords = [
      'rock band', 
      'rock music', 
      'rock concert',
      'rock festival',
      'rock singer',
      'rock vocalist',
      'rock guitarist',
      'heavy metal',
      'hard rock',
      'classic rock',
      'alternative rock',
      'punk rock',
      'progressive rock',
      'metallica', 
      'AC/DC',
      'led zeppelin', 
      'guns n roses',
      'foo fighters', 
      'black sabbath', 
      'queen', 
      'rolling stones',
      'iron maiden',
      'pink floyd',
      'nirvana',
      'pearl jam',
      'red hot chili peppers',
      'def leppard',
      'aerosmith',
      'kiss',
      'van halen',
      'the who',
      'deep purple',
      'judas priest',
      'megadeth',
      'slayer',
      'tool',
      'system of a down',
      'linkin park',
      'green day',
      'beatles',
      'david bowie',
      'jimi hendrix',
      'ozzy osbourne',
      'bruce springsteen',
      'bon jovi',
      'u2',
      'radiohead',
      'muse',
      'arctic monkeys',
      'the killers',
      'my chemical romance',
      'fall out boy',
      'evanescence',
      'disturbed',
      'godsmack',
      'breaking benjamin',
      'three days grace',
      'shinedown',
      'five finger death punch',
      'avenged sevenfold',
      'slipknot',
      'korn',
      'limp bizkit',
      'rage against the machine',
      'soundgarden',
      'alice in chains',
      'stone temple pilots',
      'smashing pumpkins',
      'nine inch nails',
      'the cure',
      'deftones',
      'incubus',
      'papa roach',
      'seether',
      'staind',
      'chevelle',
      'alter bridge',
      'volbeat',
      'ghost',
      'halestorm',
      'opeth',
      'dream theater',
      'rush',
      'yes',
      'genesis',
      'king crimson',
      'jethro tull',
      'the doors',
      'cream',
      'the kinks',
      'fleetwood mac',
      'journey',
      'foreigner',
      'boston',
      'heart',
      'pat benatar',
      'joan jett',
      'the clash',
      'sex pistols',
      'the ramones',
      'bad religion',
      'the offspring',
      'weezer',
      'the white stripes',
      'the strokes',
      'the black keys',
      'jack white',
      'queens of the stone age',
      'iggy pop',
      'lou reed',
      'velvet underground',
      'patti smith',
      'rem',
      'the smiths',
      'new order',
      'joy division'
    ];
    
    // Helper function to fetch from News API using https
    const fetchNewsAPI = (url) => {
      return new Promise((resolve, reject) => {
        https.get(url, (res) => {
          let data = '';
          res.on('data', (chunk) => { data += chunk; });
          res.on('end', () => {
            try {
              const jsonData = JSON.parse(data);
              if (res.statusCode !== 200) {
                reject(new Error(`HTTP ${res.statusCode}: ${jsonData.message || 'Unknown error'}`));
                return;
              }
              resolve(jsonData);
            } catch (e) {
              reject(new Error('Failed to parse JSON response: ' + e.message));
            }
          });
        }).on('error', (err) => {
          reject(err);
        });
      });
    };
    
    // Try both /everything and /top-headlines endpoints
    const fetchPromises = [];
    
    // Try /top-headlines first (usually free tier)
    try {
      const topHeadlinesUrl = `https://newsapi.org/v2/top-headlines?category=entertainment&language=en&pageSize=20&apiKey=${NEWS_API_KEY}`;
      console.log('Fetching top headlines...');
      fetchPromises.push(
        fetchNewsAPI(topHeadlinesUrl)
          .then(data => {
            console.log(`Received ${data.articles?.length || 0} articles from top-headlines`);
            if (data.status === 'error') {
              console.error('News API error:', data.message);
              return [];
            }
            // Filter for rock/music related articles
            const rockKeywords = ['rock', 'music', 'band', 'concert', 'festival', 'singer', 'vocalist', 'guitarist', 
              'metal', 'metallica', 'acdc', 'led zeppelin', 'queen', 'nirvana', 'pink floyd', 'guns n roses',
              'foo fighters', 'black sabbath', 'rolling stones', 'iron maiden', 'pearl jam', 'red hot chili peppers',
              'def leppard', 'aerosmith', 'kiss', 'van halen', 'the who', 'deep purple', 'judas priest', 'megadeth',
              'slayer', 'tool', 'system of a down', 'linkin park', 'green day', 'beatles', 'david bowie', 'jimi hendrix',
              'ozzy osbourne', 'bruce springsteen', 'bon jovi', 'u2', 'radiohead', 'muse', 'arctic monkeys', 'tour',
              'album', 'single', 'ep', 'release', 'new song', 'live performance', 'gig', 'show'];
            
            return (data.articles || []).filter(article => {
              const title = (article.title || '').toLowerCase();
              const desc = (article.description || '').toLowerCase();
              const content = (article.content || '').toLowerCase();
              
              // Check if article contains any rock-related keywords
              return rockKeywords.some(keyword => 
                title.includes(keyword) || desc.includes(keyword) || content.includes(keyword)
              );
            });
          })
          .catch(err => {
            console.error('Error fetching top-headlines:', err.message);
            return [];
          })
      );
    } catch (err) {
      console.error('Error setting up top-headlines fetch:', err.message);
    }
    
    // Try /everything endpoint with priority keywords (top 10 most relevant)
    const priorityKeywords = [
      'rock band',
      'rock music',
      'rock concert',
      'metallica',
      'AC/DC',
      'led zeppelin',
      'guns n roses',
      'foo fighters',
      'black sabbath',
      'queen',
      'rolling stones',
      'iron maiden',
      'pink floyd',
      'nirvana',
      'pearl jam',
      'red hot chili peppers',
      'aerosmith',
      'kiss',
      'van halen',
      'the who',
      'deep purple',
      'judas priest',
      'megadeth',
      'slayer',
      'tool',
      'system of a down',
      'linkin park',
      'green day',
      'beatles',
      'david bowie',
      'jimi hendrix',
      'ozzy osbourne',
      'bruce springsteen',
      'bon jovi',
      'u2',
      'radiohead',
      'muse',
      'arctic monkeys',
      'the killers',
      'my chemical romance',
      'fall out boy',
      'evanescence',
      'disturbed',
      'godsmack',
      'breaking benjamin',
      'three days grace',
      'shinedown',
      'five finger death punch',
      'avenged sevenfold',
      'slipknot',
      'korn',
      'limp bizkit',
      'rage against the machine',
      'soundgarden',
      'alice in chains',
      'stone temple pilots',
      'smashing pumpkins',
      'nine inch nails',
      'the cure',
      'deftones',
      'incubus',
      'papa roach',
      'seether',
      'staind',
      'chevelle',
      'alter bridge',
      'volbeat',
      'ghost',
      'halestorm',
      'opeth',
      'dream theater',
      'rush',
      'yes',
      'genesis',
      'king crimson',
      'jethro tull',
      'the doors',
      'cream',
      'the kinks',
      'fleetwood mac',
      'journey',
      'foreigner',
      'boston',
      'heart',
      'pat benatar',
      'joan jett',
      'the clash',
      'sex pistols',
      'the ramones',
      'bad religion',
      'the offspring',
      'weezer',
      'the white stripes',
      'the strokes',
      'the black keys',
      'jack white',
      'queens of the stone age',
      'iggy pop',
      'lou reed',
      'velvet underground',
      'patti smith',
      'rem',
      'the smiths',
      'new order',
      'joy division'
    ];
    
    // Fetch from /everything endpoint with top 10 priority keywords
    priorityKeywords.slice(0, 10).forEach(keyword => {
      fetchPromises.push(
        fetchNewsAPI(`https://newsapi.org/v2/everything?q=${encodeURIComponent(keyword)}&language=en&sortBy=publishedAt&pageSize=10&apiKey=${NEWS_API_KEY}`)
          .then(data => {
            console.log(`Received ${data.articles?.length || 0} articles for "${keyword}"`);
            if (data.status === 'error') {
              console.error(`News API error for "${keyword}":`, data.message);
              return [];
            }
            return data.articles || [];
          })
          .catch(err => {
            console.error(`Error fetching for keyword "${keyword}":`, err.message);
            return [];
          })
      );
    });
    
    const results = await Promise.all(fetchPromises);
    const allArticles = results.flat();
    
    // Remove duplicates based on title
    const uniqueArticles = Array.from(
      new Map(allArticles.filter(a => a && a.title).map(article => [article.title, article])).values()
    );
    
    // Save to database
    const savedArticles = [];
    for (const article of uniqueArticles.slice(0, 30)) {
      try {
        if (!article.title || !article.description) continue;
        
        // Check if article already exists
        const [existing] = await db.execute(
          'SELECT id FROM news WHERE title = ? LIMIT 1',
          [article.title]
        );
        
        if (!existing || existing.length === 0) {
          const content = article.description + (article.content ? '\n\n' + article.content.substring(0, 1000) : '');
          const excerpt = article.description ? article.description.substring(0, 200) : null;
          
          // Use the image from News API, or fallback to a relevant rock music image
          let imageUrl = article.urlToImage;
          if (!imageUrl) {
            // Fallback to relevant rock music images based on keywords in title
            const titleLower = article.title.toLowerCase();
            if (titleLower.includes('metallica') || titleLower.includes('metal')) {
              imageUrl = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80';
            } else if (titleLower.includes('concert') || titleLower.includes('tour') || titleLower.includes('live')) {
              imageUrl = 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80';
            } else if (titleLower.includes('album') || titleLower.includes('release') || titleLower.includes('song')) {
              imageUrl = 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80';
            } else {
              imageUrl = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
            }
          }
          
          // Insert with featured and excerpt columns
          const [result] = await db.execute(
            'INSERT INTO news (title, content, image_url, author, category, views, featured, excerpt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [article.title, content, imageUrl, article.author || article.source?.name || 'News API', 'Rock', 0, false, excerpt]
          );
          
          if (result && result.insertId) {
            savedArticles.push({ id: result.insertId, title: article.title });
          }
        }
      } catch (err) {
        console.error('Error saving article:', err.message);
      }
    }
    
    // If no articles were fetched or very few, add more sample rock news
    if (savedArticles.length < 10) {
      const sampleNews = [
        {
          title: 'Metallica Announces 2025 World Tour: First Stadium Shows in 5 Years',
          content: 'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia. The tour will kick off in May 2025 and includes stops in major cities worldwide. Fans can expect to hear classic hits from their extensive catalog, including songs from their latest album "72 Seasons".',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Rock News Desk',
          category: 'Rock'
        },
        {
          title: 'AC/DC Reunion: Brian Johnson Returns for New Album and Tour',
          content: 'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour. Fans worldwide are celebrating the return of the iconic frontman. The band is set to release new material and embark on a global tour starting in 2025.',
          image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          author: 'Rock Editor',
          category: 'Rock'
        },
        {
          title: 'Foo Fighters Release First Single Since Taylor Hawkins\' Passing',
          content: 'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins. The emotional single pays tribute to their late bandmate while showcasing the band\'s resilience. The track has received critical acclaim and emotional responses from fans worldwide.',
          image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
          author: 'Music Correspondent',
          category: 'Rock'
        },
        {
          title: 'Guns N\' Roses Axl Rose Opens Up About Band\'s Reunion Journey',
          content: 'In an exclusive interview, Axl Rose discusses the challenges and triumphs of reuniting with Slash and Duff McKagan, and what fans can expect from the legendary rock band\'s future. The band has been touring extensively and working on new material.',
          image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
          author: 'Rock Journalist',
          category: 'Rock'
        },
        {
          title: 'Led Zeppelin\'s Unreleased Tracks to Be Released in 2025',
          content: 'The legendary band has announced plans to release previously unheard material from their archives, giving fans a rare glimpse into the creative process of one of rock\'s greatest bands. The collection will include studio outtakes, alternate versions, and never-before-heard compositions.',
          image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
          author: 'Classic Rock Writer',
          category: 'Rock'
        },
        {
          title: 'The Rolling Stones Announce 60th Anniversary Celebration Tour',
          content: 'Mick Jagger and the band are set to embark on their most ambitious tour yet, celebrating six decades of rock and roll excellence with shows across the globe. The tour will feature their greatest hits spanning their entire career.',
          image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
          author: 'Music Reporter',
          category: 'Rock'
        },
        {
          title: 'Rock & Roll Hall of Fame 2025 Inductees Announced',
          content: 'This year\'s class includes some of the most influential artists in rock history, with ceremonies set to take place in Cleveland later this year. The inductees represent various eras and styles of rock music.',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Music Editor',
          category: 'Rock'
        },
        {
          title: 'Black Sabbath\'s Tony Iommi Reveals Plans for Final Album',
          content: 'The legendary guitarist discusses the band\'s future and his approach to creating one last masterpiece. This will be the final studio album from the band that defined heavy metal.',
          image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
          author: 'Heavy Metal Reporter',
          category: 'Rock'
        },
        {
          title: 'Red Hot Chili Peppers Break Record with 17th Studio Album',
          content: 'The funk-rock legends continue their incredible run with another chart-topping release, proving that age is just a number when it comes to creating timeless music. The album features their signature blend of funk, rock, and alternative sounds.',
          image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          author: 'Alternative Rock Writer',
          category: 'Rock'
        },
        {
          title: 'Queen + Adam Lambert Announce Epic World Tour Dates',
          content: 'The iconic collaboration between Queen and Adam Lambert continues to captivate audiences worldwide with their spectacular live performances and faithful renditions of classic hits. The tour will visit major cities across multiple continents.',
          image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
          author: 'Rock News Desk',
          category: 'Rock'
        },
        {
          title: 'Pink Floyd\'s Dark Side of the Moon Celebrates 50th Anniversary',
          content: 'Half a century after its release, the progressive rock masterpiece continues to influence generations of musicians and remains one of the best-selling albums of all time. Special anniversary editions and remastered versions are being released.',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Prog Rock Correspondent',
          category: 'Rock'
        },
        {
          title: 'The Who Announces Final Farewell Tour After 60 Years',
          content: 'After six decades of rock and roll, Pete Townshend and Roger Daltrey have announced what they say will be their final tour, giving fans one last chance to see the legendary band live. The tour will feature their greatest hits and deep cuts.',
          image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          author: 'Rock News Desk',
          category: 'Rock'
        },
        {
          title: 'Iron Maiden\'s Bruce Dickinson Returns to Stage After Cancer Battle',
          content: 'The metal legend makes triumphant return with powerful performance that moved fans to tears. After successfully battling cancer, Dickinson is back on stage with the band, delivering the powerful vocals that have defined Iron Maiden for decades.',
          image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
          author: 'Heavy Metal Editor',
          category: 'Rock'
        },
        {
          title: 'Pearl Jam Announces New Album and Summer Tour Dates',
          content: 'Eddie Vedder and the band are back with new material and an extensive summer tour that will take them across major festivals and arenas worldwide. The new album showcases their evolution while maintaining their signature sound.',
          image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
          author: 'Alternative Writer',
          category: 'Rock'
        },
        {
          title: 'System of a Down Announces First New Music in 18 Years',
          content: 'After nearly two decades, the Armenian-American metal band has finally released new material, much to the excitement of their dedicated fanbase worldwide. The new songs maintain their unique blend of metal, alternative, and Armenian influences.',
          image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
          author: 'Nu Metal Writer',
          category: 'Rock'
        },
        {
          title: 'Green Day Announces Dookie 30th Anniversary Tour',
          content: 'The punk rock icons celebrate three decades of their breakthrough album with a special tour featuring the album played in its entirety. The tour will revisit the songs that launched them into mainstream success.',
          image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
          author: 'Punk Rock Writer',
          category: 'Rock'
        },
        {
          title: 'Tool\'s Maynard James Keenan Discusses New Album Concept',
          content: 'The enigmatic frontman reveals the philosophical themes behind Tool\'s upcoming release and how the band continues to push musical boundaries. The new album explores themes of consciousness, evolution, and human experience.',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Progressive Rock Reporter',
          category: 'Rock'
        },
        {
          title: 'The Beatles\' Get Back Sessions: Rare Footage Released',
          content: 'Previously unseen footage from the legendary recording sessions offers fans an intimate look at the creative process behind one of music\'s greatest albums. The documentary provides new insights into the band\'s dynamics and creative process.',
          image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          author: 'Music Historian',
          category: 'Rock'
        },
        {
          title: 'Linkin Park Tribute Concert Honors Chester Bennington',
          content: 'Friends and fellow musicians come together to celebrate the life and music of the late frontman in an emotional tribute that moved thousands to tears. The concert featured performances of Linkin Park\'s greatest hits.',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Rock Editor',
          category: 'Rock'
        },
        {
          title: 'Slipknot Announces Knotfest Roadshow 2025',
          content: 'The masked metal band brings their annual festival experience to cities across North America and Europe. The festival features multiple stages, special guests, and the band\'s most intense live performances to date.',
          image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
          author: 'Heavy Metal Writer',
          category: 'Rock'
        },
        {
          title: 'Aerosmith\'s Steven Tyler Opens Up About Recovery Journey',
          content: 'The rock icon shares his personal story of overcoming addiction and how music has been his saving grace throughout the difficult journey. Tyler discusses his new memoir and upcoming projects with the band.',
          image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
          author: 'Rock Correspondent',
          category: 'Rock'
        },
        {
          title: 'Def Leppard and Journey Announce Co-Headlining Stadium Tour',
          content: 'Two of classic rock\'s biggest acts join forces for what promises to be one of the most epic tours of the summer, featuring all their greatest hits. The tour will visit major stadiums across North America.',
          image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
          author: 'Classic Rock Analyst',
          category: 'Rock'
        },
        {
          title: 'Nirvana\'s Nevermind: The Album That Changed Everything',
          content: 'Looking back at the grunge masterpiece that defined a generation and revolutionized rock music. The album\'s impact on music culture and its lasting influence on alternative rock is examined in a new documentary.',
          image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
          author: 'Grunge Historian',
          category: 'Rock'
        },
        {
          title: 'Ozzy Osbourne Announces Final Tour: No More Tours 2',
          content: 'The Prince of Darkness embarks on his final world tour, promising fans one last chance to experience his legendary live performances. The tour will feature songs from throughout his career with Black Sabbath and as a solo artist.',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          author: 'Heavy Metal Writer',
          category: 'Rock'
        }
      ];
      
      for (const newsItem of sampleNews) {
        try {
          const [existing] = await db.execute(
            'SELECT id FROM news WHERE title = ? LIMIT 1',
            [newsItem.title]
          );
          
          if (!existing || existing.length === 0) {
            const excerpt = newsItem.content ? newsItem.content.substring(0, 200) : null;
            // Use the image_url from newsItem (already set to appropriate images)
            const imageUrl = newsItem.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
            
            // Insert with featured and excerpt columns
            const [result] = await db.execute(
              'INSERT INTO news (title, content, image_url, author, category, views, featured, excerpt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
              [newsItem.title, newsItem.content, imageUrl, newsItem.author, newsItem.category, 0, false, excerpt]
            );
            
            if (result && result.insertId) {
              savedArticles.push({ id: result.insertId, title: newsItem.title });
            }
          }
        } catch (err) {
          console.error('Error saving sample news:', err.message);
        }
      }
    }
    
    res.json({ 
      message: `Fetched and saved ${savedArticles.length} new articles`,
      saved: savedArticles.length,
      total: uniqueArticles.length,
      articles: savedArticles,
      debug: {
        keywordsUsed: keywords.slice(0, 5),
        uniqueArticlesFound: uniqueArticles.length,
        articlesWithTitle: allArticles.filter(a => a && a.title).length,
        source: savedArticles.length > 0 && uniqueArticles.length === 0 ? 'sample_data' : 'news_api'
      }
    });
  } catch (error) {
    console.error('News API fetch error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch news from News API',
      message: error.message 
    });
  }
});

app.get('/api/news', async (req, res) => {
  try {
    const { category, limit } = req.query;
    
    let sql = 'SELECT * FROM news';
    const params = [];
    
    if (category) {
      sql += ' WHERE category = ?';
      params.push(category);
    }
    
    sql += ' ORDER BY created_at DESC';
    
    if (limit) {
      sql += ' LIMIT ?';
      params.push(parseInt(limit));
    }
    
    const [news] = await db.execute(sql, params);
    res.json(news || []);
  } catch (error) {
    console.error('News fetch error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

app.get('/api/news/:id', async (req, res) => {
  try {
    const [news] = await db.execute(
      'SELECT * FROM news WHERE id = ?',
      [req.params.id]
    );
    
    if (!news || news.length === 0) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    // Update views
    await db.execute(
      'UPDATE news SET views = views + 1 WHERE id = ?',
      [req.params.id]
    );
    
    const newsItem = news[0];
    
    // Get comments for this news
    const [comments] = await db.execute(
      'SELECT * FROM news_comments WHERE news_id = ? ORDER BY created_at ASC',
      [req.params.id]
    );
    
    // Get user data for comments
    const commentUserIds = [...new Set((comments || []).map(c => c.user_id).filter(Boolean))];
    let commentUsersMap = {};
    
    if (commentUserIds.length > 0) {
      const placeholders = commentUserIds.map(() => '?').join(',');
      const [commentUsers] = await db.execute(
        `SELECT id, username, full_name FROM users WHERE id IN (${placeholders})`,
        commentUserIds
      );
      
      if (commentUsers) {
        commentUsersMap = commentUsers.reduce((acc, user) => {
          acc[user.id] = user;
          return acc;
        }, {});
      }
    }
    
    // Transform comments with user data
    const transformedComments = (comments || []).map(comment => ({
      ...comment,
      username: commentUsersMap[comment.user_id]?.username || null,
      full_name: commentUsersMap[comment.user_id]?.full_name || null
    }));
    
    res.json({
      ...newsItem,
      comments: transformedComments
    });
  } catch (error) {
    console.error('News detail error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Post comment on news
app.post('/api/news/:id/comments', authenticateToken, async (req, res) => {
  try {
    const { content } = req.body;
    
    // Validation
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Comment content is required' });
    }
    
    // Check if news exists
    const [news] = await db.execute(
      'SELECT id FROM news WHERE id = ?',
      [req.params.id]
    );
    
    if (!news || news.length === 0) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    const [result] = await db.execute(
      'INSERT INTO news_comments (news_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content.trim()]
    );
    
    res.status(201).json({ message: 'Comment added successfully', commentId: result.insertId });
  } catch (error) {
    console.error('News comment creation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create news
app.post('/api/news', requireAdmin, async (req, res) => {
  try {
    const { title, content, image_url, author, category, featured, excerpt } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    
    const [result] = await db.execute(
      'INSERT INTO news (title, content, image_url, author, category, views, featured, excerpt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, content, image_url || null, author || 'Admin', category || 'Rock', 0, featured || false, excerpt || null]
    );
    
    res.status(201).json({ id: result.insertId, message: 'News created successfully' });
  } catch (error) {
    console.error('Create news error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update news
app.put('/api/news/:id', requireAdmin, async (req, res) => {
  try {
    const { title, content, image_url, author, category, featured, excerpt } = req.body;
    
    const [result] = await db.execute(
      'UPDATE news SET title = ?, content = ?, image_url = ?, author = ?, category = ?, featured = ?, excerpt = ? WHERE id = ?',
      [title, content, image_url || null, author, category || 'Rock', featured || false, excerpt || null, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'News not found' });
    }
    res.json({ message: 'News updated successfully' });
  } catch (error) {
    console.error('Update news error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete news
app.delete('/api/news/:id', requireAdmin, async (req, res) => {
  try {
    const [result] = await db.execute(
      'DELETE FROM news WHERE id = ?',
      [req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'News not found' });
    }
    res.json({ message: 'News deleted successfully' });
  } catch (error) {
    console.error('Delete news error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ============ TOURS ROUTES ============
app.get('/api/tours', async (req, res) => {
  try {
    const [tours] = await db.execute(
      'SELECT * FROM tours ORDER BY date ASC'
    );
    res.json(tours || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/tours/:id', async (req, res) => {
  try {
    const [tours] = await db.execute(
      'SELECT * FROM tours WHERE id = ?',
      [req.params.id]
    );
    
    if (!tours || tours.length === 0) {
      return res.status(404).json({ error: 'Tour not found' });
    }
    res.json(tours[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ TOP SONGS ROUTES ============
app.get('/api/top-songs', async (req, res) => {
  try {
    const { limit } = req.query;
    
    let sql = 'SELECT * FROM top_songs ORDER BY rank ASC';
    const params = [];
    
    if (limit) {
      sql += ' LIMIT ?';
      params.push(parseInt(limit));
    }
    
    const [songs] = await db.execute(sql, params);
    res.json(songs || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/top-songs/:id', async (req, res) => {
  try {
    const [songs] = await db.execute(
      'SELECT * FROM top_songs WHERE id = ?',
      [req.params.id]
    );
    
    if (!songs || songs.length === 0) {
      return res.status(404).json({ error: 'Song not found' });
    }
    res.json(songs[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ COMMUNITY ROUTES ============
app.get('/api/community/posts', async (req, res) => {
  try {
    const { category } = req.query;
    
    let sql = 'SELECT * FROM community_posts';
    const params = [];
    
    if (category) {
      sql += ' WHERE category = ?';
      params.push(category);
    }
    
    sql += ' ORDER BY created_at DESC';
    
    const [posts] = await db.execute(sql, params);
    
    // Fetch user data for all posts
    const userIds = [...new Set((posts || []).map(p => p.user_id).filter(Boolean))];
    let usersMap = {};
    
    if (userIds.length > 0) {
      const placeholders = userIds.map(() => '?').join(',');
      const [users] = await db.execute(
        `SELECT id, username, full_name FROM users WHERE id IN (${placeholders})`,
        userIds
      );
      
      if (users) {
        usersMap = users.reduce((acc, user) => {
          acc[user.id] = user;
          return acc;
        }, {});
      }
    }
    
    // Transform the data to match the expected format
    const transformedPosts = (posts || []).map(post => ({
      ...post,
      username: usersMap[post.user_id]?.username || null,
      full_name: usersMap[post.user_id]?.full_name || null
    }));
    
    res.json(transformedPosts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/community/posts/:id', async (req, res) => {
  try {
    const [posts] = await db.execute(
      'SELECT * FROM community_posts WHERE id = ?',
      [req.params.id]
    );
    
    if (!posts || posts.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    const post = posts[0];
    
    // Update views
    await db.execute(
      'UPDATE community_posts SET views = views + 1 WHERE id = ?',
      [req.params.id]
    );
    
    // Get user data for post
    let username = null;
    let full_name = null;
    if (post.user_id) {
      const [users] = await db.execute(
        'SELECT username, full_name FROM users WHERE id = ?',
        [post.user_id]
      );
      
      if (users && users.length > 0) {
        username = users[0].username;
        full_name = users[0].full_name;
      }
    }
    
    // Get comments
    const [comments] = await db.execute(
      'SELECT * FROM community_comments WHERE post_id = ? ORDER BY created_at ASC',
      [req.params.id]
    );
    
    // Get user data for comments
    const commentUserIds = [...new Set((comments || []).map(c => c.user_id).filter(Boolean))];
    let commentUsersMap = {};
    
    if (commentUserIds.length > 0) {
      const placeholders = commentUserIds.map(() => '?').join(',');
      const [commentUsers] = await db.execute(
        `SELECT id, username, full_name FROM users WHERE id IN (${placeholders})`,
        commentUserIds
      );
      
      if (commentUsers) {
        commentUsersMap = commentUsers.reduce((acc, user) => {
          acc[user.id] = user;
          return acc;
        }, {});
      }
    }
    
    // Transform the data
    const transformedPost = {
      ...post,
      username,
      full_name,
      comments: (comments || []).map(comment => ({
        ...comment,
        username: commentUsersMap[comment.user_id]?.username || null,
        full_name: commentUsersMap[comment.user_id]?.full_name || null
      }))
    };
    
    res.json(transformedPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/community/posts', authenticateToken, async (req, res) => {
  try {
    const { title, content, category } = req.body;
    
    // Validation
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    
    if (title.length < 3) {
      return res.status(400).json({ error: 'Title must be at least 3 characters' });
    }
    
    if (content.length < 10) {
      return res.status(400).json({ error: 'Content must be at least 10 characters' });
    }
    
    const [result] = await db.execute(
      'INSERT INTO community_posts (user_id, title, content, category) VALUES (?, ?, ?, ?)',
      [req.user.id, title, content, category || null]
    );
    
    res.status(201).json({ message: 'Post created successfully', postId: result.insertId });
  } catch (error) {
    console.error('Post creation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/community/posts/:id/comments', authenticateToken, async (req, res) => {
  try {
    const { content } = req.body;
    
    // Validation
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Comment content is required' });
    }
    
    // Check if post exists
    const [posts] = await db.execute(
      'SELECT id FROM community_posts WHERE id = ?',
      [req.params.id]
    );
    
    if (!posts || posts.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    const [result] = await db.execute(
      'INSERT INTO community_comments (post_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content.trim()]
    );
    
    res.status(201).json({ message: 'Comment added successfully', commentId: result.insertId });
  } catch (error) {
    console.error('Comment creation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ============ REVIEWS ROUTES ============
app.get('/api/reviews', async (req, res) => {
  try {
    const { type, featured } = req.query;
    
    let sql = 'SELECT * FROM reviews';
    const params = [];
    const conditions = [];
    
    if (type) {
      conditions.push('type = ?');
      params.push(type);
    }
    
    if (featured === 'true') {
      conditions.push('featured = ?');
      params.push(true);
    }
    
    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }
    
    sql += ' ORDER BY created_at DESC';
    
    const [reviews] = await db.execute(sql, params);
    res.json(reviews || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reviews/:id', async (req, res) => {
  try {
    const [reviews] = await db.execute(
      'SELECT * FROM reviews WHERE id = ?',
      [req.params.id]
    );
    
    if (!reviews || reviews.length === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    const review = reviews[0];
    
    // Update views
    await db.execute(
      'UPDATE reviews SET views = views + 1 WHERE id = ?',
      [req.params.id]
    );

    const [comments] = await db.execute(
      `SELECT rc.*, u.username, u.full_name, u.profile_picture
       FROM review_comments rc
       LEFT JOIN users u ON rc.user_id = u.id
       WHERE rc.review_id = ?
       ORDER BY rc.created_at ASC`,
      [req.params.id]
    );
    
    res.json({
      ...review,
      comments: comments || []
    });
  } catch (error) {
    console.error('Review detail error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/reviews/:id/comments', authenticateToken, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    const [reviews] = await db.execute(
      'SELECT id FROM reviews WHERE id = ?',
      [req.params.id]
    );

    if (!reviews || reviews.length === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }

    const [result] = await db.execute(
      'INSERT INTO review_comments (review_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content.trim()]
    );

    res.status(201).json({ message: 'Comment added successfully', commentId: result.insertId });
  } catch (error) {
    console.error('Review comment creation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create review
app.post('/api/reviews', requireAdmin, async (req, res) => {
  try {
    const { title, type, artist, rating, excerpt, content, author, image_url, date } = req.body;
    if (!title || !content || !type || !artist) {
      return res.status(400).json({ error: 'Title, content, type, and artist are required' });
    }
    const reviewDate = date || new Date().toISOString().split('T')[0];
    
    const [result] = await db.execute(
      'INSERT INTO reviews (title, type, artist, rating, excerpt, content, author, image_url, views, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, type, artist, rating || 5.0, excerpt || null, content, author || 'Admin', image_url || null, 0, reviewDate]
    );
    
    res.status(201).json({ id: result.insertId, message: 'Review created successfully' });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update review
app.put('/api/reviews/:id', requireAdmin, async (req, res) => {
  try {
    const { title, type, artist, rating, excerpt, content, author, image_url, date } = req.body;
    const reviewDate = date || new Date().toISOString().split('T')[0];
    
    const [result] = await db.execute(
      'UPDATE reviews SET title = ?, type = ?, artist = ?, rating = ?, excerpt = ?, content = ?, author = ?, image_url = ?, date = ? WHERE id = ?',
      [title, type, artist, rating, excerpt || null, content, author, image_url || null, reviewDate, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json({ message: 'Review updated successfully' });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete review
app.delete('/api/reviews/:id', requireAdmin, async (req, res) => {
  try {
    const [result] = await db.execute(
      'DELETE FROM reviews WHERE id = ?',
      [req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ============ FEATURES ROUTES ============
app.get('/api/features', async (req, res) => {
  try {
    const { type, featured } = req.query;
    
    let sql = 'SELECT * FROM features';
    const params = [];
    const conditions = [];
    
    if (type) {
      conditions.push('type = ?');
      params.push(type);
    }
    
    if (featured === 'true') {
      conditions.push('featured = ?');
      params.push(true);
    }
    
    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }
    
    sql += ' ORDER BY created_at DESC';
    
    const [features] = await db.execute(sql, params);
    res.json(features || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/features/:id', async (req, res) => {
  try {
    const [features] = await db.execute(
      'SELECT * FROM features WHERE id = ?',
      [req.params.id]
    );
    
    if (!features || features.length === 0) {
      return res.status(404).json({ error: 'Feature not found' });
    }
    
    const feature = features[0];
    
    // Update views
    await db.execute(
      'UPDATE features SET views = views + 1 WHERE id = ?',
      [req.params.id]
    );

    const [comments] = await db.execute(
      `SELECT fc.*, u.username, u.full_name, u.profile_picture
       FROM feature_comments fc
       LEFT JOIN users u ON fc.user_id = u.id
       WHERE fc.feature_id = ?
       ORDER BY fc.created_at ASC`,
      [req.params.id]
    );
    
    res.json({
      ...feature,
      comments: comments || []
    });
  } catch (error) {
    console.error('Feature detail error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/features/:id/comments', authenticateToken, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    const [features] = await db.execute(
      'SELECT id FROM features WHERE id = ?',
      [req.params.id]
    );

    if (!features || features.length === 0) {
      return res.status(404).json({ error: 'Feature not found' });
    }

    const [result] = await db.execute(
      'INSERT INTO feature_comments (feature_id, user_id, content) VALUES (?, ?, ?)',
      [req.params.id, req.user.id, content.trim()]
    );

    res.status(201).json({ message: 'Comment added successfully', commentId: result.insertId });
  } catch (error) {
    console.error('Feature comment creation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create feature
app.post('/api/features', requireAdmin, async (req, res) => {
  try {
    const { title, type, artist, excerpt, content, author, image_url, date } = req.body;
    if (!title || !content || !type || !artist) {
      return res.status(400).json({ error: 'Title, content, type, and artist are required' });
    }
    const featureDate = date || new Date().toISOString().split('T')[0];
    
    const [result] = await db.execute(
      'INSERT INTO features (title, type, artist, excerpt, content, author, image_url, views, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, type, artist, excerpt || null, content, author || 'Admin', image_url || null, 0, featureDate]
    );
    
    res.status(201).json({ id: result.insertId, message: 'Feature created successfully' });
  } catch (error) {
    console.error('Create feature error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update feature
app.put('/api/features/:id', requireAdmin, async (req, res) => {
  try {
    const { title, type, artist, excerpt, content, author, image_url, date } = req.body;
    const featureDate = date || new Date().toISOString().split('T')[0];
    
    const [result] = await db.execute(
      'UPDATE features SET title = ?, type = ?, artist = ?, excerpt = ?, content = ?, author = ?, image_url = ?, date = ? WHERE id = ?',
      [title, type, artist, excerpt || null, content, author, image_url || null, featureDate, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Feature not found' });
    }
    res.json({ message: 'Feature updated successfully' });
  } catch (error) {
    console.error('Update feature error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete feature
app.delete('/api/features/:id', requireAdmin, async (req, res) => {
  try {
    const [result] = await db.execute(
      'DELETE FROM features WHERE id = ?',
      [req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Feature not found' });
    }
    res.json({ message: 'Feature deleted successfully' });
  } catch (error) {
    console.error('Delete feature error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Vortexa API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      news: {
        list: 'GET /api/news',
        detail: 'GET /api/news/:id'
      },
      tours: {
        list: 'GET /api/tours',
        detail: 'GET /api/tours/:id'
      },
      topSongs: {
        list: 'GET /api/top-songs',
        detail: 'GET /api/top-songs/:id'
      },
      reviews: {
        list: 'GET /api/reviews',
        detail: 'GET /api/reviews/:id'
      },
      features: {
        list: 'GET /api/features',
        detail: 'GET /api/features/:id'
      },
      community: {
        posts: {
          list: 'GET /api/community/posts',
          detail: 'GET /api/community/posts/:id',
          create: 'POST /api/community/posts'
        },
        comments: {
          create: 'POST /api/community/posts/:id/comments'
        }
      }
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Vortexa API is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    message: `The route ${req.method} ${req.path} does not exist`,
    availableEndpoints: 'Visit / to see all available endpoints'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: MySQL`);
  console.log(`🔗 Database: ${process.env.DB_NAME || 'vortexa'}@${process.env.DB_HOST || 'localhost'}`);
  await testConnection();
});

// Proxy endpoint for external images (to bypass CORS)
app.get('/api/proxy-image', async (req, res) => {
  try {
    const imageUrl = req.query.url;
    if (!imageUrl) {
      return res.status(400).json({ error: 'Image URL is required' });
    }

    https.get(imageUrl, (imageRes) => {
      if (imageRes.statusCode !== 200) {
        return res.status(imageRes.statusCode).json({ error: 'Failed to fetch image' });
      }

      // Set appropriate headers
      res.setHeader('Content-Type', imageRes.headers['content-type'] || 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=31536000');
      res.setHeader('Access-Control-Allow-Origin', '*');

      // Pipe the image data to response
      imageRes.pipe(res);
    }).on('error', (error) => {
      console.error('Proxy image error:', error);
      res.status(500).json({ error: 'Failed to proxy image' });
    });
  } catch (error) {
    console.error('Proxy image error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

