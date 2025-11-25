import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaMusic, FaCalendarAlt, FaCompactDisc, FaHeadphones } from 'react-icons/fa';
import styles from './Reviews.module.css';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Helper function to generate recent dates
  const getRecentDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  // Mock reviews data - Rock Music Theme
  const mockReviews = [
    {
      id: 1,
      title: 'Metallica - 72 Seasons',
      type: 'Album',
      artist: 'Metallica',
      rating: 4.5,
      excerpt: 'Metallica returns with their most cohesive album in years. The thrash metal legends deliver powerful riffs and James Hetfield\'s signature vocals that remind us why they remain at the top of the metal world.',
      author: 'Metal Critic',
      date: getRecentDate(0),
      views: 12500,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'AC/DC Live at Wembley Stadium',
      type: 'Concert',
      artist: 'AC/DC',
      rating: 5.0,
      excerpt: 'An electrifying performance that proves AC/DC still has the power to rock stadiums. Brian Johnson\'s vocals were on point, and the band\'s energy was infectious throughout the entire set.',
      author: 'Concert Reviewer',
      date: getRecentDate(1),
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 3,
      title: 'Foo Fighters - But Here We Are',
      type: 'Album',
      artist: 'Foo Fighters',
      rating: 4.8,
      excerpt: 'A deeply emotional and powerful album that serves as both a tribute and a testament to resilience. Dave Grohl and the band deliver their most heartfelt work yet.',
      author: 'Rock Critic',
      date: getRecentDate(2),
      views: 18000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 4,
      title: 'Guns N\' Roses - Appetite for Destruction (Reissue)',
      type: 'Album',
      artist: 'Guns N\' Roses',
      rating: 5.0,
      excerpt: 'The remastered version of this classic album brings new life to timeless tracks. The improved sound quality makes this essential listening for any rock fan.',
      author: 'Classic Rock Reviewer',
      date: getRecentDate(3),
      views: 32000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 5,
      title: 'The Rolling Stones - Hackney Diamonds',
      type: 'Album',
      artist: 'The Rolling Stones',
      rating: 4.7,
      excerpt: 'The Stones prove they still have it after 60 years. This album showcases their timeless sound with modern production that respects their legendary status.',
      author: 'Music Critic',
      date: getRecentDate(4),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 6,
      title: 'Black Sabbath - Paranoid (50th Anniversary)',
      type: 'Album',
      artist: 'Black Sabbath',
      rating: 5.0,
      excerpt: 'The anniversary edition of this metal masterpiece includes rare demos and live recordings. A must-have for any metal collection.',
      author: 'Heavy Metal Writer',
      date: getRecentDate(5),
      views: 25000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 7,
      title: 'Led Zeppelin - Physical Graffiti (Deluxe)',
      type: 'Album',
      artist: 'Led Zeppelin',
      rating: 5.0,
      excerpt: 'The deluxe edition reveals the depth of this double album masterpiece. Previously unreleased tracks show the band at their creative peak.',
      author: 'Classic Rock Critic',
      date: getRecentDate(6),
      views: 35000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 8,
      title: 'Queen + Adam Lambert - Live Aid Tribute',
      type: 'Concert',
      artist: 'Queen + Adam Lambert',
      rating: 4.9,
      excerpt: 'Adam Lambert proves he\'s the perfect fit for Queen\'s legacy. The tribute concert was a celebration of Freddie Mercury\'s music and spirit.',
      author: 'Concert Reviewer',
      date: getRecentDate(7),
      views: 42000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 9,
      title: 'Pink Floyd - The Dark Side of the Moon (Remaster)',
      type: 'Album',
      artist: 'Pink Floyd',
      rating: 5.0,
      excerpt: 'The remastered version brings new clarity to this progressive rock masterpiece. Every detail is crisp and the soundstage is immersive.',
      author: 'Prog Rock Writer',
      date: getRecentDate(8),
      views: 38000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 10,
      title: 'Iron Maiden - Senjutsu',
      type: 'Album',
      artist: 'Iron Maiden',
      rating: 4.6,
      excerpt: 'The British metal legends deliver another epic album with their signature storytelling and powerful instrumentation. Bruce Dickinson\'s vocals are as strong as ever.',
      author: 'Heavy Metal Critic',
      date: getRecentDate(9),
      views: 22000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 11,
      title: 'The Who - Who\'s Next (50th Anniversary)',
      type: 'Album',
      artist: 'The Who',
      rating: 5.0,
      excerpt: 'The anniversary edition includes a treasure trove of outtakes and live performances. A definitive release of this rock classic.',
      author: 'Classic Rock Reviewer',
      date: getRecentDate(10),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 12,
      title: 'Red Hot Chili Peppers - Unlimited Love',
      type: 'Album',
      artist: 'Red Hot Chili Peppers',
      rating: 4.5,
      excerpt: 'With John Frusciante back in the fold, the Chili Peppers deliver their best album in years. The chemistry is undeniable.',
      author: 'Alternative Rock Writer',
      date: getRecentDate(11),
      views: 19000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 13,
      title: 'Muse - Will of the People',
      type: 'Album',
      artist: 'Muse',
      rating: 4.4,
      excerpt: 'Muse continues to push boundaries with their theatrical approach to rock. The album is ambitious and delivers on its promises.',
      author: 'Progressive Rock Critic',
      date: getRecentDate(12),
      views: 16000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 14,
      title: 'Tool - Fear Inoculum',
      type: 'Album',
      artist: 'Tool',
      rating: 4.9,
      excerpt: 'Tool\'s long-awaited return is worth the wait. The progressive metal band delivers complex, layered compositions that reward repeated listens.',
      author: 'Prog Metal Writer',
      date: getRecentDate(13),
      views: 41000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 15,
      title: 'Green Day - American Idiot (20th Anniversary)',
      type: 'Album',
      artist: 'Green Day',
      rating: 5.0,
      excerpt: 'The anniversary edition of this punk rock opera includes demos and live tracks. A reminder of why this album defined a generation.',
      author: 'Punk Rock Reviewer',
      date: getRecentDate(14),
      views: 33000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 16,
      title: 'Nirvana - Nevermind (30th Anniversary)',
      type: 'Album',
      artist: 'Nirvana',
      rating: 5.0,
      excerpt: 'The anniversary release includes rare B-sides and live recordings. A comprehensive look at the album that changed rock music forever.',
      author: 'Grunge Historian',
      date: getRecentDate(15),
      views: 45000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 17,
      title: 'The Beatles - Abbey Road (Remaster)',
      type: 'Album',
      artist: 'The Beatles',
      rating: 5.0,
      excerpt: 'The remastered version brings new life to this iconic album. The sound quality is pristine and reveals details previously unheard.',
      author: 'Classic Rock Critic',
      date: getRecentDate(16),
      views: 50000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 18,
      title: 'Slipknot - The End, So Far',
      type: 'Album',
      artist: 'Slipknot',
      rating: 4.3,
      excerpt: 'Slipknot continues to evolve their sound while maintaining their aggressive edge. The album showcases the band\'s versatility.',
      author: 'Nu Metal Writer',
      date: getRecentDate(17),
      views: 24000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 19,
      title: 'Rage Against the Machine - Reunion Tour',
      type: 'Concert',
      artist: 'Rage Against the Machine',
      rating: 5.0,
      excerpt: 'The reunion tour was everything fans hoped for. The band\'s political message and powerful performance were as relevant as ever.',
      author: 'Concert Critic',
      date: getRecentDate(18),
      views: 55000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 20,
      title: 'The Strokes - The New Abnormal',
      type: 'Album',
      artist: 'The Strokes',
      rating: 4.6,
      excerpt: 'The Strokes return with their most mature work yet. The album balances their garage rock roots with refined songwriting.',
      author: 'Indie Rock Reviewer',
      date: getRecentDate(19),
      views: 17000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 21,
      title: 'Pearl Jam - Gigaton',
      type: 'Album',
      artist: 'Pearl Jam',
      rating: 4.5,
      excerpt: 'Pearl Jam delivers a powerful album that addresses social issues while maintaining their signature sound. Eddie Vedder\'s vocals are as passionate as ever.',
      author: 'Grunge Writer',
      date: getRecentDate(20),
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 22,
      title: 'System of a Down - Toxicity (20th Anniversary)',
      type: 'Album',
      artist: 'System of a Down',
      rating: 5.0,
      excerpt: 'The anniversary edition of this nu-metal classic includes rare tracks and live recordings. A reminder of the band\'s unique sound and message.',
      author: 'Metal Critic',
      date: getRecentDate(21),
      views: 48000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 23,
      title: 'The Killers - Pressure Machine',
      type: 'Album',
      artist: 'The Killers',
      rating: 4.4,
      excerpt: 'A departure from their usual sound, this album showcases The Killers\' storytelling abilities. A thoughtful and introspective work.',
      author: 'Alternative Writer',
      date: getRecentDate(22),
      views: 15000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 24,
      title: 'Linkin Park - Hybrid Theory (20th Anniversary)',
      type: 'Album',
      artist: 'Linkin Park',
      rating: 5.0,
      excerpt: 'The anniversary release includes demos and unreleased tracks. A comprehensive look at the album that defined a generation of rock fans.',
      author: 'Nu Metal Reviewer',
      date: getRecentDate(23),
      views: 52000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 25,
      title: 'My Chemical Romance - The Black Parade (Reissue)',
      type: 'Album',
      artist: 'My Chemical Romance',
      rating: 5.0,
      excerpt: 'The reissue includes B-sides and live tracks from the era. A reminder of why this album remains a masterpiece of emo rock.',
      author: 'Alternative Rock Critic',
      date: getRecentDate(24),
      views: 36000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 26,
      title: 'The Smashing Pumpkins - Mellon Collie and the Infinite Sadness (Deluxe)',
      type: 'Album',
      artist: 'The Smashing Pumpkins',
      rating: 5.0,
      excerpt: 'The deluxe edition includes rare demos and alternate versions. A comprehensive look at this ambitious double album.',
      author: 'Alternative Writer',
      date: getRecentDate(25),
      views: 29000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 27,
      title: 'Nine Inch Nails - The Downward Spiral (Remaster)',
      type: 'Album',
      artist: 'Nine Inch Nails',
      rating: 5.0,
      excerpt: 'The remastered version brings new clarity to this industrial rock masterpiece. Trent Reznor\'s vision is as powerful as ever.',
      author: 'Industrial Rock Critic',
      date: getRecentDate(26),
      views: 31000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 28,
      title: 'The Cure - Disintegration (30th Anniversary)',
      type: 'Album',
      artist: 'The Cure',
      rating: 5.0,
      excerpt: 'The anniversary edition includes rare tracks and live recordings. A reminder of why this album is considered a gothic rock masterpiece.',
      author: 'Gothic Rock Writer',
      date: getRecentDate(27),
      views: 27000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 29,
      title: 'Deftones - Ohms',
      type: 'Album',
      artist: 'Deftones',
      rating: 4.7,
      excerpt: 'Deftones continue to evolve their sound with this atmospheric album. Chino Moreno\'s vocals are haunting and powerful.',
      author: 'Alternative Metal Critic',
      date: getRecentDate(28),
      views: 23000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 30,
      title: 'The Doors - L.A. Woman (50th Anniversary)',
      type: 'Album',
      artist: 'The Doors',
      rating: 5.0,
      excerpt: 'The anniversary release includes rare outtakes and live recordings. A comprehensive look at the band\'s final studio album with Jim Morrison.',
      author: 'Classic Rock Historian',
      date: getRecentDate(29),
      views: 39000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    // Single Reviews
    {
      id: 31,
      title: 'Metallica - Lux Æterna',
      type: 'Single',
      artist: 'Metallica',
      rating: 4.7,
      excerpt: 'A powerful return to form for the thrash metal legends. The single showcases their signature aggressive sound with modern production.',
      author: 'Metal Critic',
      date: getRecentDate(0),
      views: 15000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 32,
      title: 'Foo Fighters - Rescued',
      type: 'Single',
      artist: 'Foo Fighters',
      rating: 4.8,
      excerpt: 'An emotional and powerful single that captures the band\'s resilience. Dave Grohl\'s vocals are raw and heartfelt.',
      author: 'Rock Critic',
      date: getRecentDate(1),
      views: 12000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 33,
      title: 'Red Hot Chili Peppers - Black Summer',
      type: 'Single',
      artist: 'Red Hot Chili Peppers',
      rating: 4.5,
      excerpt: 'With John Frusciante back, this single proves the band still has their magic. The chemistry between members is undeniable.',
      author: 'Alternative Rock Writer',
      date: getRecentDate(2),
      views: 18000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 34,
      title: 'Green Day - The American Dream Is Killing Me',
      type: 'Single',
      artist: 'Green Day',
      rating: 4.6,
      excerpt: 'A politically charged single that shows Green Day hasn\'t lost their edge. The punk energy is as strong as ever.',
      author: 'Punk Rock Reviewer',
      date: getRecentDate(3),
      views: 14000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 35,
      title: 'The Rolling Stones - Angry',
      type: 'Single',
      artist: 'The Rolling Stones',
      rating: 4.7,
      excerpt: 'The Stones prove they can still rock with this energetic single. Mick Jagger\'s vocals are as powerful as ever.',
      author: 'Music Critic',
      date: getRecentDate(4),
      views: 16000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 36,
      title: 'Muse - Kill or Be Killed',
      type: 'Single',
      artist: 'Muse',
      rating: 4.4,
      excerpt: 'A heavy and intense single that showcases Muse\'s theatrical approach. The song builds to an explosive climax.',
      author: 'Progressive Rock Critic',
      date: getRecentDate(0),
      views: 11000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 37,
      title: 'Iron Maiden - The Writing on the Wall',
      type: 'Single',
      artist: 'Iron Maiden',
      rating: 4.8,
      excerpt: 'A powerful single that showcases Iron Maiden\'s epic storytelling. The guitar work is exceptional and Bruce Dickinson\'s vocals soar.',
      author: 'Heavy Metal Critic',
      date: getRecentDate(1),
      views: 19000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 38,
      title: 'Pearl Jam - Dark Matter',
      type: 'Single',
      artist: 'Pearl Jam',
      rating: 4.5,
      excerpt: 'A powerful single that addresses social issues. Eddie Vedder\'s passionate vocals drive the message home.',
      author: 'Grunge Writer',
      date: getRecentDate(2),
      views: 13000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 39,
      title: 'The Killers - Boy',
      type: 'Single',
      artist: 'The Killers',
      rating: 4.3,
      excerpt: 'An introspective single that showcases The Killers\' storytelling abilities. The song is thoughtful and well-crafted.',
      author: 'Alternative Writer',
      date: getRecentDate(3),
      views: 10000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    {
      id: 40,
      title: 'Deftones - Genesis',
      type: 'Single',
      artist: 'Deftones',
      rating: 4.6,
      excerpt: 'A haunting and atmospheric single that showcases Deftones\' unique sound. Chino Moreno\'s vocals are powerful and emotive.',
      author: 'Alternative Metal Critic',
      date: getRecentDate(4),
      views: 17000,
      image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80'
    },
    // EP Reviews
    {
      id: 41,
      title: 'Tool - Opiate²',
      type: 'EP',
      artist: 'Tool',
      rating: 4.9,
      excerpt: 'A reimagined version of their classic EP with updated production. The progressive metal band shows their evolution while honoring their roots.',
      author: 'Prog Metal Writer',
      date: getRecentDate(5),
      views: 25000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 42,
      title: 'Nirvana - Hormoaning',
      type: 'EP',
      artist: 'Nirvana',
      rating: 5.0,
      excerpt: 'A rare EP that includes B-sides and covers. A must-have for any Nirvana fan, showcasing the band\'s raw energy and creativity.',
      author: 'Grunge Historian',
      date: getRecentDate(6),
      views: 28000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 43,
      title: 'My Chemical Romance - The Black Parade: The B-Sides',
      type: 'EP',
      artist: 'My Chemical Romance',
      rating: 4.7,
      excerpt: 'A collection of B-sides from The Black Parade era. These tracks show the band\'s creative process and include some hidden gems.',
      author: 'Alternative Rock Critic',
      date: getRecentDate(7),
      views: 22000,
      image_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80'
    },
    {
      id: 44,
      title: 'Linkin Park - Hybrid Theory EP',
      type: 'EP',
      artist: 'Linkin Park',
      rating: 5.0,
      excerpt: 'The original EP that led to Hybrid Theory. A raw and powerful collection that shows the band\'s early sound and energy.',
      author: 'Nu Metal Reviewer',
      date: getRecentDate(8),
      views: 30000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 45,
      title: 'The Smashing Pumpkins - Lull',
      type: 'EP',
      artist: 'The Smashing Pumpkins',
      rating: 4.8,
      excerpt: 'An atmospheric EP that showcases The Smashing Pumpkins\' experimental side. The songs are haunting and beautifully crafted.',
      author: 'Alternative Writer',
      date: getRecentDate(9),
      views: 20000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
    },
    {
      id: 46,
      title: 'Nine Inch Nails - Broken',
      type: 'EP',
      artist: 'Nine Inch Nails',
      rating: 5.0,
      excerpt: 'A brutal and intense EP that showcases Trent Reznor\'s industrial vision. The songs are aggressive and uncompromising.',
      author: 'Industrial Rock Critic',
      date: getRecentDate(10),
      views: 26000,
      image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80'
    },
    {
      id: 47,
      title: 'The Cure - Half an Octopuss',
      type: 'EP',
      artist: 'The Cure',
      rating: 4.6,
      excerpt: 'An early EP that showcases The Cure\'s gothic sound. The songs are dark and atmospheric, setting the tone for their later work.',
      author: 'Gothic Rock Writer',
      date: getRecentDate(11),
      views: 18000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 48,
      title: 'System of a Down - Storaged Melodies',
      type: 'EP',
      artist: 'System of a Down',
      rating: 4.5,
      excerpt: 'A collection of rare tracks and demos. The EP showcases the band\'s unique sound and political message.',
      author: 'Metal Critic',
      date: getRecentDate(12),
      views: 24000,
      image_url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    },
    {
      id: 49,
      title: 'Slipknot - Mate. Feed. Kill. Repeat.',
      type: 'EP',
      artist: 'Slipknot',
      rating: 4.4,
      excerpt: 'The band\'s first release before their major label debut. A raw and aggressive EP that shows their early sound.',
      author: 'Nu Metal Writer',
      date: getRecentDate(13),
      views: 21000,
      image_url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'
    },
    {
      id: 50,
      title: 'The Strokes - Future Present Past',
      type: 'EP',
      artist: 'The Strokes',
      rating: 4.6,
      excerpt: 'A collection of new tracks that showcase The Strokes\' garage rock sound. The EP is tight and well-crafted.',
      author: 'Indie Rock Reviewer',
      date: getRecentDate(14),
      views: 15000,
      image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'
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
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/reviews');
        const reviewsData = response.data || [];
        
        // Transform API data to match expected format
        const transformedReviews = reviewsData.map(item => ({
          id: item.id,
          title: item.title,
          type: item.type,
          artist: item.artist,
          rating: parseFloat(item.rating) || 0,
          excerpt: item.excerpt || '',
          author: item.author || 'Unknown',
          date: item.date || item.created_at || new Date().toISOString().split('T')[0],
          views: item.views || 0,
          image_url: item.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
          featured: item.featured || false
        }));
        
        // Use API data if available, otherwise fallback to mock data
        const allReviews = transformedReviews.length > 0 ? transformedReviews : mockReviews;
        setReviews(allReviews);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        // Fallback to mock data if API fails
        setReviews(mockReviews);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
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

  const categories = ['All', 'Album', 'Concert', 'Single', 'EP'];
  const filteredReviews = selectedCategory === 'All' 
    ? reviews 
    : reviews.filter(item => item.type === selectedCategory);

  const featuredReviews = reviews.filter(item => item.featured);
  const regularReviews = filteredReviews.filter(item => !item.featured);

  // Pagination logic
  const totalPages = Math.ceil(regularReviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedReviews = regularReviews.slice(startIndex, endIndex);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className={styles.starRating}>
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className={styles.starFull} />
        ))}
        {hasHalfStar && <FaStar className={styles.starHalf} />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaStar key={`empty-${i}`} className={styles.starEmpty} />
        ))}
        <span className={styles.ratingNumber}>{rating.toFixed(1)}</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={styles.reviewsPage}>
        <div className={styles.loadingContainer}>
          <div className={styles.loader}></div>
          <p>Loading reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.reviewsPage}>
      {/* Hero Featured Section */}
      {featuredReviews.length > 0 && (
        <div className={styles.heroSection}>
          <Link to={`/reviews/${featuredReviews[0].id}`} className={styles.heroCard}>
            <div className={styles.heroImageWrapper}>
              <img 
                src={featuredReviews[0].image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'} 
                alt={featuredReviews[0].title} 
                className={styles.heroImage}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
                  e.target.onerror = null;
                }}
                loading="lazy"
              />
              <div className={styles.heroGradient}></div>
            </div>
            <div className={styles.heroContent}>
              <div className={styles.heroType}>{featuredReviews[0].type}</div>
              <h1 className={styles.heroTitle}>{featuredReviews[0].title}</h1>
              <div className={styles.heroArtist}>{featuredReviews[0].artist}</div>
              {renderStars(featuredReviews[0].rating)}
              {featuredReviews[0].excerpt && (
                <p className={styles.heroExcerpt}>{featuredReviews[0].excerpt}</p>
              )}
              <div className={styles.heroMeta}>
                <span>{featuredReviews[0].author}</span>
                <span>•</span>
                <span>{formatTimeAgo(featuredReviews[0].date)}</span>
                <span>•</span>
                <span>{featuredReviews[0].views} views</span>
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
              {category === 'Album' && <FaCompactDisc className={styles.categoryIcon} />}
              {category === 'Concert' && <FaCalendarAlt className={styles.categoryIcon} />}
              {category === 'Single' && <FaMusic className={styles.categoryIcon} />}
              {category === 'EP' && <FaHeadphones className={styles.categoryIcon} />}
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Grid Layout */}
      <div className={styles.mainContainer}>
        <div className={styles.reviewsGrid}>
          {paginatedReviews.map((review, index) => {
  return (
              <Link 
                key={review.id} 
                to={`/reviews/${review.id}`}
                className={styles.reviewCard}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={styles.cardImageWrapper}>
                  <img 
                    src={review.image_url || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80'} 
                    alt={review.title} 
                    className={styles.cardImage}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80';
                      e.target.onerror = null;
                    }}
                    loading="lazy"
                  />
                  <div className={styles.cardOverlay}></div>
                  <div className={styles.cardType}>{review.type}</div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{review.title}</h3>
                  <div className={styles.cardArtist}>{review.artist}</div>
                  {renderStars(review.rating)}
                  {review.excerpt && (
                    <p className={styles.cardExcerpt}>{review.excerpt}</p>
                  )}
                  <div className={styles.cardMeta}>
                    <span className={styles.cardAuthor}>{review.author}</span>
                    <span className={styles.cardSeparator}>•</span>
                    <span className={styles.cardTime}>{formatTimeAgo(review.date)}</span>
                    {review.views && (
                      <>
                        <span className={styles.cardSeparator}>•</span>
                        <span className={styles.cardViews}>{review.views} views</span>
                      </>
                    )}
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

export default Reviews;
