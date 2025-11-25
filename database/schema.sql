-- Database schema for Vortexa Rock Platform (MySQL)
-- Run this SQL in your MySQL database

-- Create database (uncomment if database doesn't exist yet)
CREATE DATABASE IF NOT EXISTS vortexa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vortexa;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(100),
  profile_picture TEXT,
  role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- News table
CREATE TABLE IF NOT EXISTS news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_url VARCHAR(500),
  author VARCHAR(100),
  category VARCHAR(50),
  views INT DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  excerpt TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tours/Concerts table
CREATE TABLE IF NOT EXISTS tours (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  venue VARCHAR(255),
  location VARCHAR(255),
  date DATETIME NOT NULL,
  image_url VARCHAR(500),
  ticket_url VARCHAR(500),
  price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Top 100 Rock Songs table
CREATE TABLE IF NOT EXISTS top_songs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rank INT NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  album VARCHAR(255),
  year INT,
  image_url VARCHAR(500),
  spotify_url VARCHAR(500),
  youtube_url VARCHAR(500),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Community Posts table
CREATE TABLE IF NOT EXISTS community_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50),
  likes INT DEFAULT 0,
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Community Comments table
CREATE TABLE IF NOT EXISTS community_comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  post_id INT,
  user_id INT,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES community_posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- News Comments table
CREATE TABLE IF NOT EXISTS news_comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  news_id INT,
  user_id INT,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (news_id) REFERENCES news(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Feature Comments table
CREATE TABLE IF NOT EXISTS feature_comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  feature_id INT NOT NULL,
  user_id INT,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (feature_id) REFERENCES features(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Review Comments table
CREATE TABLE IF NOT EXISTS review_comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  review_id INT NOT NULL,
  user_id INT,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('Album', 'Concert', 'Single', 'EP')),
  artist VARCHAR(255) NOT NULL,
  rating DECIMAL(2, 1) NOT NULL,
  excerpt TEXT,
  content TEXT,
  author VARCHAR(100),
  date DATE NOT NULL,
  views INT DEFAULT 0,
  image_url VARCHAR(500),
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Features table
CREATE TABLE IF NOT EXISTS features (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content TEXT,
  author VARCHAR(100),
  date DATE NOT NULL,
  views INT DEFAULT 0,
  image_url VARCHAR(500),
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample users
-- Default admin: email: admin@vortexa.com, password: admin123
-- Default user: email: user@vortexa.com, password: user123
-- Passwords are hashed with bcrypt (rounds: 10)
INSERT INTO users (username, email, password, full_name, role) VALUES
('admin', 'admin@vortexa.com', '$2a$10$YPqjdyQaN2LSQtvbKkutg.u3IdCxamu/RZok5ggsw/lIxaaCHykVK', 'Admin Vortexa', 'admin'),
('rockuser', 'user@vortexa.com', '$2a$10$ZfNNZHHNX29q2MAyseRG3OvREieu0NoUq9pJwRg6ShUTibVpv03VS', 'Rock User', 'user')
ON DUPLICATE KEY UPDATE email=email;

-- Insert sample data - English dummy news articles
INSERT INTO news (title, content, image_url, author, category, views, featured, excerpt) VALUES
('Metallica Announces 2025 World Tour: First Stadium Shows in 5 Years', 
'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia. The tour will kick off in May 2025 and includes stops in major cities worldwide. Fans can expect to hear classic hits from their extensive catalog, including songs from their latest album "72 Seasons". The band promises an electrifying live experience with their signature pyrotechnics and stage production.

In a statement released earlier today, frontman James Hetfield expressed his excitement about returning to the road. "We''ve been working on new material and refining our live show, and we''re ready to bring it to our fans around the world," Hetfield said. "This tour represents a new chapter for Metallica, and we''re going to make it count."

The tour announcement comes on the heels of the band''s successful "72 Seasons" album, which debuted at number two on the Billboard 200 chart and received critical acclaim from metal publications worldwide. The album, released in April 2023, marked a return to the band''s thrash metal roots while incorporating elements from their entire career.

Drummer Lars Ulrich spoke about the challenges of organizing such an extensive tour. "Touring at this scale requires months of planning and coordination," Ulrich explained. "We want to make sure every show is special, every city gets the full Metallica experience. That means bringing our A-game every single night."

The tour will feature a rotating setlist that changes from night to night, ensuring that fans who attend multiple shows will hear different songs. The band has promised to dig deep into their catalog, playing songs from all 11 of their studio albums, including deep cuts and fan favorites.

Bassist Robert Trujillo, who joined the band in 2003, discussed how the band''s chemistry has evolved over the years. "We''ve been playing together for over two decades now, and there''s a level of trust and understanding that comes with that," Trujillo said. "We know each other''s playing styles, we can anticipate what''s coming next, and that makes the live experience even more powerful."

Guitarist Kirk Hammett, known for his virtuosic solos, revealed that he''s been working on new material for future releases. "I''m always writing, always coming up with new riffs and melodies," Hammett said. "Some of it might make it onto the next album, some of it might become part of our live shows. The creative process never stops."

The tour will also feature state-of-the-art production, including massive video screens, pyrotechnics, and special effects that have become synonymous with Metallica''s live performances. The band has invested millions in their stage setup to ensure that fans get a truly immersive experience.

Ticket sales for the tour are expected to be strong, with pre-sales already showing high demand. The band has implemented various ticketing strategies to combat scalpers and ensure that tickets reach genuine fans. This includes verified fan programs and price caps on resale tickets.

The announcement has generated significant buzz in the metal community, with fans expressing excitement on social media platforms. Many are already planning to attend multiple shows, while others are making travel plans to see the band in different cities.

Metallica''s influence on heavy metal cannot be overstated. Since their formation in 1981, they have sold over 125 million albums worldwide, making them one of the best-selling bands of all time. Their impact on the genre has been profound, inspiring countless bands and helping to bring thrash metal to mainstream audiences.

The band''s longevity is a testament to their dedication to their craft and their connection with their fanbase. Despite lineup changes, personal struggles, and the ever-changing music industry, Metallica has remained relevant and continues to push boundaries.

As the tour dates approach, anticipation continues to build. For many fans, seeing Metallica live is a bucket-list experience, and this tour represents an opportunity to witness one of metal''s greatest bands at the peak of their powers.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Admin Vortexa', 'Rock', 12500, true,
'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia.'),

('AC/DC Reunion: Brian Johnson Returns for New Album and Tour',
'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour. Fans worldwide are celebrating the return of the iconic frontman. The band is set to release new material and embark on a global tour starting in 2025. This marks a triumphant return for one of rock music''s most enduring acts.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Rock Editor', 'Rock', 21000, false,
'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour.'),

('Foo Fighters Release First Single Since Taylor Hawkins'' Passing',
'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins. The emotional single pays tribute to their late bandmate while showcasing the band''s resilience. The track has received critical acclaim and emotional responses from fans worldwide. The band continues to honor Hawkins'' memory while moving forward with their music.',
'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
'Music Correspondent', 'Rock', 18000, false,
'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins.'),

('Guns N'' Roses Axl Rose Opens Up About Band''s Reunion Journey',
'In an exclusive interview, Axl Rose discusses the challenges and triumphs of reuniting with Slash and Duff McKagan, and what fans can expect from the legendary rock band''s future. Rose shares insights into the band''s creative process and their plans for new music. The reunion has been one of the most successful in rock history.',
'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
'Rock Journalist', 'Rock', 9800, false,
'In an exclusive interview, Axl Rose discusses the challenges and triumphs of reuniting with Slash and Duff McKagan.'),

('Led Zeppelin''s Unreleased Tracks to Be Released in 2025',
'The legendary band has announced plans to release previously unheard material from their archives, giving fans a rare glimpse into the creative process of one of rock''s greatest bands. The collection includes demos, alternate takes, and live recordings from throughout their career. This release has been highly anticipated by fans for decades.',
'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
'Classic Rock Writer', 'Rock', 16500, false,
'The legendary band has announced plans to release previously unheard material from their archives.'),

('The Rolling Stones Announce 60th Anniversary Celebration Tour',
'Mick Jagger and the band are set to embark on their most ambitious tour yet, celebrating six decades of rock and roll excellence with shows across the globe. The tour will feature songs spanning their entire career, from early hits to recent releases. This milestone tour promises to be a historic celebration of rock music.',
'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
'Music Reporter', 'Rock', 32000, false,
'Mick Jagger and the band are set to embark on their most ambitious tour yet, celebrating six decades of rock and roll excellence.'),

('Rock & Roll Hall of Fame 2025 Inductees Announced',
'This year''s class includes some of the most influential artists in rock history, with ceremonies set to take place in Cleveland later this year. The inductees represent diverse genres and eras of rock music, honoring their contributions to the art form. The ceremony will feature performances by inductees and special guests.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Music Editor', 'Rock', 45000, false,
'This year''s class includes some of the most influential artists in rock history.'),

('Black Sabbath''s Tony Iommi Reveals Plans for Final Album',
'The legendary guitarist discusses the band''s future and his approach to creating one last masterpiece. Iommi shares insights into the creative process and what fans can expect from this final chapter in Black Sabbath''s storied career. The album promises to be a fitting conclusion to their legacy.',
'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
'Heavy Metal Reporter', 'Metal', 28000, false,
'The legendary guitarist discusses the band''s future and his approach to creating one last masterpiece.'),

('Red Hot Chili Peppers Break Record with 17th Studio Album',
'The funk-rock legends continue their incredible run with another chart-topping release, proving that age is just a number when it comes to creating timeless music. The album showcases their signature sound while exploring new musical territories. Fans and critics alike have praised the band''s continued innovation.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Alternative Rock Writer', 'Rock', 19000, false,
'The funk-rock legends continue their incredible run with another chart-topping release.'),

('Queen + Adam Lambert Announce Epic World Tour Dates',
'The iconic collaboration between Queen and Adam Lambert continues to captivate audiences worldwide with their spectacular live performances and faithful renditions of classic hits. The tour will visit major cities across multiple continents, bringing the magic of Queen''s music to new generations of fans.',
'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
'Rock News Desk', 'Rock', 56000, false,
'The iconic collaboration between Queen and Adam Lambert continues to captivate audiences worldwide.'),

('Pink Floyd''s Dark Side of the Moon Celebrates 50th Anniversary',
'Half a century after its release, the progressive rock masterpiece continues to influence generations of musicians and remains one of the best-selling albums of all time. Special anniversary editions and remastered versions have been released to celebrate this milestone. The album''s impact on music and culture cannot be overstated.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Prog Rock Correspondent', 'Progressive', 34000, false,
'Half a century after its release, the progressive rock masterpiece continues to influence generations of musicians.'),

('The Who Announces Final Farewell Tour After 60 Years',
'After six decades of rock and roll, Pete Townshend and Roger Daltrey have announced what they say will be their final tour, giving fans one last chance to see the legendary band live. The tour will feature their greatest hits and deep cuts from throughout their career. This marks the end of an era in rock music.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Rock News Desk', 'Rock', 28000, false,
'After six decades of rock and roll, Pete Townshend and Roger Daltrey have announced what they say will be their final tour.'),

('Nirvana''s Nevermind: The Album That Changed Everything',
'Looking back at the grunge masterpiece that defined a generation and revolutionized rock music. The album''s raw energy and emotional honesty resonated with millions, making it one of the most important albums in rock history. Its influence can still be felt in modern rock music today.',
'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
'Grunge Historian', 'Rock', 15000, false,
'Looking back at the grunge masterpiece that defined a generation and revolutionized rock music.'),

('Iron Maiden''s Bruce Dickinson Returns to Stage After Cancer Battle',
'The metal legend makes triumphant return with powerful performance that moved fans to tears. Dickinson''s recovery and return to performing has been an inspiration to fans worldwide. The band continues to deliver their signature heavy metal sound with renewed energy and passion.',
'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
'Heavy Metal Editor', 'Metal', 16500, false,
'The metal legend makes triumphant return with powerful performance that moved fans to tears.'),

('Pearl Jam Announces New Album and Summer Tour Dates',
'Eddie Vedder and the band are back with new material and an extensive summer tour that will take them across major festivals and arenas worldwide. The new album showcases their continued evolution as songwriters and performers. Fans can expect both new material and classic hits in the setlist.',
'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
'Alternative Writer', 'Rock', 19000, false,
'Eddie Vedder and the band are back with new material and an extensive summer tour.'),

('Aerosmith''s Steven Tyler Opens Up About Recovery Journey',
'The rock icon shares his personal story of overcoming addiction and how music has been his saving grace throughout the difficult journey. Tyler''s honesty and vulnerability have inspired many fans facing similar challenges. The band continues to create music and perform live.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Rock Correspondent', 'Rock', 22000, false,
'The rock icon shares his personal story of overcoming addiction and how music has been his saving grace.'),

('Def Leppard and Journey Announce Co-Headlining Stadium Tour',
'Two of classic rock''s biggest acts join forces for what promises to be one of the most epic tours of the summer, featuring all their greatest hits. The tour will visit major stadiums across North America, bringing together fans of both legendary bands for an unforgettable night of rock music.',
'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
'Classic Rock Analyst', 'Rock', 19000, false,
'Two of classic rock''s biggest acts join forces for what promises to be one of the most epic tours of the summer.'),

('Tool''s Maynard James Keenan Discusses New Album Concept',
'The enigmatic frontman reveals the philosophical themes behind Tool''s upcoming release and how the band continues to push musical boundaries. Keenan shares insights into the creative process and the band''s approach to creating complex, layered music. The new album promises to be another masterpiece from the progressive metal legends.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Progressive Rock Reporter', 'Progressive', 31000, false,
'The enigmatic frontman reveals the philosophical themes behind Tool''s upcoming release.'),

('The Beatles'' Get Back Sessions: Rare Footage Released',
'Previously unseen footage from the legendary recording sessions offers fans an intimate look at the creative process behind one of music''s greatest albums. The documentary provides unprecedented access to the band''s working methods and interpersonal dynamics. This release has been highly anticipated by Beatles fans worldwide.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Music Historian', 'Rock', 27000, false,
'Previously unseen footage from the legendary recording sessions offers fans an intimate look at the creative process.'),

('Green Day Announces Dookie 30th Anniversary Tour',
'The punk rock icons celebrate three decades of their breakthrough album with a special tour featuring the album played in its entirety. The tour will revisit the album''s songs in their original order, giving fans a unique concert experience. This celebration honors one of punk rock''s most influential albums.',
'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
'Punk Rock Writer', 'Punk', 36000, false,
'The punk rock icons celebrate three decades of their breakthrough album with a special tour.'),

('Rage Against The Machine Reunion: First Shows in 11 Years',
'The politically charged rock band makes their long-awaited return to the stage, bringing their powerful message and explosive performances back to fans. The reunion shows have been met with overwhelming demand, with tickets selling out in minutes. The band''s message remains as relevant today as it was decades ago.',
'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
'Alternative Correspondent', 'Rock', 24000, false,
'The politically charged rock band makes their long-awaited return to the stage.'),

('Linkin Park Tribute Concert Honors Chester Bennington',
'Friends and fellow musicians come together to celebrate the life and music of the late frontman in an emotional tribute that moved thousands to tears. The concert featured performances of Linkin Park''s greatest hits, with guest vocalists paying tribute to Bennington''s legacy. The event raised funds for mental health awareness.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Rock Editor', 'Rock', 38000, false,
'Friends and fellow musicians come together to celebrate the life and music of the late frontman.'),

('System of a Down Announces First New Music in 18 Years',
'After nearly two decades, the Armenian-American metal band has finally released new material, much to the excitement of their dedicated fanbase worldwide. The new songs maintain the band''s signature sound while addressing contemporary issues. Fans have been eagerly awaiting new music from the band.',
'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
'Metal Writer', 'Metal', 29000, false,
'After nearly two decades, the Armenian-American metal band has finally released new material.'),

('Slipknot''s Corey Taylor Releases Solo Acoustic Album',
'The masked metal frontman showcases a different side of his musical talent with an intimate acoustic collection that reveals his softer, more vulnerable side. The album features stripped-down versions of Slipknot songs and original compositions. Taylor''s versatility as a musician shines through in this release.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Heavy Metal Reporter', 'Metal', 42000, false,
'The masked metal frontman showcases a different side of his musical talent with an intimate acoustic collection.'),

('The Killers Return with New Album and Las Vegas Residency',
'The Las Vegas natives announce both a new studio album and a special residency in their hometown, bringing their unique brand of indie rock back home. The residency will feature special setlists and guest appearances. The new album continues the band''s evolution as songwriters and performers.',
'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
'Indie Rock Editor', 'Rock', 51000, false,
'The Las Vegas natives announce both a new studio album and a special residency in their hometown.'),

('Arctic Monkeys Break Streaming Records with Latest Release',
'The British indie rockers continue their evolution with another critically acclaimed album that has broken multiple streaming records and topped charts globally. The album showcases the band''s continued growth and experimentation with new sounds. Their influence on modern indie rock remains strong.',
'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
'Alternative Music Critic', 'Rock', 37000, false,
'The British indie rockers continue their evolution with another critically acclaimed album.'),

('Muse Announces Drones World Tour: Stadium Shows Confirmed',
'The British rock trio brings their theatrical live show to stadiums around the world, promising spectacular visuals and powerful performances. The tour will feature songs from throughout their career, with special emphasis on their latest album. Muse''s live shows are known for their production value and energy.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Progressive Rock Writer', 'Progressive', 49000, false,
'The British rock trio brings their theatrical live show to stadiums around the world.'),

('Radiohead''s Thom Yorke Announces Solo Tour Dates',
'The Radiohead frontman embarks on a solo tour showcasing his experimental side projects and collaborations, offering fans a unique musical experience. The tour will feature material from his solo albums and collaborations. Yorke''s solo work explores electronic and ambient music territories.',
'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
'Alternative Reporter', 'Rock', 33000, false,
'The Radiohead frontman embarks on a solo tour showcasing his experimental side projects.'),

('The Strokes Return to Studio for First Album in 4 Years',
'The New York garage rock revivalists are back in the studio working on new material, much to the anticipation of fans who have been waiting for fresh music. The band has been teasing new songs on social media, building excitement among their dedicated fanbase. Their return to the studio marks an exciting new chapter.',
'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
'Indie Rock Editor', 'Rock', 21000, false,
'The New York garage rock revivalists are back in the studio working on new material.'),

('Ozzy Osbourne Announces Final Tour: No More Tours 2',
'The Prince of Darkness embarks on his final world tour, promising fans one last chance to experience his legendary live performances. The tour will feature songs from throughout his career with Black Sabbath and as a solo artist. This marks the end of an era in heavy metal history.',
'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
'Heavy Metal Writer', 'Metal', 35000, false,
'The Prince of Darkness embarks on his final world tour, promising fans one last chance to experience his legendary live performances.')
ON DUPLICATE KEY UPDATE title=title;

INSERT INTO tours (title, description, venue, location, date, image_url, ticket_url, price) VALUES
('Rock Fest 2024 Jakarta', 'Festival rock terbesar di Asia Tenggara dengan lineup band-band rock legendaris', 'Gelora Bung Karno', 'Jakarta, Indonesia', '2024-07-15 19:00:00', 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800', 'https://ticket.com/rockfest2024', 500000),
('Metallica World Tour - Jakarta', 'Konser eksklusif Metallica di Jakarta sebagai bagian dari World Tour 2024', 'Istora Senayan', 'Jakarta, Indonesia', '2024-08-20 20:00:00', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', 'https://ticket.com/metallica', 1500000),
('Classic Rock Night', 'Malam spesial dengan band-band rock klasik terbaik Indonesia dan internasional', 'Ancol Beach', 'Jakarta, Indonesia', '2024-09-10 18:00:00', 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800', 'https://ticket.com/classicrock', 300000)
ON DUPLICATE KEY UPDATE title=title;

INSERT INTO top_songs (rank, title, artist, album, year, image_url, spotify_url, youtube_url, description) VALUES
(1, 'Stairway to Heaven', 'Led Zeppelin', 'Led Zeppelin IV', 1971, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', 'https://open.spotify.com/track/5CQ30WqJwcep0pYcV4AMNc', 'https://youtube.com/watch?v=QkF3oxziUI4', 'Lagu rock legendaris yang dianggap sebagai salah satu komposisi terbaik sepanjang masa'),
(2, 'Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 1975, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', 'https://open.spotify.com/track/4u7EnebtmKWzUH433cf5Qv', 'https://youtube.com/watch?v=fJ9rUzIMcZQ', 'Masterpiece rock opera yang menggabungkan berbagai genre musik'),
(3, 'Hotel California', 'Eagles', 'Hotel California', 1976, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', 'https://open.spotify.com/track/40riOy7x9W7GXjyGp4pjAv', 'https://youtube.com/watch?v=BciS5krYL80', 'Lagu rock klasik dengan solo gitar yang ikonik'),
(4, 'Sweet Child O Mine', 'Guns N Roses', 'Appetite for Destruction', 1987, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', 'https://open.spotify.com/track/7snQQk1zcKl8gZ92AnueZW', 'https://youtube.com/watch?v=1w7OgIMMRc4', 'Ballad rock dengan intro gitar yang sangat terkenal'),
(5, 'Enter Sandman', 'Metallica', 'Metallica (The Black Album)', 1991, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500', 'https://open.spotify.com/track/5sICkBXVmaCQk5aISGR3x1', 'https://youtube.com/watch?v=CD-E-LDc384', 'Lagu heavy metal yang menjadi salah satu hits terbesar Metallica')
ON DUPLICATE KEY UPDATE rank=rank;

INSERT INTO reviews (title, type, artist, rating, excerpt, content, author, date, views, image_url, featured) VALUES
('Metallica - 72 Seasons', 'Album', 'Metallica', 4.5, 'Metallica returns with their most cohesive album in years. The thrash metal legends deliver powerful riffs and James Hetfield''s signature vocals that remind us why they remain at the top of the metal world.', 'Metallica''s "72 Seasons" marks a triumphant return to form for the thrash metal pioneers. The album showcases the band''s signature aggressive sound while incorporating modern production techniques. James Hetfield''s vocals are as powerful as ever, delivering both melodic hooks and raw intensity. The guitar work from Hetfield and Kirk Hammett is exceptional, with memorable riffs and solos throughout. Lars Ulrich''s drumming provides a solid foundation, and Robert Trujillo''s bass lines add depth to the overall sound. Standout tracks include the title track "72 Seasons" and "Lux Æterna", which demonstrate the band''s ability to create both heavy and accessible music. The production is crisp and clear, allowing each instrument to shine. While not breaking new ground, "72 Seasons" proves that Metallica can still deliver quality metal music after four decades in the industry.', 'Metal Critic', '2025-01-15', 12500, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', true),
('AC/DC Live at Wembley Stadium', 'Concert', 'AC/DC', 5.0, 'An electrifying performance that proves AC/DC still has the power to rock stadiums. Brian Johnson''s vocals were on point, and the band''s energy was infectious throughout the entire set.', 'AC/DC''s performance at Wembley Stadium was nothing short of spectacular. From the opening chords of "Thunderstruck" to the closing notes of "For Those About to Rock", the band delivered a masterclass in rock and roll. Brian Johnson''s vocals were powerful and clear, defying his age and proving why he remains one of rock''s greatest frontmen. Angus Young was a whirlwind of energy, running across the stage while delivering blistering guitar solos. The rhythm section of Cliff Williams and Phil Rudd provided a rock-solid foundation that kept the crowd moving throughout the night. The setlist was a perfect mix of classic hits and deeper cuts, satisfying both casual fans and die-hard AC/DC enthusiasts. The production was top-notch, with impressive pyrotechnics and a massive stage setup that matched the band''s larger-than-life sound. This was a concert that will be remembered for years to come.', 'Concert Reviewer', '2025-01-14', 21000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('Foo Fighters - But Here We Are', 'Album', 'Foo Fighters', 4.0, 'A powerful and emotional return for the Foo Fighters, showcasing their resilience and musical evolution.', 'Following the tragic loss of drummer Taylor Hawkins, the Foo Fighters have returned with "But Here We Are", an album that serves as both a tribute and a statement of resilience. Dave Grohl''s songwriting is deeply personal and emotionally raw, dealing with themes of loss, grief, and moving forward. The album maintains the band''s signature sound while exploring new emotional depths. Tracks like "Rescued" and "Under You" showcase Grohl''s ability to channel pain into powerful rock anthems. The production is clean and polished, allowing the emotional weight of the lyrics to shine through. While the album may not be as upbeat as previous Foo Fighters releases, it''s arguably one of their most honest and compelling works. The band''s ability to continue creating meaningful music in the face of tragedy is a testament to their strength and dedication to their craft.', 'Rock Critic', '2025-01-13', 18000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Guns N'' Roses - Appetite for Destruction (Reissue)', 'Album', 'Guns N'' Roses', 5.0, 'The remastered version of the classic debut album sounds better than ever, with improved clarity and depth that brings new life to these timeless tracks.', 'The remastered reissue of "Appetite for Destruction" is a revelation. The improved sound quality allows listeners to appreciate the album''s raw power and energy in a whole new way. Slash''s guitar work sounds crisp and clear, while Axl Rose''s vocals cut through the mix with renewed intensity. The rhythm section of Duff McKagan and Steven Adler provides a solid foundation that drives each song forward. Classic tracks like "Welcome to the Jungle", "Sweet Child O'' Mine", and "Paradise City" sound fresh and vibrant, as if they were recorded yesterday. The bonus material included in this reissue provides fascinating insights into the band''s creative process. This is essential listening for any rock fan, whether you''re discovering the album for the first time or revisiting it after decades.', 'Classic Rock Reviewer', '2025-01-12', 32000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Iron Maiden - Senjutsu', 'Album', 'Iron Maiden', 4.5, 'The British metal legends deliver another epic album filled with complex arrangements, powerful vocals, and the signature twin-guitar harmonies that have defined their sound.', 'Iron Maiden''s "Senjutsu" is a masterclass in progressive heavy metal. The album features the band''s trademark epic compositions, with several tracks exceeding ten minutes in length. Bruce Dickinson''s vocals are as powerful as ever, delivering both melodic passages and aggressive screams with equal skill. The triple-guitar attack of Adrian Smith, Dave Murray, and Janick Gers creates intricate harmonies and memorable solos throughout. Steve Harris''s bass lines are prominent in the mix, providing both rhythm and melody. The album''s production is excellent, allowing each instrument to be heard clearly while maintaining the band''s powerful sound. While the album''s length may be daunting for some listeners, those who appreciate Iron Maiden''s ambitious approach will find much to love here. This is a worthy addition to the band''s impressive catalog.', 'Heavy Metal Critic', '2025-01-11', 28000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('Led Zeppelin - Physical Graffiti (50th Anniversary)', 'Album', 'Led Zeppelin', 5.0, 'The anniversary edition of this classic double album includes remastered audio and rare bonus tracks that showcase the band at their creative peak.', 'The 50th anniversary edition of "Physical Graffiti" is a must-have for any Led Zeppelin fan. The remastered audio brings new clarity to these classic tracks, revealing details that were previously buried in the mix. Jimmy Page''s production work shines through, with each instrument given proper space in the stereo field. Robert Plant''s vocals are powerful and expressive, while John Bonham''s drumming provides the thunderous foundation that defined the band''s sound. The bonus tracks offer fascinating glimpses into the band''s creative process, including alternate takes and unreleased material. This is one of rock''s greatest albums, and this anniversary edition does it justice. Whether you''re a longtime fan or new to Led Zeppelin, this is essential listening.', 'Classic Rock Historian', '2025-01-10', 45000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('Black Sabbath - Paranoid (Deluxe Edition)', 'Album', 'Black Sabbath', 5.0, 'The deluxe reissue of this metal masterpiece includes remastered audio and rare live recordings that capture the band at their peak.', 'Black Sabbath''s "Paranoid" is widely regarded as one of the most influential albums in heavy metal history, and this deluxe edition only reinforces that reputation. The remastered audio brings new life to classic tracks like "War Pigs", "Paranoid", and "Iron Man". Tony Iommi''s guitar riffs sound heavier and more menacing than ever, while Ozzy Osbourne''s vocals are clear and powerful. The rhythm section of Geezer Butler and Bill Ward provides a solid foundation that drives each song forward. The bonus live recordings capture the band''s raw energy in a concert setting, showing why they were such a force to be reckoned with on stage. This deluxe edition is a perfect introduction to Black Sabbath for new listeners and a must-have for longtime fans.', 'Metal Historian', '2025-01-09', 38000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Tool - Fear Inoculum', 'Album', 'Tool', 4.5, 'The progressive metal band''s long-awaited return delivers complex compositions and intricate musicianship that rewards repeated listens.', 'Tool''s "Fear Inoculum" is a challenging but rewarding listen that showcases the band''s technical prowess and artistic vision. The album features complex time signatures, intricate arrangements, and extended compositions that demand the listener''s full attention. Maynard James Keenan''s vocals are powerful and expressive, delivering both melodic passages and aggressive screams. The instrumental work is exceptional, with each member of the band contributing to the overall sound. The production is pristine, allowing every detail to be heard clearly. While the album''s length and complexity may be off-putting to some listeners, those who appreciate progressive metal will find much to love here. This is an album that reveals new details with each listen, making it a rewarding experience for patient listeners.', 'Progressive Metal Critic', '2025-01-08', 42000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', false),
('Queen - A Night at the Opera (Remastered)', 'Album', 'Queen', 5.0, 'The remastered version of this classic album brings new clarity to these timeless tracks, showcasing the band''s musical genius.', 'Queen''s "A Night at the Opera" is a masterpiece of rock music, and this remastered edition does it full justice. The improved sound quality allows listeners to appreciate the album''s intricate arrangements and production techniques. Freddie Mercury''s vocals are powerful and expressive, delivering both operatic passages and rock anthems with equal skill. The instrumental work is exceptional, with Brian May''s guitar, John Deacon''s bass, and Roger Taylor''s drums all contributing to the overall sound. The album''s production is innovative for its time, using multi-tracking and studio effects to create a rich, layered sound. Classic tracks like "Bohemian Rhapsody" and "Love of My Life" sound better than ever in this remastered format. This is essential listening for any rock fan.', 'Classic Rock Reviewer', '2025-01-07', 55000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Pink Floyd - The Dark Side of the Moon (50th Anniversary)', 'Album', 'Pink Floyd', 5.0, 'The anniversary edition of this progressive rock masterpiece includes remastered audio and rare bonus material that provides new insights into the album''s creation.', 'Pink Floyd''s "The Dark Side of the Moon" is one of the most influential albums in rock history, and this 50th anniversary edition is a fitting tribute to its legacy. The remastered audio brings new clarity to these classic tracks, revealing details that were previously buried in the mix. The album''s production is innovative and forward-thinking, using studio techniques that were groundbreaking at the time. The songwriting is exceptional, with each track contributing to the album''s overall narrative about the human experience. The bonus material provides fascinating insights into the band''s creative process, including alternate takes and unreleased material. This is an album that continues to resonate with listeners decades after its release, and this anniversary edition is a perfect way to experience it.', 'Progressive Rock Critic', '2025-01-06', 48000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', false),
('The Rolling Stones - Hackney Diamonds', 'Album', 'The Rolling Stones', 4.0, 'The legendary rock band proves they still have what it takes with this energetic and engaging new release.', 'The Rolling Stones'' "Hackney Diamonds" is a welcome return to form for the legendary rock band. Mick Jagger''s vocals are as powerful as ever, delivering both rock anthems and bluesy ballads with equal skill. Keith Richards and Ronnie Wood''s guitar work is exceptional, with memorable riffs and solos throughout. The rhythm section provides a solid foundation that drives each song forward. While the album may not break new ground, it''s a solid collection of rock songs that showcases the band''s enduring appeal. The production is clean and modern, allowing the band''s classic sound to shine through. This is proof that age is just a number when it comes to creating great rock music.', 'Rock Critic', '2025-01-05', 36000, 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', false),
('Nirvana - Nevermind (30th Anniversary)', 'Album', 'Nirvana', 5.0, 'The anniversary edition of this grunge masterpiece includes remastered audio and rare bonus tracks that showcase the band at their peak.', 'Nirvana''s "Nevermind" changed the face of rock music when it was released, and this 30th anniversary edition reminds us why. The remastered audio brings new clarity to these classic tracks, allowing listeners to appreciate the album''s raw energy and emotional intensity. Kurt Cobain''s songwriting is exceptional, with each track delivering both powerful hooks and emotional depth. The band''s performance is tight and energetic, with Dave Grohl''s drumming and Krist Novoselic''s bass providing a solid foundation. The bonus tracks offer fascinating insights into the band''s creative process, including alternate takes and unreleased material. This is an album that continues to resonate with listeners decades after its release, and this anniversary edition is a perfect way to experience it.', 'Grunge Historian', '2025-01-04', 52000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Pearl Jam - Gigaton', 'Album', 'Pearl Jam', 4.0, 'The grunge legends deliver another solid album that showcases their continued evolution as songwriters and performers.', 'Pearl Jam''s "Gigaton" is a solid addition to the band''s impressive catalog. Eddie Vedder''s vocals are powerful and expressive, delivering both melodic passages and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track contributing to the album''s overall narrative. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of rock songs that showcases their continued evolution. The production is clean and modern, allowing the band''s classic sound to shine through. This is proof that Pearl Jam can still deliver quality music after decades in the industry.', 'Alternative Rock Critic', '2025-01-03', 29000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Red Hot Chili Peppers - Unlimited Love', 'Album', 'Red Hot Chili Peppers', 4.5, 'The funk-rock legends return with John Frusciante, delivering an album that showcases their signature sound and musical chemistry.', 'Red Hot Chili Peppers'' "Unlimited Love" marks the return of guitarist John Frusciante, and the results are spectacular. The album showcases the band''s signature funk-rock sound, with Frusciante''s guitar work adding new depth and texture to the band''s sound. Anthony Kiedis''s vocals are powerful and expressive, delivering both melodic hooks and rap verses with equal skill. Flea''s bass lines are prominent and funky, providing the rhythmic foundation that defines the band''s sound. Chad Smith''s drumming is tight and energetic, driving each song forward. The songwriting is strong, with each track delivering both powerful hooks and emotional depth. This is a welcome return to form for the band, and proof that their chemistry is as strong as ever.', 'Funk Rock Critic', '2025-01-02', 41000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('Green Day - Saviors', 'Album', 'Green Day', 4.0, 'The punk rock icons deliver another energetic album that showcases their continued relevance in the modern rock scene.', 'Green Day''s "Saviors" is a solid addition to the band''s impressive catalog. Billie Joe Armstrong''s vocals are powerful and expressive, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and social commentary. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of punk rock songs that showcases their continued evolution. The production is clean and modern, allowing the band''s classic sound to shine through. This is proof that Green Day can still deliver quality music after decades in the industry.', 'Punk Rock Critic', '2025-01-01', 33000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('Slipknot - The End, So Far', 'Album', 'Slipknot', 4.5, 'The masked metal band delivers another intense album that showcases their signature aggressive sound and musical evolution.', 'Slipknot''s "The End, So Far" is a powerful addition to the band''s impressive catalog. Corey Taylor''s vocals are as intense as ever, delivering both melodic passages and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metal songs that showcases the band''s continued evolution. This is proof that Slipknot can still deliver quality music after decades in the industry.', 'Heavy Metal Critic', '2024-12-30', 37000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('Muse - Will of the People', 'Album', 'Muse', 4.0, 'The British rock trio delivers another ambitious album that showcases their signature sound and musical evolution.', 'Muse''s "Will of the People" is a solid addition to the band''s impressive catalog. Matt Bellamy''s vocals are powerful and expressive, delivering both melodic hooks and operatic passages with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and social commentary. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of rock songs that showcases their continued evolution. This is proof that Muse can still deliver quality music after decades in the industry.', 'Progressive Rock Critic', '2024-12-29', 31000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', false),
('System of a Down - Protect the Land', 'Single', 'System of a Down', 4.5, 'The Armenian-American metal band returns with a powerful single that addresses contemporary issues while maintaining their signature sound.', 'System of a Down''s "Protect the Land" is a powerful return for the band after a long hiatus. The single showcases the band''s signature sound, with Serj Tankian''s distinctive vocals and Daron Malakian''s aggressive guitar work. The song addresses contemporary issues while maintaining the band''s political edge. The production is clean and modern, allowing the band''s classic sound to shine through. While it''s just a single, it''s a promising sign that the band still has what it takes to create meaningful music. Fans will be hoping this leads to a full album release in the near future.', 'Metal Critic', '2024-12-28', 45000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Rage Against the Machine - Live at Finsbury Park', 'Concert', 'Rage Against the Machine', 5.0, 'The politically charged rock band delivers an electrifying live performance that showcases their powerful message and explosive energy.', 'Rage Against the Machine''s performance at Finsbury Park was nothing short of spectacular. The band delivered a powerful set that showcased their signature sound and political message. Zack de la Rocha''s vocals were intense and passionate, delivering both rap verses and aggressive screams with equal skill. Tom Morello''s guitar work was exceptional, with innovative techniques and memorable solos throughout. The rhythm section provided a solid foundation that kept the crowd moving throughout the night. The setlist was a perfect mix of classic hits and deeper cuts, satisfying both casual fans and die-hard RATM enthusiasts. This was a concert that will be remembered for years to come.', 'Concert Reviewer', '2024-12-27', 58000, 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', false),
('Linkin Park - Hybrid Theory (20th Anniversary)', 'Album', 'Linkin Park', 5.0, 'The anniversary edition of this nu-metal masterpiece includes remastered audio and rare bonus tracks that showcase the band at their peak.', 'Linkin Park''s "Hybrid Theory" changed the face of rock music when it was released, and this 20th anniversary edition reminds us why. The remastered audio brings new clarity to these classic tracks, allowing listeners to appreciate the album''s raw energy and emotional intensity. Chester Bennington''s vocals are powerful and expressive, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The bonus tracks offer fascinating insights into the band''s creative process, including alternate takes and unreleased material. This is an album that continues to resonate with listeners decades after its release, and this anniversary edition is a perfect way to experience it.', 'Nu Metal Critic', '2024-12-26', 62000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', false),
('Avenged Sevenfold - Life Is But a Dream', 'Album', 'Avenged Sevenfold', 4.5, 'The progressive metal band delivers another ambitious album that showcases their musical evolution and technical prowess.', 'Avenged Sevenfold''s "Life Is But a Dream" is a challenging but rewarding listen that showcases the band''s technical prowess and artistic vision. The album features complex arrangements, intricate musicianship, and extended compositions that demand the listener''s full attention. M. Shadows'' vocals are powerful and expressive, delivering both melodic passages and aggressive screams with equal skill. The instrumental work is exceptional, with each member of the band contributing to the overall sound. The production is pristine, allowing every detail to be heard clearly. While the album''s complexity may be off-putting to some listeners, those who appreciate progressive metal will find much to love here.', 'Progressive Metal Critic', '2024-12-25', 39000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', false),
('Judas Priest - Invincible Shield', 'Album', 'Judas Priest', 4.5, 'The heavy metal legends deliver another powerful album that showcases their signature sound and musical evolution.', 'Judas Priest''s "Invincible Shield" is a solid addition to the band''s impressive catalog. Rob Halford''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metal songs that showcases the band''s continued evolution. This is proof that Judas Priest can still deliver quality music after decades in the industry.', 'Heavy Metal Critic', '2024-12-24', 34000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('Megadeth - The Sick, the Dying... and the Dead!', 'Album', 'Megadeth', 4.5, 'Dave Mustaine and company deliver another thrash metal masterpiece that showcases their technical prowess and musical evolution.', 'Megadeth''s "The Sick, the Dying... and the Dead!" is a powerful addition to the band''s impressive catalog. Dave Mustaine''s vocals and guitar work are as intense as ever, delivering both melodic hooks and aggressive riffs with equal skill. The band''s instrumental work is tight and energetic, with memorable solos and complex arrangements throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and social commentary. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of thrash metal songs that showcases their continued evolution.', 'Thrash Metal Critic', '2024-12-23', 36000, 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', false),
('Anthrax - XL', 'EP', 'Anthrax', 4.0, 'The thrash metal legends deliver a solid EP that showcases their signature sound and musical evolution.', 'Anthrax''s "XL" EP is a solid addition to the band''s impressive catalog. The EP features the band''s signature thrash metal sound, with powerful riffs, aggressive vocals, and tight musicianship. Joey Belladonna''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. While the EP may be short, it''s a solid collection of songs that showcases the band''s continued evolution. The production is clean and modern, allowing the band''s classic sound to shine through. This is proof that Anthrax can still deliver quality music after decades in the industry.', 'Thrash Metal Critic', '2024-12-22', 22000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Dream Theater - A View from the Top of the World', 'Album', 'Dream Theater', 4.5, 'The progressive metal legends deliver another epic album that showcases their technical prowess and musical evolution.', 'Dream Theater''s "A View from the Top of the World" is a challenging but rewarding listen that showcases the band''s technical prowess and artistic vision. The album features complex arrangements, intricate musicianship, and extended compositions that demand the listener''s full attention. James LaBrie''s vocals are powerful and expressive, delivering both melodic passages and aggressive screams with equal skill. The instrumental work is exceptional, with each member of the band contributing to the overall sound. The production is pristine, allowing every detail to be heard clearly. While the album''s complexity may be off-putting to some listeners, those who appreciate progressive metal will find much to love here.', 'Progressive Metal Critic', '2024-12-21', 28000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Opeth - In Cauda Venenum', 'Album', 'Opeth', 4.5, 'The Swedish progressive metal band delivers another ambitious album that showcases their musical evolution and technical prowess.', 'Opeth''s "In Cauda Venenum" is a challenging but rewarding listen that showcases the band''s technical prowess and artistic vision. The album features complex arrangements, intricate musicianship, and extended compositions that demand the listener''s full attention. Mikael Åkerfeldt''s vocals are powerful and expressive, delivering both melodic passages and aggressive growls with equal skill. The instrumental work is exceptional, with each member of the band contributing to the overall sound. The production is pristine, allowing every detail to be heard clearly. While the album''s complexity may be off-putting to some listeners, those who appreciate progressive metal will find much to love here.', 'Progressive Metal Critic', '2024-12-20', 31000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('Lamb of God - Omens', 'Album', 'Lamb of God', 4.5, 'The groove metal band delivers another intense album that showcases their signature aggressive sound and musical evolution.', 'Lamb of God''s "Omens" is a powerful addition to the band''s impressive catalog. Randy Blythe''s vocals are as intense as ever, delivering aggressive screams and powerful growls with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and social commentary. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metal songs that showcases the band''s continued evolution. This is proof that Lamb of God can still deliver quality music after decades in the industry.', 'Groove Metal Critic', '2024-12-19', 35000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Mastodon - Hushed and Grim', 'Album', 'Mastodon', 4.5, 'The progressive metal band delivers another ambitious double album that showcases their musical evolution and technical prowess.', 'Mastodon''s "Hushed and Grim" is a challenging but rewarding listen that showcases the band''s technical prowess and artistic vision. The double album features complex arrangements, intricate musicianship, and extended compositions that demand the listener''s full attention. The band''s three vocalists deliver powerful and expressive performances, with each contributing to the overall sound. The instrumental work is exceptional, with each member of the band contributing to the overall sound. The production is pristine, allowing every detail to be heard clearly. While the album''s length and complexity may be off-putting to some listeners, those who appreciate progressive metal will find much to love here.', 'Progressive Metal Critic', '2024-12-18', 33000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('Gojira - Fortitude', 'Album', 'Gojira', 4.5, 'The French progressive metal band delivers another powerful album that showcases their signature sound and environmental message.', 'Gojira''s "Fortitude" is a powerful addition to the band''s impressive catalog. The album showcases the band''s signature progressive metal sound, with complex arrangements, intricate musicianship, and powerful vocals. Joe Duplantier''s vocals are as intense as ever, delivering both melodic passages and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and environmental messages. The production is clean and modern, allowing the band''s classic sound to shine through. This is proof that Gojira can still deliver quality music while addressing important issues.', 'Progressive Metal Critic', '2024-12-17', 40000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Deftones - Ohms', 'Album', 'Deftones', 4.5, 'The alternative metal band delivers another atmospheric album that showcases their signature sound and musical evolution.', 'Deftones'' "Ohms" is a solid addition to the band''s impressive catalog. Chino Moreno''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and atmospheric textures throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of alternative metal songs that showcases their continued evolution.', 'Alternative Metal Critic', '2024-12-16', 37000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Korn - Requiem', 'Album', 'Korn', 4.0, 'The nu-metal pioneers deliver another solid album that showcases their signature sound and musical evolution.', 'Korn''s "Requiem" is a solid addition to the band''s impressive catalog. Jonathan Davis''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of nu-metal songs that showcases their continued evolution.', 'Nu Metal Critic', '2024-12-15', 32000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('Five Finger Death Punch - AfterLife', 'Album', 'Five Finger Death Punch', 4.0, 'The heavy metal band delivers another powerful album that showcases their signature aggressive sound and musical evolution.', 'Five Finger Death Punch''s "AfterLife" is a solid addition to the band''s impressive catalog. Ivan Moody''s vocals are as intense as ever, delivering aggressive screams and powerful growls with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metal songs that showcases the band''s continued evolution.', 'Heavy Metal Critic', '2024-12-14', 29000, 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', false),
('Disturbed - Divisive', 'Album', 'Disturbed', 4.0, 'The alternative metal band delivers another solid album that showcases their signature sound and musical evolution.', 'Disturbed''s "Divisive" is a solid addition to the band''s impressive catalog. David Draiman''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and social commentary. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of alternative metal songs that showcases their continued evolution.', 'Alternative Metal Critic', '2024-12-13', 34000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Volbeat - Servant of the Mind', 'Album', 'Volbeat', 4.0, 'The Danish rock band delivers another energetic album that showcases their signature sound and musical evolution.', 'Volbeat''s "Servant of the Mind" is a solid addition to the band''s impressive catalog. Michael Poulsen''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of rock songs that showcases the band''s continued evolution.', 'Rock Critic', '2024-12-12', 27000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Ghost - Impera', 'Album', 'Ghost', 4.5, 'The Swedish metal band delivers another theatrical album that showcases their signature sound and musical evolution.', 'Ghost''s "Impera" is a solid addition to the band''s impressive catalog. Tobias Forge''s vocals are as powerful as ever, delivering both melodic hooks and operatic passages with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and theatrical elements. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of metal songs that showcases their continued evolution.', 'Metal Critic', '2024-12-11', 38000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', false),
('Bring Me the Horizon - Post Human: Survival Horror', 'EP', 'Bring Me the Horizon', 4.5, 'The British metalcore band delivers another intense EP that showcases their signature sound and musical evolution.', 'Bring Me the Horizon''s "Post Human: Survival Horror" EP is a solid addition to the band''s impressive catalog. Oli Sykes''s vocals are as intense as ever, delivering aggressive screams and powerful growls with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the EP may be short, it''s a solid collection of songs that showcases the band''s continued evolution.', 'Metalcore Critic', '2024-12-10', 35000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('Architects - For Those That Wish to Exist', 'Album', 'Architects', 4.5, 'The British metalcore band delivers another powerful album that showcases their signature sound and musical evolution.', 'Architects'' "For Those That Wish to Exist" is a solid addition to the band''s impressive catalog. Sam Carter''s vocals are as intense as ever, delivering aggressive screams and powerful growls with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and environmental messages. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of metalcore songs that showcases their continued evolution.', 'Metalcore Critic', '2024-12-09', 36000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('Parkway Drive - Darker Still', 'Album', 'Parkway Drive', 4.0, 'The Australian metalcore band delivers another powerful album that showcases their signature sound and musical evolution.', 'Parkway Drive''s "Darker Still" is a solid addition to the band''s impressive catalog. Winston McCall''s vocals are as intense as ever, delivering aggressive screams and powerful growls with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metalcore songs that showcases the band''s continued evolution.', 'Metalcore Critic', '2024-12-08', 31000, 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', false),
('Trivium - In the Court of the Dragon', 'Album', 'Trivium', 4.5, 'The progressive metalcore band delivers another ambitious album that showcases their technical prowess and musical evolution.', 'Trivium''s "In the Court of the Dragon" is a challenging but rewarding listen that showcases the band''s technical prowess and artistic vision. The album features complex arrangements, intricate musicianship, and extended compositions that demand the listener''s full attention. Matt Heafy''s vocals are powerful and expressive, delivering both melodic passages and aggressive screams with equal skill. The instrumental work is exceptional, with each member of the band contributing to the overall sound. The production is pristine, allowing every detail to be heard clearly. While the album''s complexity may be off-putting to some listeners, those who appreciate progressive metalcore will find much to love here.', 'Progressive Metalcore Critic', '2024-12-07', 33000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('Bullet for My Valentine - Bullet for My Valentine', 'Album', 'Bullet for My Valentine', 4.0, 'The Welsh metalcore band delivers another solid album that showcases their signature sound and musical evolution.', 'Bullet for My Valentine''s self-titled album is a solid addition to the band''s impressive catalog. Matt Tuck''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of metalcore songs that showcases their continued evolution.', 'Metalcore Critic', '2024-12-06', 28000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('Killswitch Engage - Atonement', 'Album', 'Killswitch Engage', 4.5, 'The metalcore pioneers deliver another powerful album that showcases their signature sound and musical evolution.', 'Killswitch Engage''s "Atonement" is a solid addition to the band''s impressive catalog. Jesse Leach''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of metalcore songs that showcases their continued evolution.', 'Metalcore Critic', '2024-12-05', 34000, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', false),
('As I Lay Dying - Shaped by Fire', 'Album', 'As I Lay Dying', 4.0, 'The metalcore band delivers another intense album that showcases their signature aggressive sound and musical evolution.', 'As I Lay Dying''s "Shaped by Fire" is a solid addition to the band''s impressive catalog. Tim Lambesis''s vocals are as intense as ever, delivering aggressive screams and powerful growls with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metalcore songs that showcases the band''s continued evolution.', 'Metalcore Critic', '2024-12-04', 29000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false),
('All That Remains - Victim of the New Disease', 'Album', 'All That Remains', 4.0, 'The metalcore band delivers another solid album that showcases their signature sound and musical evolution.', 'All That Remains'' "Victim of the New Disease" is a solid addition to the band''s impressive catalog. Phil Labonte''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of metalcore songs that showcases their continued evolution.', 'Metalcore Critic', '2024-12-03', 26000, 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80', false),
('Atreyu - Baptize', 'Album', 'Atreyu', 4.0, 'The metalcore band delivers another energetic album that showcases their signature sound and musical evolution.', 'Atreyu''s "Baptize" is a solid addition to the band''s impressive catalog. Brandon Saller and Alex Varkatzas''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not break new ground, it''s a solid collection of metalcore songs that showcases the band''s continued evolution.', 'Metalcore Critic', '2024-12-02', 27000, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80', false),
('The Amity Affliction - Not Without My Ghosts', 'Album', 'The Amity Affliction', 4.0, 'The Australian metalcore band delivers another powerful album that showcases their signature sound and musical evolution.', 'The Amity Affliction''s "Not Without My Ghosts" is a solid addition to the band''s impressive catalog. Ahren Stringer and Joel Birch''s vocals are as powerful as ever, delivering both melodic hooks and aggressive screams with equal skill. The band''s instrumental work is tight and energetic, with memorable riffs and solos throughout. The songwriting is thoughtful and engaging, with each track delivering both powerful hooks and emotional depth. The production is clean and modern, allowing the band''s classic sound to shine through. While the album may not be as groundbreaking as the band''s early work, it''s a solid collection of metalcore songs that showcases their continued evolution.', 'Metalcore Critic', '2024-12-01', 25000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false)
ON DUPLICATE KEY UPDATE title=title;

INSERT INTO features (title, type, artist, excerpt, content, author, date, views, image_url, featured) VALUES
('Inside Metallica''s Recording Studio: The Making of 72 Seasons', 'Behind the Scenes', 'Metallica', 'An exclusive look into Metallica''s creative process as they record their latest album. We explore the studio sessions, the band''s dynamic, and the evolution of their sound over four decades.', 'An exclusive look into Metallica''s creative process as they record their latest album. We explore the studio sessions, the band''s dynamic, and the evolution of their sound over four decades.', 'Music Journalist', '2025-01-20', 35000, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80', true),
('Dave Grohl: The Storyteller''s Journey', 'Interview', 'Foo Fighters', 'A deep conversation with Dave Grohl about his journey from Nirvana to Foo Fighters, his approach to songwriting, and how he continues to evolve as a musician and storyteller.', 'A deep conversation with Dave Grohl about his journey from Nirvana to Foo Fighters, his approach to songwriting, and how he continues to evolve as a musician and storyteller.', 'Feature Writer', '2025-01-19', 42000, 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80', false),
('The Legacy of Black Sabbath: How They Shaped Metal', 'Documentary', 'Black Sabbath', 'A comprehensive documentary exploring Black Sabbath''s impact on heavy metal music. From their origins in Birmingham to their influence on generations of metal bands.', 'A comprehensive documentary exploring Black Sabbath''s impact on heavy metal music. From their origins in Birmingham to their influence on generations of metal bands.', 'Documentary Producer', '2025-01-18', 38000, 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80', false)
ON DUPLICATE KEY UPDATE title=title;

-- Insert sample community posts
INSERT INTO community_posts (user_id, title, content, category, likes, views, created_at) VALUES
(2, 'What''s Your Favorite Metallica Album?', 'I''ve been a Metallica fan for over 20 years and I still can''t decide between Master of Puppets and Ride the Lightning. What do you think? Both albums are absolute masterpieces in their own right. Master of Puppets has that perfect balance of aggression and melody, while Ride the Lightning showcases the band''s technical prowess. Let''s discuss!', 'Discussion', 245, 1520, '2025-01-20 10:30:00'),
(2, 'Best Rock Guitar Solos of All Time', 'Let''s discuss the greatest guitar solos in rock history. My top picks include Stairway to Heaven by Jimmy Page, Comfortably Numb by David Gilmour, and Hotel California by Don Felder and Joe Walsh. Each of these solos tells a story and showcases incredible technical skill. What are your favorites?', 'Discussion', 189, 1230, '2025-01-19 14:15:00'),
(2, 'Iron Maiden Concert Review - Jakarta 2025', 'Just got back from the Iron Maiden show in Jakarta. Bruce Dickinson''s vocals were incredible! The setlist was perfect with classics like The Trooper, Run to the Hills, and Fear of the Dark. The stage production was amazing with Eddie making several appearances. The energy in the crowd was electric throughout the entire show. Highly recommend catching them if they come to your city!', 'Review', 156, 980, '2025-01-18 18:45:00'),
(2, 'Underrated Rock Bands That Deserve More Recognition', 'Let''s share some hidden gems! I''ve been listening to bands like Rival Sons, Greta Van Fleet, and The Struts. These bands are keeping the spirit of classic rock alive while adding their own modern twist. What are your recommendations for underrated rock bands?', 'Recommendation', 203, 1450, '2025-01-17 09:20:00'),
(2, 'The Evolution of Rock Music: From 60s to Now', 'A deep dive into how rock music has evolved over the decades. From The Beatles and The Rolling Stones in the 60s, to Led Zeppelin and Pink Floyd in the 70s, to Metallica and Guns N'' Roses in the 80s, to modern rock bands like Foo Fighters and Arctic Monkeys, the genre continues to reinvent itself while maintaining its core essence.', 'Discussion', 178, 1120, '2025-01-16 16:00:00'),
(2, 'Best Rock Albums of 2025 So Far', 'We''re halfway through 2025 and there have been some amazing rock releases. Metallica''s 72 Seasons, Foo Fighters'' But Here We Are, and The Rolling Stones'' Hackney Diamonds are my top picks. Each album brings something unique to the table while staying true to the band''s signature sound.', 'Review', 167, 1340, '2025-01-15 11:30:00'),
(2, 'Rock Music Production Techniques', 'For all the musicians out there, let''s discuss production techniques. How do you achieve that perfect guitar tone? What about drum mixing? Share your tips and experiences! I''ve been experimenting with different amp settings and mic placements to get that classic rock sound.', 'Technical', 142, 890, '2025-01-14 13:45:00'),
(2, 'Classic Rock vs Modern Rock: Which Do You Prefer?', 'This is a debate that never gets old. Classic rock from the 60s-80s has that raw, authentic feel, while modern rock brings fresh perspectives and production techniques. Both have their merits. What''s your take on this?', 'Discussion', 198, 1670, '2025-01-13 15:20:00'),
(2, 'Guitar Gear Recommendations for Beginners', 'New to playing guitar? Looking for recommendations on your first electric guitar, amp, and effects pedals. Budget-friendly options that still deliver great sound. Share your experiences and help out fellow beginners!', 'Recommendation', 134, 760, '2025-01-12 10:00:00'),
(2, 'AC/DC: The Legacy of Bon Scott vs Brian Johnson', 'Both vocalists brought something unique to AC/DC. Bon Scott had that raw, bluesy edge, while Brian Johnson brought power and energy. Let''s discuss their contributions to the band''s legacy.', 'Discussion', 176, 1280, '2025-01-11 14:30:00'),
(2, 'Progressive Rock: Where Complexity Meets Artistry', 'Bands like Pink Floyd, Rush, and Dream Theater have pushed the boundaries of what rock music can be. Complex time signatures, intricate arrangements, and conceptual albums. What are your favorite progressive rock moments?', 'Discussion', 165, 1100, '2025-01-10 12:15:00'),
(2, 'The Impact of Streaming on Rock Music', 'How has streaming changed the way we discover and listen to rock music? Has it helped or hurt the genre? Let''s discuss the pros and cons of the streaming era for rock music.', 'Discussion', 189, 1420, '2025-01-09 16:45:00'),
(2, 'Female Rock Icons: Breaking Barriers', 'From Janis Joplin to Joan Jett to Lzzy Hale, women have been making incredible contributions to rock music. Let''s celebrate these trailblazers and discuss their impact on the genre.', 'Discussion', 201, 1580, '2025-01-08 09:30:00'),
(2, 'Rock Music in Movies and TV Shows', 'Some of the most memorable moments in film and television are paired with iconic rock songs. From "Bohemian Rhapsody" in Wayne''s World to "Don''t Stop Believin''" in The Sopranos. What are your favorite rock moments in media?', 'Discussion', 154, 1050, '2025-01-07 11:00:00'),
(2, 'The Art of Rock Album Covers', 'Album covers are an art form in themselves. From Pink Floyd''s Dark Side of the Moon to Led Zeppelin''s untitled fourth album, some covers are as iconic as the music itself. Let''s discuss the best rock album covers of all time.', 'Discussion', 172, 1190, '2025-01-06 13:20:00'),
(2, 'Rock Music Festivals: Best Experiences', 'Share your experiences from rock music festivals! Whether it''s Download, Rock in Rio, or smaller local festivals, let''s hear about your best moments, favorite performances, and festival tips.', 'Review', 187, 1360, '2025-01-05 15:40:00'),
(2, 'The Rise of Nu-Metal: A Look Back', 'Bands like Korn, Limp Bizkit, and Linkin Park brought a new sound to rock in the late 90s and early 2000s. How do you feel about nu-metal''s impact on the genre?', 'Discussion', 163, 1080, '2025-01-04 10:15:00'),
(2, 'Rock Music and Social Change', 'Rock music has often been a voice for social and political change. From protest songs to anthems of rebellion, how has rock music influenced society?', 'Discussion', 195, 1490, '2025-01-03 14:00:00'),
(2, 'The Best Rock Bassists of All Time', 'Often overlooked but crucial to the sound, let''s give credit to the bassists who have shaped rock music. From John Paul Jones to Geddy Lee to Flea, who are your favorites?', 'Discussion', 148, 920, '2025-01-02 12:30:00'),
(2, 'Rock Music Documentaries Worth Watching', 'There are some incredible documentaries about rock bands and musicians. From "The Beatles: Get Back" to "Metallica: Some Kind of Monster". What are your recommendations?', 'Recommendation', 179, 1240, '2025-01-01 16:20:00')
ON DUPLICATE KEY UPDATE title=title;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_news_category ON news(category);
CREATE INDEX IF NOT EXISTS idx_news_created_at ON news(created_at);
CREATE INDEX IF NOT EXISTS idx_news_featured ON news(featured);
CREATE INDEX IF NOT EXISTS idx_tours_date ON tours(date);
CREATE INDEX IF NOT EXISTS idx_top_songs_rank ON top_songs(rank);
CREATE INDEX IF NOT EXISTS idx_community_posts_user_id ON community_posts(user_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_category ON community_posts(category);
CREATE INDEX IF NOT EXISTS idx_community_comments_post_id ON community_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_reviews_type ON reviews(type);
CREATE INDEX IF NOT EXISTS idx_reviews_featured ON reviews(featured);
CREATE INDEX IF NOT EXISTS idx_features_type ON features(type);
CREATE INDEX IF NOT EXISTS idx_features_featured ON features(featured);

