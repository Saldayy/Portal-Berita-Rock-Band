import { useEffect, useState } from 'react';
import { FaSpotify, FaYoutube, FaTrophy, FaMusic } from 'react-icons/fa';
import styles from './TopSongs.module.css';

const TopSongs = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Mock Top 100 Rock Songs
  const mockSongs = Array.from({ length: 100 }, (_, i) => {
    const rank = i + 1;
    const topSongs = [
      { title: 'Stairway to Heaven', artist: 'Led Zeppelin', album: 'Led Zeppelin IV', year: 1971 },
      { title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', year: 1975 },
      { title: 'Hotel California', artist: 'Eagles', album: 'Hotel California', year: 1976 },
      { title: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', album: 'Appetite for Destruction', year: 1987 },
      { title: 'Smells Like Teen Spirit', artist: 'Nirvana', album: 'Nevermind', year: 1991 },
      { title: 'Enter Sandman', artist: 'Metallica', album: 'Metallica', year: 1991 },
      { title: 'Back in Black', artist: 'AC/DC', album: 'Back in Black', year: 1980 },
      { title: 'November Rain', artist: 'Guns N\' Roses', album: 'Use Your Illusion I', year: 1991 },
      { title: 'Comfortably Numb', artist: 'Pink Floyd', album: 'The Wall', year: 1979 },
      { title: 'Thunderstruck', artist: 'AC/DC', album: 'The Razors Edge', year: 1990 },
      { title: 'Master of Puppets', artist: 'Metallica', album: 'Master of Puppets', year: 1986 },
      { title: 'Welcome to the Jungle', artist: 'Guns N\' Roses', album: 'Appetite for Destruction', year: 1987 },
      { title: 'Paranoid', artist: 'Black Sabbath', album: 'Paranoid', year: 1970 },
      { title: 'Iron Man', artist: 'Black Sabbath', album: 'Paranoid', year: 1970 },
      { title: 'Kashmir', artist: 'Led Zeppelin', album: 'Physical Graffiti', year: 1975 },
      { title: 'Whole Lotta Love', artist: 'Led Zeppelin', album: 'Led Zeppelin II', year: 1969 },
      { title: 'We Will Rock You', artist: 'Queen', album: 'News of the World', year: 1977 },
      { title: 'Don\'t Stop Believin\'', artist: 'Journey', album: 'Escape', year: 1981 },
      { title: 'Livin\' on a Prayer', artist: 'Bon Jovi', album: 'Slippery When Wet', year: 1986 },
      { title: 'You Shook Me All Night Long', artist: 'AC/DC', album: 'Back in Black', year: 1980 },
      { title: 'Free Bird', artist: 'Lynyrd Skynyrd', album: '(Pronounced \'Lĕh-\'nérd \'Skin-\'nérd)', year: 1973 },
      { title: 'Highway to Hell', artist: 'AC/DC', album: 'Highway to Hell', year: 1979 },
      { title: 'Paint It Black', artist: 'The Rolling Stones', album: 'Aftermath', year: 1966 },
      { title: 'Sympathy for the Devil', artist: 'The Rolling Stones', album: 'Beggars Banquet', year: 1968 },
      { title: 'Gimme Shelter', artist: 'The Rolling Stones', album: 'Let It Bleed', year: 1969 },
      { title: 'Another Brick in the Wall', artist: 'Pink Floyd', album: 'The Wall', year: 1979 },
      { title: 'Wish You Were Here', artist: 'Pink Floyd', album: 'Wish You Were Here', year: 1975 },
      { title: 'Money', artist: 'Pink Floyd', album: 'The Dark Side of the Moon', year: 1973 },
      { title: 'Time', artist: 'Pink Floyd', album: 'The Dark Side of the Moon', year: 1973 },
      { title: 'The Number of the Beast', artist: 'Iron Maiden', album: 'The Number of the Beast', year: 1982 },
      { title: 'Run to the Hills', artist: 'Iron Maiden', album: 'The Number of the Beast', year: 1982 },
      { title: 'Fear of the Dark', artist: 'Iron Maiden', album: 'Fear of the Dark', year: 1992 },
      { title: 'Crazy Train', artist: 'Ozzy Osbourne', album: 'Blizzard of Ozz', year: 1980 },
      { title: 'Mr. Crowley', artist: 'Ozzy Osbourne', album: 'Blizzard of Ozz', year: 1980 },
      { title: 'War Pigs', artist: 'Black Sabbath', album: 'Paranoid', year: 1970 },
      { title: 'Heaven and Hell', artist: 'Black Sabbath', album: 'Heaven and Hell', year: 1980 },
      { title: 'The Trooper', artist: 'Iron Maiden', album: 'Piece of Mind', year: 1983 },
      { title: 'Ace of Spades', artist: 'Motörhead', album: 'Ace of Spades', year: 1980 },
      { title: 'Overkill', artist: 'Motörhead', album: 'Overkill', year: 1979 },
      { title: 'Breaking the Law', artist: 'Judas Priest', album: 'British Steel', year: 1980 },
      { title: 'Painkiller', artist: 'Judas Priest', album: 'Painkiller', year: 1990 },
      { title: 'You\'ve Got Another Thing Comin\'', artist: 'Judas Priest', album: 'Screaming for Vengeance', year: 1982 },
      { title: 'Roxanne', artist: 'The Police', album: 'Outlandos d\'Amour', year: 1978 },
      { title: 'Message in a Bottle', artist: 'The Police', album: 'Reggatta de Blanc', year: 1979 },
      { title: 'Every Breath You Take', artist: 'The Police', album: 'Synchronicity', year: 1983 },
      { title: 'Californication', artist: 'Red Hot Chili Peppers', album: 'Californication', year: 1999 },
      { title: 'Under the Bridge', artist: 'Red Hot Chili Peppers', album: 'Blood Sugar Sex Magik', year: 1991 },
      { title: 'Give It Away', artist: 'Red Hot Chili Peppers', album: 'Blood Sugar Sex Magik', year: 1991 },
      { title: 'Scar Tissue', artist: 'Red Hot Chili Peppers', album: 'Californication', year: 1999 },
      { title: 'Dani California', artist: 'Red Hot Chili Peppers', album: 'Stadium Arcadium', year: 2006 },
      { title: 'Black', artist: 'Pearl Jam', album: 'Ten', year: 1991 },
      { title: 'Alive', artist: 'Pearl Jam', album: 'Ten', year: 1991 },
      { title: 'Jeremy', artist: 'Pearl Jam', album: 'Ten', year: 1991 },
      { title: 'Even Flow', artist: 'Pearl Jam', album: 'Ten', year: 1991 },
      { title: 'Yellow Ledbetter', artist: 'Pearl Jam', album: 'Lost Dogs', year: 2003 },
      { title: 'Come As You Are', artist: 'Nirvana', album: 'Nevermind', year: 1991 },
      { title: 'Lithium', artist: 'Nirvana', album: 'Nevermind', year: 1991 },
      { title: 'In Bloom', artist: 'Nirvana', album: 'Nevermind', year: 1991 },
      { title: 'Heart-Shaped Box', artist: 'Nirvana', album: 'In Utero', year: 1993 },
      { title: 'About a Girl', artist: 'Nirvana', album: 'Bleach', year: 1989 },
      { title: 'The Man Who Sold the World', artist: 'Nirvana', album: 'MTV Unplugged in New York', year: 1994 },
      { title: 'Everlong', artist: 'Foo Fighters', album: 'The Colour and the Shape', year: 1997 },
      { title: 'The Pretender', artist: 'Foo Fighters', album: 'Echoes, Silence, Patience & Grace', year: 2007 },
      { title: 'Learn to Fly', artist: 'Foo Fighters', album: 'There Is Nothing Left to Lose', year: 1999 },
      { title: 'Best of You', artist: 'Foo Fighters', album: 'In Your Honor', year: 2005 },
      { title: 'My Hero', artist: 'Foo Fighters', album: 'The Colour and the Shape', year: 1997 },
      { title: 'Times Like These', artist: 'Foo Fighters', album: 'One by One', year: 2002 },
      { title: 'Walk', artist: 'Foo Fighters', album: 'Wasting Light', year: 2011 },
      { title: 'Schism', artist: 'Tool', album: 'Lateralus', year: 2001 },
      { title: 'Sober', artist: 'Tool', album: 'Undertow', year: 1993 },
      { title: 'Forty Six & 2', artist: 'Tool', album: 'Ænima', year: 1996 },
      { title: 'The Pot', artist: 'Tool', album: '10,000 Days', year: 2006 },
      { title: 'Lateralus', artist: 'Tool', album: 'Lateralus', year: 2001 },
      { title: 'Stinkfist', artist: 'Tool', album: 'Ænima', year: 1996 },
      { title: 'Vicarious', artist: 'Tool', album: '10,000 Days', year: 2006 },
      { title: 'Parabola', artist: 'Tool', album: 'Lateralus', year: 2001 },
      { title: 'Killing in the Name', artist: 'Rage Against the Machine', album: 'Rage Against the Machine', year: 1992 },
      { title: 'Bulls on Parade', artist: 'Rage Against the Machine', album: 'Evil Empire', year: 1996 },
      { title: 'Guerrilla Radio', artist: 'Rage Against the Machine', album: 'The Battle of Los Angeles', year: 1999 },
      { title: 'Wake Up', artist: 'Rage Against the Machine', album: 'Rage Against the Machine', year: 1992 },
      { title: 'Testify', artist: 'Rage Against the Machine', album: 'The Battle of Los Angeles', year: 1999 },
      { title: 'Know Your Enemy', artist: 'Rage Against the Machine', album: 'Rage Against the Machine', year: 1992 },
      { title: 'Bombtrack', artist: 'Rage Against the Machine', album: 'Rage Against the Machine', year: 1992 },
      { title: 'Freedom', artist: 'Rage Against the Machine', album: 'Rage Against the Machine', year: 1992 },
      { title: 'Chop Suey!', artist: 'System of a Down', album: 'Toxicity', year: 2001 },
      { title: 'Toxicity', artist: 'System of a Down', album: 'Toxicity', year: 2001 },
      { title: 'Aerials', artist: 'System of a Down', album: 'Toxicity', year: 2001 },
      { title: 'B.Y.O.B.', artist: 'System of a Down', album: 'Mezmerize', year: 2005 },
      { title: 'Lonely Day', artist: 'System of a Down', album: 'Hypnotize', year: 2005 },
      { title: 'Sugar', artist: 'System of a Down', album: 'System of a Down', year: 1998 },
      { title: 'Spiders', artist: 'System of a Down', album: 'System of a Down', year: 1998 },
      { title: 'Psycho', artist: 'System of a Down', album: 'Toxicity', year: 2001 },
      { title: 'Duality', artist: 'Slipknot', album: 'Vol. 3: (The Subliminal Verses)', year: 2004 },
      { title: 'Wait and Bleed', artist: 'Slipknot', album: 'Slipknot', year: 1999 },
      { title: 'Before I Forget', artist: 'Slipknot', album: 'Vol. 3: (The Subliminal Verses)', year: 2004 },
      { title: 'Psychosocial', artist: 'Slipknot', album: 'All Hope Is Gone', year: 2008 },
      { title: 'The Devil in I', artist: 'Slipknot', album: '.5: The Gray Chapter', year: 2014 },
      { title: 'Unsainted', artist: 'Slipknot', album: 'We Are Not Your Kind', year: 2019 },
      { title: 'People = Shit', artist: 'Slipknot', album: 'Iowa', year: 2001 },
      { title: 'Surfacing', artist: 'Slipknot', album: 'Slipknot', year: 1999 },
      { title: 'Korn - Freak on a Leash', artist: 'Korn', album: 'Follow the Leader', year: 1998 },
      { title: 'Blind', artist: 'Korn', album: 'Korn', year: 1994 },
      { title: 'Got the Life', artist: 'Korn', album: 'Follow the Leader', year: 1998 },
      { title: 'Falling Away from Me', artist: 'Korn', album: 'Issues', year: 1999 },
      { title: 'Here to Stay', artist: 'Korn', album: 'Untouchables', year: 2002 },
      { title: 'Coming Undone', artist: 'Korn', album: 'See You on the Other Side', year: 2005 },
      { title: 'Twisted Transistor', artist: 'Korn', album: 'See You on the Other Side', year: 2005 },
      { title: 'Y\'All Want a Single', artist: 'Korn', album: 'Take a Look in the Mirror', year: 2003 }
    ];

    const songData = topSongs[i] || {
      title: `Rock Anthem ${rank}`,
      artist: 'Various Artists',
      album: 'Greatest Hits',
      year: 1970 + (i % 50)
    };

    return {
      id: rank,
      rank: rank,
      title: songData.title,
      artist: songData.artist,
      album: songData.album,
      year: songData.year,
      description: `One of the greatest rock songs of all time from ${songData.artist}'s iconic album ${songData.album}.`,
      spotify_url: `https://open.spotify.com/track/${rank}`,
      youtube_url: `https://www.youtube.com/watch?v=${rank}`
    };
  });

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        // In production, use: const response = await axios.get('/api/top-songs');
        // For now, use mock data
        await new Promise(resolve => setTimeout(resolve, 500));
        setSongs(mockSongs);
      } catch (error) {
        console.error('Error fetching songs:', error);
        setSongs(mockSongs); // Fallback to mock data
      } finally {
        setLoading(false);
      }
    };
    fetchSongs();
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedSongs = songs.slice(startIndex, endIndex);
  const totalPages = Math.ceil(songs.length / itemsPerPage);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Loading top songs...</p>
      </div>
    );
  }

  return (
    <div className={styles.topSongsPage}>
      {/* Main Container */}
      <div className={styles.mainContainer}>
        <div className={styles.songsList}>
          {paginatedSongs.map((song, index) => (
            <div 
              key={song.id} 
              className={styles.songCard}
              style={{ animationDelay: `${index * 0.03}s` }}
            >
              <div className={styles.rankContainer}>
                {song.rank <= 3 ? (
                  <div className={`${styles.rankBadge} ${styles.rankTop}`}>
                    <FaTrophy className={styles.trophyIcon} />
                    <span className={styles.rankNumber}>{song.rank}</span>
                  </div>
                ) : (
                  <div className={styles.rankBadge}>
                    <span className={styles.rankNumber}>#{song.rank}</span>
                  </div>
                )}
              </div>

              <div className={styles.songContent}>
                <div className={styles.songInfo}>
                  <h3 className={styles.songTitle}>{song.title}</h3>
                  <div className={styles.songArtist}>{song.artist}</div>
                  <div className={styles.songAlbum}>
                    <FaMusic className={styles.albumIcon} />
                    <span>{song.album} ({song.year})</span>
                  </div>
                  {song.description && (
                    <p className={styles.songDescription}>{song.description}</p>
                  )}
                </div>

                <div className={styles.songActions}>
                  {song.spotify_url && (
                    <a
                      href={song.spotify_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionButton}
                      title="Listen on Spotify"
                    >
                      <FaSpotify />
                    </a>
                  )}
                  {song.youtube_url && (
                    <a
                      href={song.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionButton}
                      title="Watch on YouTube"
                    >
                      <FaYoutube />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.paginationButton}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <div className={styles.paginationNumbers}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={`${styles.paginationNumber} ${currentPage === page ? styles.active : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              className={styles.paginationButton}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopSongs;
