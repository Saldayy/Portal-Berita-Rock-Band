-- Sample News Data for Vortexa Rock Platform
-- Run this SQL to populate the news table with dummy English articles

USE vortexa;

-- Clear existing news (optional - comment out if you want to keep existing data)
-- DELETE FROM news;

-- Insert sample news articles in English
INSERT INTO news (title, content, image_url, author, category, views, featured, excerpt) VALUES
('Metallica Announces 2025 World Tour: First Stadium Shows in 5 Years', 
'The legendary metal band Metallica has announced their biggest world tour in five years, featuring stadium shows across North America, Europe, and Asia. The tour will kick off in May 2025 and includes stops in major cities worldwide. Fans can expect to hear classic hits from their extensive catalog, including songs from their latest album "72 Seasons". The band promises an electrifying live experience with their signature pyrotechnics and stage production.',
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

