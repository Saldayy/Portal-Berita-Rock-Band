import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styles from './News.module.css';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15; // Show 15 articles per page to create 3 pages (45 articles total)

  // Helper function to generate recent dates
  const getRecentDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  // Mock news data - Rock Music Theme
  const mockNews = [
    {
      id: 1,
      title: 'Metallica Announces World Tour 2025: First Stadium Shows in 5 Years',
      excerpt: 'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia.',
      category: 'Rock',
      author: 'Rock News Desk',
      date: getRecentDate(0),
      views: 12500,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'AC/DC Reunion: Brian Johnson Returns for New Album and Tour',
      excerpt: 'After years of speculation, AC/DC has confirmed that Brian Johnson is back with the band for their highly anticipated new album and world tour. Fans worldwide are celebrating the return of the iconic frontman.',
      category: 'Rock',
      author: 'Rock Editor',
      date: getRecentDate(1),
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 3,
      title: 'Foo Fighters Release First Single Since Taylor Hawkins\' Passing',
      excerpt: 'The Foo Fighters have released their first new music since the tragic passing of drummer Taylor Hawkins. The emotional single pays tribute to their late bandmate while showcasing the band\'s resilience.',
      category: 'Rock',
      author: 'Music Correspondent',
      date: getRecentDate(2),
      views: 18000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 4,
      title: 'Guns N\' Roses Axl Rose Opens Up About Band\'s Reunion Journey',
      excerpt: 'In an exclusive interview, Axl Rose discusses the challenges and triumphs of reuniting with Slash and Duff McKagan, and what fans can expect from the legendary rock band\'s future.',
      category: 'Rock',
      author: 'Rock Journalist',
      date: getRecentDate(3),
      views: 9800,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 5,
      title: 'Led Zeppelin\'s Unreleased Tracks to Be Released in 2025',
      excerpt: 'The legendary band has announced plans to release previously unheard material from their archives, giving fans a rare glimpse into the creative process of one of rock\'s greatest bands.',
      category: 'Rock',
      author: 'Classic Rock Writer',
      date: getRecentDate(4),
      views: 16500,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 6,
      title: 'The Rolling Stones Announce 60th Anniversary Celebration Tour',
      excerpt: 'Mick Jagger and the band are set to embark on their most ambitious tour yet, celebrating six decades of rock and roll excellence with shows across the globe.',
      category: 'Rock',
      author: 'Music Reporter',
      date: getRecentDate(5),
      views: 32000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 7,
      title: 'Rock & Roll Hall of Fame 2025 Inductees Announced',
      excerpt: 'This year\'s class includes some of the most influential artists in rock history, with ceremonies set to take place in Cleveland later this year.',
      category: 'Rock',
      author: 'Music Editor',
      date: getRecentDate(6),
      views: 45000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      sponsor: true
    },
    {
      id: 8,
      title: 'Black Sabbath\'s Tony Iommi Reveals Plans for Final Album',
      excerpt: 'The legendary guitarist discusses the band\'s future and his approach to creating one last masterpiece.',
      category: 'Rock',
      author: 'Heavy Metal Reporter',
      date: getRecentDate(7),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 9,
      title: 'Red Hot Chili Peppers Break Record with 17th Studio Album',
      excerpt: 'The funk-rock legends continue their incredible run with another chart-topping release, proving that age is just a number when it comes to creating timeless music.',
      category: 'Rock',
      author: 'Alternative Rock Writer',
      date: getRecentDate(8),
      views: 19000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 10,
      title: 'Queen + Adam Lambert Announce Epic World Tour Dates',
      excerpt: 'The iconic collaboration between Queen and Adam Lambert continues to captivate audiences worldwide with their spectacular live performances and faithful renditions of classic hits.',
      category: 'Rock',
      author: 'Rock News Desk',
      date: getRecentDate(9),
      views: 56000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 11,
      title: 'Pink Floyd\'s Dark Side of the Moon Celebrates 50th Anniversary',
      excerpt: 'Half a century after its release, the progressive rock masterpiece continues to influence generations of musicians and remains one of the best-selling albums of all time.',
      category: 'Rock',
      author: 'Prog Rock Correspondent',
      date: getRecentDate(10),
      views: 34000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 12,
      title: 'The Who Announces Final Farewell Tour After 60 Years',
      excerpt: 'After six decades of rock and roll, Pete Townshend and Roger Daltrey have announced what they say will be their final tour, giving fans one last chance to see the legendary band live.',
      category: 'Rock',
      author: 'Rock News Desk',
      date: getRecentDate(11),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 13,
      title: 'Nirvana\'s Nevermind: The Album That Changed Everything',
      excerpt: 'Looking back at the grunge masterpiece that defined a generation and revolutionized rock music.',
      category: 'Rock',
      author: 'Grunge Historian',
      date: getRecentDate(12),
      views: 15000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 14,
      title: 'Iron Maiden\'s Bruce Dickinson Returns to Stage After Cancer Battle',
      excerpt: 'The metal legend makes triumphant return with powerful performance that moved fans to tears.',
      category: 'Rock',
      author: 'Heavy Metal Editor',
      date: getRecentDate(13),
      views: 16500,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 15,
      title: 'Pearl Jam Announces New Album and Summer Tour Dates',
      excerpt: 'Eddie Vedder and the band are back with new material and an extensive summer tour that will take them across major festivals and arenas worldwide.',
      category: 'Rock',
      author: 'Alternative Writer',
      date: getRecentDate(14),
      views: 19000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 16,
      title: 'Aerosmith\'s Steven Tyler Opens Up About Recovery Journey',
      excerpt: 'The rock icon shares his personal story of overcoming addiction and how music has been his saving grace throughout the difficult journey.',
      category: 'Rock',
      author: 'Rock Correspondent',
      date: getRecentDate(15),
      views: 22000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 17,
      title: 'Def Leppard and Journey Announce Co-Headlining Stadium Tour',
      excerpt: 'Two of classic rock\'s biggest acts join forces for what promises to be one of the most epic tours of the summer, featuring all their greatest hits.',
      category: 'Rock',
      author: 'Classic Rock Analyst',
      date: getRecentDate(16),
      views: 19000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 18,
      title: 'Tool\'s Maynard James Keenan Discusses New Album Concept',
      excerpt: 'The enigmatic frontman reveals the philosophical themes behind Tool\'s upcoming release and how the band continues to push musical boundaries.',
      category: 'Rock',
      author: 'Progressive Rock Reporter',
      date: getRecentDate(17),
      views: 31000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 19,
      title: 'The Beatles\' Get Back Sessions: Rare Footage Released',
      excerpt: 'Previously unseen footage from the legendary recording sessions offers fans an intimate look at the creative process behind one of music\'s greatest albums.',
      category: 'Rock',
      author: 'Music Historian',
      date: getRecentDate(18),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 20,
      title: 'Green Day Announces Dookie 30th Anniversary Tour',
      excerpt: 'The punk rock icons celebrate three decades of their breakthrough album with a special tour featuring the album played in its entirety.',
      category: 'Rock',
      author: 'Punk Rock Writer',
      date: getRecentDate(19),
      views: 36000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 21,
      title: 'Rage Against The Machine Reunion: First Shows in 11 Years',
      excerpt: 'The politically charged rock band makes their long-awaited return to the stage, bringing their powerful message and explosive performances back to fans.',
      category: 'Rock',
      author: 'Alternative Correspondent',
      date: getRecentDate(20),
      views: 24000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 22,
      title: 'Linkin Park Tribute Concert Honors Chester Bennington',
      excerpt: 'Friends and fellow musicians come together to celebrate the life and music of the late frontman in an emotional tribute that moved thousands to tears.',
      category: 'Rock',
      author: 'Rock Editor',
      date: getRecentDate(21),
      views: 38000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 23,
      title: 'System of a Down Announces First New Music in 18 Years',
      excerpt: 'After nearly two decades, the Armenian-American metal band has finally released new material, much to the excitement of their dedicated fanbase worldwide.',
      category: 'Rock',
      author: 'Metal Writer',
      date: getRecentDate(22),
      views: 29000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 24,
      title: 'Slipknot\'s Corey Taylor Releases Solo Acoustic Album',
      excerpt: 'The masked metal frontman showcases a different side of his musical talent with an intimate acoustic collection that reveals his softer, more vulnerable side.',
      category: 'Rock',
      author: 'Heavy Metal Reporter',
      date: getRecentDate(23),
      views: 42000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 25,
      title: 'The Killers Return with New Album and Las Vegas Residency',
      excerpt: 'The Las Vegas natives announce both a new studio album and a special residency in their hometown, bringing their unique brand of indie rock back home.',
      category: 'Rock',
      author: 'Indie Rock Editor',
      date: getRecentDate(24),
      views: 51000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 26,
      title: 'Arctic Monkeys Break Streaming Records with Latest Release',
      excerpt: 'The British indie rockers continue their evolution with another critically acclaimed album that has broken multiple streaming records and topped charts globally.',
      category: 'Rock',
      author: 'Alternative Music Critic',
      date: getRecentDate(25),
      views: 37000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 27,
      title: 'Muse Announces Drones World Tour: Stadium Shows Confirmed',
      excerpt: 'The British rock trio brings their theatrical live show to stadiums around the world, promising spectacular visuals and powerful performances.',
      category: 'Rock',
      author: 'Progressive Rock Writer',
      date: getRecentDate(26),
      views: 49000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 28,
      title: 'Radiohead\'s Thom Yorke Announces Solo Tour Dates',
      excerpt: 'The Radiohead frontman embarks on a solo tour showcasing his experimental side projects and collaborations, offering fans a unique musical experience.',
      category: 'Rock',
      author: 'Alternative Reporter',
      date: getRecentDate(27),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 29,
      title: 'The Strokes Return to Studio for First Album in 4 Years',
      excerpt: 'The New York garage rock revivalists are back in the studio working on new material, much to the anticipation of fans who have been waiting for fresh music.',
      category: 'Rock',
      author: 'Indie Rock Editor',
      date: getRecentDate(28),
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 30,
      title: 'Ozzy Osbourne Announces Final Tour: No More Tours 2',
      excerpt: 'The Prince of Darkness embarks on his final world tour, promising fans one last chance to experience his legendary live performances.',
      category: 'Rock',
      author: 'Heavy Metal Writer',
      date: getRecentDate(29),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 31,
      title: 'KISS Final Tour: End of the Road World Tour Extended',
      category: 'Rock',
      author: 'Classic Rock Reporter',
      date: getRecentDate(30),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 32,
      title: 'The White Stripes\' Jack White Releases New Solo Album',
      excerpt: 'The former White Stripes frontman continues his solo career with another critically acclaimed release showcasing his unique guitar work.',
      category: 'Rock',
      author: 'Alternative Music Writer',
      date: getRecentDate(31),
      views: 24000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 33,
      title: 'Soundgarden\'s Chris Cornell Tribute Album Released',
      category: 'Rock',
      author: 'Grunge Historian',
      date: getRecentDate(32),
      views: 41000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 34,
      title: 'The Black Keys Announce New Album and Tour Dates',
      excerpt: 'The blues-rock duo returns with new material and an extensive tour that will take them across North America and Europe.',
      category: 'Rock',
      author: 'Blues Rock Writer',
      date: getRecentDate(33),
      views: 19000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 35,
      title: 'Van Halen\'s Unreleased Demos to Be Released Posthumously',
      category: 'Rock',
      author: 'Classic Rock Editor',
      date: getRecentDate(34),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 36,
      title: 'My Chemical Romance Reunion Tour Breaks Records',
      excerpt: 'The emo rock legends\' reunion tour has broken multiple attendance records, proving their lasting impact on the music scene.',
      category: 'Rock',
      author: 'Alternative Rock Reporter',
      date: getRecentDate(35),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 37,
      title: 'The Smashing Pumpkins Announce New Trilogy Album',
      category: 'Rock',
      author: 'Alternative Writer',
      date: getRecentDate(36),
      views: 22000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 38,
      title: 'Nine Inch Nails\' Trent Reznor Wins Academy Award',
      excerpt: 'The industrial rock icon adds another Academy Award to his collection for his work on a major film soundtrack.',
      category: 'Rock',
      author: 'Industrial Rock Writer',
      date: getRecentDate(37),
      views: 31000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 39,
      title: 'The Cure Announces 45th Anniversary World Tour',
      category: 'Rock',
      author: 'Gothic Rock Reporter',
      date: getRecentDate(38),
      views: 38000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 40,
      title: 'Deftones Release First New Music in 4 Years',
      excerpt: 'The alternative metal band has released their first new material in four years, much to the excitement of their dedicated fanbase.',
      category: 'Rock',
      author: 'Alternative Metal Writer',
      date: getRecentDate(39),
      views: 26000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 41,
      title: 'The Doors\' Jim Morrison Documentary Released',
      category: 'Rock',
      author: 'Classic Rock Historian',
      date: getRecentDate(40),
      views: 42000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 42,
      title: 'Korn Announces Follow the Leader 25th Anniversary Tour',
      excerpt: 'The nu-metal pioneers celebrate 25 years of their breakthrough album with a special tour featuring the album played in full.',
      category: 'Rock',
      author: 'Nu Metal Writer',
      date: getRecentDate(41),
      views: 29000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 43,
      title: 'Alice in Chains Announces New Album and Tour',
      category: 'Rock',
      author: 'Grunge Reporter',
      date: getRecentDate(42),
      views: 25000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 44,
      title: 'The Offspring\'s Smash Album Celebrates 30th Anniversary',
      excerpt: 'The punk rock classic celebrates three decades with a special reissue and anniversary tour dates.',
      category: 'Rock',
      author: 'Punk Rock Writer',
      date: getRecentDate(43),
      views: 23000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 45,
      title: 'Stone Temple Pilots Reunion Tour Announced',
      category: 'Rock',
      author: 'Alternative Rock Editor',
      date: getRecentDate(44),
      views: 32000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 46,
      title: 'Limp Bizkit Announces Significant Other 25th Anniversary',
      excerpt: 'The rap-metal band celebrates 25 years of their breakthrough album with special shows and merchandise.',
      category: 'Rock',
      author: 'Rap Metal Writer',
      date: getRecentDate(45),
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 47,
      title: 'The Smashing Pumpkins\' Mellon Collie Reissue Released',
      category: 'Rock',
      author: 'Alternative Music Critic',
      date: getRecentDate(46),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 48,
      title: 'Disturbed Announces New Album and World Tour',
      excerpt: 'The heavy metal band returns with new material and an extensive world tour that will take them across multiple continents.',
      category: 'Rock',
      author: 'Heavy Metal Reporter',
      date: getRecentDate(47),
      views: 34000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 49,
      title: 'The Killers\' Hot Fuss 20th Anniversary Celebration',
      category: 'Rock',
      author: 'Indie Rock Writer',
      date: getRecentDate(48),
      views: 36000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 50,
      title: 'Pantera Reunion Tour with Zakk Wylde Announced',
      excerpt: 'The legendary metal band announces a reunion tour with Zakk Wylde on guitar, honoring the legacy of Dimebag Darrell.',
      category: 'Rock',
      author: 'Heavy Metal Editor',
      date: getRecentDate(49),
      views: 45000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 51,
      title: 'Metallica\'s Master of Puppets Tops Streaming Charts After Stranger Things',
      excerpt: 'The iconic thrash metal anthem experiences a massive resurgence in popularity following its feature in the hit Netflix series.',
      category: 'Metal',
      author: 'Thrash Metal Writer',
      date: getRecentDate(50),
      views: 52000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 52,
      title: 'Green Day Announces American Idiot 20th Anniversary Tour',
      category: 'Punk',
      author: 'Punk Rock Reporter',
      date: getRecentDate(51),
      views: 38000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 53,
      title: 'Tool\'s Fear Inoculum Wins Grammy for Best Metal Performance',
      excerpt: 'The progressive metal band continues their winning streak with another Grammy award for their latest album.',
      category: 'Progressive',
      author: 'Prog Metal Writer',
      date: getRecentDate(52),
      views: 41000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 54,
      title: 'The Who Announces Final Farewell Tour Dates',
      category: 'Classic Rock',
      author: 'Classic Rock Editor',
      date: getRecentDate(53),
      views: 47000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 55,
      title: 'Rage Against the Machine Reunion Tour Sells Out in Minutes',
      excerpt: 'Fans scramble to get tickets as the political rock band announces their first tour in over a decade.',
      category: 'Rock',
      author: 'Alternative Rock Writer',
      date: getRecentDate(54),
      views: 55000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 56,
      title: 'Iron Maiden\'s Legacy of the Beast Tour Breaks Attendance Records',
      category: 'Metal',
      author: 'Heavy Metal Reporter',
      date: getRecentDate(55),
      views: 43000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 57,
      title: 'Pearl Jam Releases New Album After 7-Year Hiatus',
      excerpt: 'The grunge legends return with their first studio album since 2013, showcasing their signature sound and social commentary.',
      category: 'Rock',
      author: 'Grunge Writer',
      date: getRecentDate(56),
      views: 36000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 58,
      title: 'System of a Down Announces First New Music in 17 Years',
      category: 'Metal',
      author: 'Nu Metal Editor',
      date: getRecentDate(57),
      views: 62000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 59,
      title: 'The Clash\'s London Calling Named Greatest Album of All Time',
      category: 'Punk',
      author: 'Punk Historian',
      date: getRecentDate(58),
      views: 29000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 60,
      title: 'Dream Theater Announces 40th Anniversary World Tour',
      excerpt: 'The progressive metal pioneers celebrate four decades of groundbreaking music with an extensive world tour.',
      category: 'Progressive',
      author: 'Prog Rock Writer',
      date: getRecentDate(59),
      views: 34000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 61,
      title: 'Guns N\' Roses\' Appetite for Destruction Tops 30 Million Sales',
      category: 'Rock',
      author: 'Classic Rock Reporter',
      date: getRecentDate(60),
      views: 48000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 62,
      title: 'Slipknot Announces Knotfest Roadshow 2025',
      excerpt: 'The masked metal band brings their annual festival experience to cities across North America and Europe.',
      category: 'Metal',
      author: 'Heavy Metal Writer',
      date: getRecentDate(61),
      views: 51000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 63,
      title: 'The Ramones\' Influence on Punk Rock Celebrated in New Documentary',
      category: 'Punk',
      author: 'Punk Rock Writer',
      date: getRecentDate(62),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 64,
      title: 'Rush\'s 2112 Album Gets Deluxe Reissue Treatment',
      category: 'Progressive',
      author: 'Prog Rock Editor',
      date: getRecentDate(63),
      views: 39000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 65,
      title: 'Aerosmith Announces Final Tour: Peace Out',
      excerpt: 'The rock legends embark on their farewell tour, promising to deliver their greatest hits one last time.',
      category: 'Classic Rock',
      author: 'Classic Rock Writer',
      date: getRecentDate(64),
      views: 56000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 66,
      title: 'Linkin Park\'s Hybrid Theory Celebrates 25th Anniversary',
      category: 'Rock',
      author: 'Alternative Rock Reporter',
      date: getRecentDate(65),
      views: 44000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 67,
      title: 'Judas Priest\'s Rob Halford Announces Solo Album',
      excerpt: 'The Metal God returns with new solo material showcasing his powerful vocals and songwriting skills.',
      category: 'Metal',
      author: 'Heavy Metal Writer',
      date: getRecentDate(66),
      views: 32000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 68,
      title: 'Bad Religion Releases 18th Studio Album',
      category: 'Punk',
      author: 'Punk Rock Writer',
      date: getRecentDate(67),
      views: 25000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 69,
      title: 'King Crimson\'s In the Court of the Crimson King Reissue',
      category: 'Progressive',
      author: 'Prog Rock Historian',
      date: getRecentDate(68),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 70,
      title: 'Deep Purple Announces New Album and World Tour',
      excerpt: 'The hard rock pioneers continue their legacy with new music and an extensive tour schedule.',
      category: 'Classic Rock',
      author: 'Classic Rock Editor',
      date: getRecentDate(69),
      views: 37000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 71,
      title: 'Evanescence Returns with First New Album in 5 Years',
      category: 'Rock',
      author: 'Alternative Writer',
      date: getRecentDate(70),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 72,
      title: 'Megadeth\'s Dave Mustaine Announces Autobiography',
      excerpt: 'The thrash metal legend shares his life story in a new book covering his career and personal journey.',
      category: 'Metal',
      author: 'Thrash Metal Writer',
      date: getRecentDate(71),
      views: 40000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 73,
      title: 'The Misfits Reunion Show Sells Out Madison Square Garden',
      category: 'Punk',
      author: 'Punk Rock Reporter',
      date: getRecentDate(72),
      views: 46000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 74,
      title: 'Yes\' Close to the Edge Gets 50th Anniversary Box Set',
      category: 'Progressive',
      author: 'Prog Rock Writer',
      date: getRecentDate(73),
      views: 31000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 75,
      title: 'ZZ Top\'s Billy Gibbons Releases New Solo Album',
      category: 'Classic Rock',
      author: 'Blues Rock Writer',
      date: getRecentDate(74),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 76,
      title: 'Breaking Benjamin Announces New Album and Tour',
      excerpt: 'The post-grunge band returns with new material and an extensive tour across the United States.',
      category: 'Rock',
      author: 'Alternative Rock Writer',
      date: getRecentDate(75),
      views: 42000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 77,
      title: 'Avenged Sevenfold\'s Life Is But a Dream Tour Announced',
      category: 'Metal',
      author: 'Heavy Metal Reporter',
      date: getRecentDate(76),
      views: 49000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 78,
      title: 'Social Distortion Announces 40th Anniversary Celebration',
      category: 'Punk',
      author: 'Punk Rock Writer',
      date: getRecentDate(77),
      views: 26000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 79,
      title: 'Porcupine Tree Announces New Album and Tour',
      excerpt: 'The progressive rock band returns with their first new material in over a decade.',
      category: 'Progressive',
      author: 'Prog Rock Editor',
      date: getRecentDate(78),
      views: 38000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 80,
      title: 'Lynyrd Skynyrd\'s Free Bird Named Greatest Guitar Solo',
      category: 'Classic Rock',
      author: 'Classic Rock Writer',
      date: getRecentDate(79),
      views: 54000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 81,
      title: 'Three Days Grace Releases New Album',
      category: 'Rock',
      author: 'Alternative Writer',
      date: getRecentDate(80),
      views: 36000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 82,
      title: 'Lamb of God Announces Ashes of the Wake 20th Anniversary Tour',
      excerpt: 'The metal band celebrates two decades of their breakthrough album with a special tour.',
      category: 'Metal',
      author: 'Heavy Metal Writer',
      date: getRecentDate(81),
      views: 43000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 83,
      title: 'NOFX Announces Final Tour After 40 Years',
      category: 'Punk',
      author: 'Punk Rock Reporter',
      date: getRecentDate(82),
      views: 41000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 84,
      title: 'Opeth Announces New Progressive Metal Album',
      category: 'Progressive',
      author: 'Prog Metal Writer',
      date: getRecentDate(83),
      views: 34000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 85,
      title: 'Journey\'s Don\'t Stop Believin\' Hits 1 Billion Streams',
      category: 'Classic Rock',
      author: 'Classic Rock Editor',
      date: getRecentDate(84),
      views: 57000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 86,
      title: 'Shinedown Announces Planet Zero World Tour',
      excerpt: 'The rock band brings their latest album to stages around the world with an extensive tour.',
      category: 'Rock',
      author: 'Alternative Rock Writer',
      date: getRecentDate(85),
      views: 45000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 87,
      title: 'Mastodon Releases New Concept Album',
      category: 'Metal',
      author: 'Prog Metal Writer',
      date: getRecentDate(86),
      views: 39000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 88,
      title: 'The Dead Kennedys\' Fresh Fruit for Rotting Vegetables Reissue',
      category: 'Punk',
      author: 'Punk Historian',
      date: getRecentDate(87),
      views: 30000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 89,
      title: 'Genesis\' The Lamb Lies Down on Broadway Gets Remaster',
      category: 'Progressive',
      author: 'Prog Rock Writer',
      date: getRecentDate(88),
      views: 32000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 90,
      title: 'Fleetwood Mac\'s Rumours Tops Vinyl Sales Charts',
      category: 'Classic Rock',
      author: 'Classic Rock Reporter',
      date: getRecentDate(89),
      views: 48000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 91,
      title: 'Godsmack Announces New Album and Tour Dates',
      category: 'Rock',
      author: 'Alternative Metal Writer',
      date: getRecentDate(90),
      views: 37000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 92,
      title: 'Anthrax Announces Among the Living 35th Anniversary Tour',
      excerpt: 'The thrash metal legends celebrate their classic album with a special tour playing it in full.',
      category: 'Metal',
      author: 'Thrash Metal Writer',
      date: getRecentDate(91),
      views: 44000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 93,
      title: 'Rancid Announces New Album and Tour',
      category: 'Punk',
      author: 'Punk Rock Writer',
      date: getRecentDate(92),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 94,
      title: 'Coheed and Cambria Releases New Concept Album',
      category: 'Progressive',
      author: 'Prog Rock Editor',
      date: getRecentDate(93),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 95,
      title: 'Boston\'s More Than a Feeling Celebrates 50th Anniversary',
      category: 'Classic Rock',
      author: 'Classic Rock Writer',
      date: getRecentDate(94),
      views: 46000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 96,
      title: 'Five Finger Death Punch Announces New Album',
      excerpt: 'The heavy metal band returns with new material showcasing their aggressive sound and powerful vocals.',
      category: 'Metal',
      author: 'Heavy Metal Writer',
      date: getRecentDate(95),
      views: 50000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 97,
      title: 'Bad Brains\' Rock for Light Gets Deluxe Reissue',
      category: 'Punk',
      author: 'Punk Rock Reporter',
      date: getRecentDate(96),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 98,
      title: 'Jethro Tull\'s Aqualung Gets 50th Anniversary Box Set',
      category: 'Progressive',
      author: 'Prog Rock Historian',
      date: getRecentDate(97),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 99,
      title: 'Heart\'s Barracuda Named Greatest Rock Song',
      category: 'Classic Rock',
      author: 'Classic Rock Editor',
      date: getRecentDate(98),
      views: 49000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 100,
      title: 'Volbeat Announces New Album and European Tour',
      excerpt: 'The Danish rock band brings their unique blend of rock and metal to stages across Europe.',
      category: 'Rock',
      author: 'Rock Music Writer',
      date: getRecentDate(99),
      views: 42000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    }
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Body background is handled by ThemeContext
  }, []);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/news');
        const newsData = response.data || [];
        
        // Transform API data to match expected format
        const transformedNews = newsData.map(item => {
          // Generate excerpt from content if not provided
          let excerpt = item.excerpt;
          if (!excerpt && item.content) {
            // Remove HTML tags if any and get first 150 characters
            const plainText = item.content.replace(/<[^>]*>/g, '').trim();
            excerpt = plainText.length > 150 ? plainText.substring(0, 150) + '...' : plainText;
          }
          
          return {
            id: item.id,
            title: item.title,
            excerpt: excerpt || '',
            category: item.category || 'Rock',
            author: item.author || 'Admin',
            date: item.created_at || item.date || new Date().toISOString().split('T')[0],
            views: item.views || 0,
            image_url: item.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
            featured: item.featured || false
          };
        });
        
        // Combine with mock data if API returns empty (fallback)
        const allNews = transformedNews.length > 0 ? transformedNews : mockNews;
        setNews(allNews);
      } catch (error) {
        console.error('Error fetching news:', error);
        // Fallback to mock data if API fails
        setNews(mockNews);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  // Helper function to handle image errors with proxy fallback
  const handleImageError = (e, originalUrl) => {
    // Try proxy if original URL fails
    if (originalUrl && !e.target.src.includes('/api/proxy-image')) {
      e.target.src = `/api/proxy-image?url=${encodeURIComponent(originalUrl)}`;
      e.target.onerror = () => {
        // If proxy also fails, use fallback
        e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
        e.target.onerror = null;
      };
    } else {
      // Use fallback image
      e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
      e.target.onerror = null;
    }
  };

  const categories = ['All', 'Rock', 'Metal', 'Classic Rock', 'Punk', 'Progressive'];
  const filteredNews = selectedCategory === 'All' 
    ? news 
    : news.filter(item => item.category === selectedCategory);

  const featuredNews = news.filter(item => item.featured);
  const regularNews = filteredNews.filter(item => !item.featured);

  // Pagination logic
  const totalPages = Math.ceil(regularNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedNews = regularNews.slice(startIndex, endIndex);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  if (loading) {
    return (
      <div className={styles.newsPage}>
        <div className={styles.loadingContainer}>
          <div className={styles.loader}></div>
          <p>Loading news...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.newsPage}>
      {/* Hero Featured Section */}
      {featuredNews.length > 0 && (
        <div className={styles.heroSection}>
          <Link to={`/news/${featuredNews[0].id}`} className={styles.heroCard}>
            <div className={styles.heroImageWrapper}>
              <img 
                src={featuredNews[0].image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'} 
                alt={featuredNews[0].title} 
                className={styles.heroImage}
                onError={(e) => handleImageError(e, featuredNews[0].image_url)}
                onLoad={(e) => {
                  // Image loaded successfully
                  e.target.style.opacity = '1';
                }}
                style={{ opacity: 0, transition: 'opacity 0.3s' }}
                loading="lazy"
              />
              <div className={styles.heroGradient}></div>
                        </div>
            <div className={styles.heroContent}>
              <div className={styles.heroCategory}>{featuredNews[0].category}</div>
              <h1 className={styles.heroTitle}>{featuredNews[0].title}</h1>
              {featuredNews[0].excerpt && (
                <p className={styles.heroExcerpt}>{featuredNews[0].excerpt}</p>
              )}
              <div className={styles.heroMeta}>
                <span>{featuredNews[0].author}</span>
                <span>•</span>
                <span>{formatTimeAgo(featuredNews[0].date)}</span>
                        <span>•</span>
                <span>{featuredNews[0].views} views</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Category Filter */}
      <div className={styles.categoryFilter}>
        <div className={styles.categoryFilterContainer}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryButton} ${selectedCategory === category ? styles.active : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
                  ))}
                </div>
              </div>

      {/* Asymmetric Grid Layout */}
      <div className={styles.mainContainer}>
        <div className={styles.masonryGrid}>
          {paginatedNews.map((article, index) => {
            const animationDelay = index * 0.05;
            // Different layout patterns based on page number
            let sizeClass = 'normal';
            
            // Page 1: Large cards every 7th, wide every 5th, tall every 3rd
            if (currentPage === 1) {
              sizeClass = 
                index % 7 === 0 ? 'large' :
                index % 5 === 0 ? 'wide' :
                index % 3 === 0 ? 'tall' :
                'normal';
            }
            // Page 2: Large cards every 5th, wide every 4th, tall every 2nd
            else if (currentPage === 2) {
              sizeClass = 
                index % 5 === 0 ? 'large' :
                index % 4 === 0 ? 'wide' :
                index % 2 === 0 ? 'tall' :
                'normal';
            }
            // Page 3: Large cards every 6th, wide every 3rd, tall every 4th
            else if (currentPage === 3) {
              sizeClass = 
                index % 6 === 0 ? 'large' :
                index % 3 === 0 ? 'wide' :
                index % 4 === 0 ? 'tall' :
                'normal';
            }
            // Page 4: Large cards every 4th, wide every 6th, tall every 5th
            else if (currentPage === 4) {
              sizeClass = 
                index % 4 === 0 ? 'large' :
                index % 6 === 0 ? 'wide' :
                index % 5 === 0 ? 'tall' :
                'normal';
            }
            // Page 5+: Rotate through patterns
            else {
              const patternIndex = (currentPage - 1) % 4;
              if (patternIndex === 0) {
                // Pattern A: More large cards
                sizeClass = 
                  index % 4 === 0 ? 'large' :
                  index % 3 === 0 ? 'wide' :
                  index % 5 === 0 ? 'tall' :
                  'normal';
              } else if (patternIndex === 1) {
                // Pattern B: More wide cards
                sizeClass = 
                  index % 6 === 0 ? 'large' :
                  index % 3 === 0 ? 'wide' :
                  index % 4 === 0 ? 'tall' :
                  'normal';
              } else if (patternIndex === 2) {
                // Pattern C: More tall cards
                sizeClass = 
                  index % 7 === 0 ? 'large' :
                  index % 5 === 0 ? 'wide' :
                  index % 2 === 0 ? 'tall' :
                  'normal';
              } else {
                // Pattern D: Balanced mix
                sizeClass = 
                  index % 5 === 0 ? 'large' :
                  index % 4 === 0 ? 'wide' :
                  index % 3 === 0 ? 'tall' :
                  'normal';
              }
            }

            return (
              <Link 
                key={article.id} 
                to={`/news/${article.id}`}
                className={`${styles.newsCard} ${styles[sizeClass]}`}
                style={{ animationDelay: `${animationDelay}s` }}
              >
                <div className={styles.cardImageWrapper}>
                  <img 
                    src={article.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'} 
                    alt={article.title} 
                    className={styles.cardImage}
                    onError={(e) => handleImageError(e, article.image_url)}
                    loading="lazy"
                  />
                  <div className={styles.cardOverlay}></div>
                  <div className={styles.cardCategory}>{article.category}</div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{article.title}</h3>
                  {article.excerpt && sizeClass !== 'normal' && (
                    <p className={styles.cardExcerpt}>{article.excerpt}</p>
                  )}
                  <div className={styles.cardMeta}>
                    <span className={styles.cardAuthor}>{article.author}</span>
                    <span className={styles.cardSeparator}>•</span>
                    <span className={styles.cardTime}>{formatTimeAgo(article.date)}</span>
                    <span className={styles.cardViews}>{article.views} views</span>
                      </div>
                    </div>
                  </Link>
            );
          })}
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
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // Show first page, last page, current page, and pages around current
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                      return (
                        <button
                          key={page}
                      className={`${styles.paginationNumber} ${currentPage === page ? styles.active : ''}`}
                      onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className={styles.paginationEllipsis}>...</span>;
                }
                return null;
                    })}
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

export default News;
