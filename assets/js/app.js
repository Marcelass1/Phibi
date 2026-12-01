
        // === DATA ===
        const products = [
            // Twitch Streamers
            { id: 1, name: "Pokimane", price: 45.99, count: 85, tag: "Exclusive Collection", category: "streamer", popularity: 110, hot: true },
            { id: 2, name: "Valkyrae", price: 49.99, count: 75, tag: "Best Seller", category: "streamer", popularity: 95 },
            { id: 3, name: "Emiru", price: 69.99, count: 65, tag: "New Arrival", category: "streamer", popularity: 89 },
            { id: 4, name: "QTCinderella", price: 69.99, count: 60, tag: "Featured", category: "streamer", popularity: 88 },
            { id: 5, name: "LilyPichu", price: 59.99, count: 55, tag: "Fan Favorite", category: "streamer", popularity: 85 },
            { id: 6, name: "Gibi ASMR", price: 69.99, count: 70, tag: "Relaxing Pack", category: "streamer", popularity: 82 },
            { id: 7, name: "Ssniperwolf", price: 39.99, count: 90, tag: "Trending", category: "streamer", popularity: 94 },
            { id: 8, name: "Fuslie", price: 59.99, count: 50, tag: "Classic", category: "streamer", popularity: 80 },
            { id: 9, name: "Extra Emily", price: 59.99, count: 45, tag: "New Arrival", category: "streamer", popularity: 78 },
            { id: 10, name: "Maya Higa", price: 69.99, count: 50, tag: "Featured", category: "streamer", popularity: 79 },

            // Actresses
            { id: 11, name: "Sydney Sweeney", price: 59.99, count: 120, tag: "Premium Collection", category: "actress", popularity: 105, hot: true },
            { id: 12, name: "Zendaya", price: 69.99, count: 95, tag: "Iconic", category: "actress", popularity: 98 },
            { id: 13, name: "Jenna Ortega", price: 45.99, count: 85, tag: "Best Seller", category: "actress", popularity: 97 },
            { id: 14, name: "Margot Robbie", price: 59.99, count: 90, tag: "Classic Beauty", category: "actress", popularity: 96 },
            { id: 15, name: "Anya Taylor-Joy", price: 59.99, count: 75, tag: "Featured", category: "actress", popularity: 93 },
            { id: 16, name: "Millie Bobby Brown", price: 49.99, count: 80, tag: "Fan Favorite", category: "actress", popularity: 106 },
            { id: 17, name: "Madelyn Cline", price: 49.99, count: 70, tag: "Trending", category: "actress", popularity: 108 },
            { id: 18, name: "Florence Pugh", price: 64.99, count: 75, tag: "Featured", category: "actress", popularity: 90 },
            { id: 19, name: "Emma Stone", price: 45.99, count: 85, tag: "Oscar Winner", category: "actress", popularity: 92 },
            { id: 20, name: "Hailee Steinfeld", price: 59.99, count: 70, tag: "Popular", category: "actress", popularity: 89 },

            // Influencers
            { id: 21, name: "Kylie Jenner", price: 49.99, count: 150, tag: "Ultimate Collection", category: "influencer", popularity: 98, hot: true },
            { id: 22, name: "Addison Rae", price: 59.99, count: 95, tag: "Viral Star", category: "influencer", popularity: 95 },
            { id: 23, name: "Bella Poarch", price: 49.99, count: 85, tag: "Trending", category: "influencer", popularity: 93 },
            { id: 24, name: "HAWK-TUAH (Haliey Welch)", price: 69.99, count: 60, tag: "Viral Sensation", category: "influencer", popularity: 97, isNew: true },
            { id: 25, name: "Charli D'Amelio", price: 49.99, count: 100, tag: "TikTok Star", category: "influencer", popularity: 104 },
            { id: 26, name: "Caitlin Clark", price: 45.99, count: 50, tag: "Rising Star", category: "influencer", popularity: 91, isNew: true },
            { id: 27, name: "Paige Spiranac", price: 49.99, count: 75, tag: "Sports Icon", category: "influencer", popularity: 88 },
            { id: 28, name: "Rhea Ripley", price: 49.99, count: 80, tag: "WWE Superstar", category: "influencer", popularity: 92 },

            // Musicians
            { id: 29, name: "Dua Lipa", price: 45.99, count: 95, tag: "Pop Icon", category: "singer", popularity: 107 },
            { id: 30, name: "Billie Eilish", price: 45.99, count: 90, tag: "Alternative", category: "singer", popularity: 109 },
            { id: 31, name: "Taylor Swift", price: 59.99, count: 200, tag: "The Eras Collection", category: "singer", popularity: 100, hot: true },
            { id: 32, name: "Olivia Rodrigo", price: 45.99, count: 75, tag: "Chart Topper", category: "singer", popularity: 95 },
            { id: 33, name: "Ariana Grande", price: 45.99, count: 100, tag: "Pop Princess", category: "singer", popularity: 96 },
            { id: 34, name: "Sabrina Carpenter", price: 59.99, count: 70, tag: "Espresso", category: "singer", popularity: 98, isNew: true },
            { id: 35, name: "Selena Gomez", price: 45.99, count: 90, tag: "Fan Favorite", category: "singer", popularity: 95 },
            { id: 36, name: "Dafne Keen", price: 45.99, count: 65, tag: "Rising Star", category: "actress", popularity: 91 },
            { id: 37, name: "Sadie Sink", price: 49.99, count: 70, tag: "Stranger Things", category: "actress", popularity: 90 },
            { id: 38, name: "Brooke Monk", price: 45.99, count: 100, tag: "Trending", category: "influencer", popularity: 92 },
            // Removed duplicate Madelyn Cline
            { id: 40, name: "Emma Myers", price: 45.99, count: 70, tag: "Fixed Rate", category: "actress", popularity: 86 },
            { id: 41, name: "Cinnabrit", price: 49.99, count: 90, tag: "Exclusive", category: "streamer", popularity: 85 },
            { id: 42, name: "Margaret Qualley", price: 49.99, count: 65, tag: "New", category: "actress", popularity: 84 },
            { id: 43, name: "Alexandra Daddario", price: 45.99, count: 85, tag: "Classic", category: "actress", popularity: 83 },
            { id: 44, name: "Xochitl Gomez", price: 45.99, count: 60, tag: "Marvel Star", category: "actress", popularity: 82 },
            { id: 45, name: "Gracie Abrams", price: "Soon", count: 75, tag: "Rising Star", category: "singer", popularity: 93, isNew: true },
            { id: 46, name: "Sunday and Demitra", price: 69.99, count: 55, tag: "Viral Duo", category: "influencer", popularity: 89 },
            // { id: 47, name: "Demitra Kalogeras", price: 49.99, count: 55, tag: "Viral Duo", category: "influencer", popularity: 88 },
            { id: 48, name: "Chloë Grace Moretz", price: 45.99, count: 75, tag: "Fan Fave", category: "actress", popularity: 80 },
            { id: 49, name: "Mckenna Grace", price: 59.99, count: 60, tag: "Rising Star", category: "actress", popularity: 79 },
            { id: 50, name: "Kaitlyn Dever", price: 49.99, count: 65, tag: "New", category: "actress", popularity: 78 },
            { id: 51, name: "Isabela Merced", price: 45.99, count: 70, tag: "Trending", category: "actress", popularity: 77 },
            { id: 52, name: "Madison Beer", price: 69.99, count: 80, tag: "Chart Toppper", category: "singer", popularity: 76 },
            { id: 53, name: "Victoria Justice", price: 59.99, count: 70, tag: "Classic", category: "actress", popularity: 75 },
            { id: 54, name: "Anitta Sweet", price: 49.99, count: 65, tag: "Exclusive", category: "streamer", popularity: 74 },
            { id: 55, name: 'Gina Lynn "Chicken Fil A Girl"', price: 69.99, count: 60, tag: "Viral", category: "influencer", popularity: 73 },
            { id: 56, name: "Faith Ordway", price: 49.99, count: 75, tag: "Trending", category: "influencer", popularity: 103 },
            { id: 57, name: "Shiftymine", price: 59.99, count: 65, tag: "Exclusive", category: "streamer", popularity: 71 },
            { id: 58, name: "StormFall", price: 69.99, count: 60, tag: "New", category: "streamer", popularity: 70 },
            { id: 59, name: "Christina Hendricks", price: 49.99, count: 70, tag: "Classic", category: "actress", popularity: 69 },
            { id: 60, name: "Kira Kosarin", price: 45.99, count: 65, tag: "Singer/Actress", category: "actress", popularity: 68 },
            { id: 61, name: "Blackpink", price: 45.99, count: 200, tag: "K-Pop Queens", category: "singer", popularity: 99, hot: true },
            { id: 62, name: "Ella Purnell", price: 59.99, count: 70, tag: "Fallout Star", category: "actress", popularity: 67 },
            { id: 63, name: "Hadelinemope", price: 45.99, count: 60, tag: "Viral", category: "influencer", popularity: 66 },
            { id: 64, name: "Miranda Cosgrove", price: 49.99, count: 65, tag: "iCarly", category: "actress", popularity: 65 },
            { id: 65, name: "Rachel Zegler", price: 49.99, count: 70, tag: "Snow White", category: "actress", popularity: 93 },
            // Removed duplicate Addison Rae, Zendaya, PineappleBrat (already checked?), Rhea Ripley, QTCinderella
            { id: 68, name: "PineappleBrat", price: 49.99, count: 80, tag: "Fitness", category: "streamer", popularity: 85 },
            // Removed duplicate Rhea Ripley
            // Removed duplicate QTCinderella
            { id: 71, name: "Tate McRae", price: 49.99, count: 85, tag: "Pop Star", category: "singer", popularity: 92 },
            { id: 72, name: "Milly Alcock", price: 59.99, count: 70, tag: "Dragon Rider", category: "actress", popularity: 91, isNew: true },
            { id: 73, name: "Natalie Portman", price: 59.99, count: 80, tag: "Legend", category: "actress", popularity: 94 },
            { id: 74, name: "Emilia Clarke", price: 59.99, count: 75, tag: "Mother of Dragons", category: "actress", popularity: 93 },
            { id: 75, name: "Hayley Williams", price: 49.99, count: 65, tag: "Paramore", category: "singer", popularity: 88 },
            { id: 76, name: "Gabi Bee", price: 59.99, count: 60, tag: "Viral", category: "influencer", popularity: 85 },
            { id: 77, name: "Sadie Mckenna", price: 59.99, count: 55, tag: "Trending", category: "influencer", popularity: 84 },
            { id: 78, name: "Annag", price: 59.99, count: 50, tag: "New", category: "influencer", popularity: 82 },
            { id: 79, name: "Brec Bassinger", price: 45.99, count: 65, tag: "Stargirl", category: "actress", popularity: 81 },
            { id: 80, name: "Lexie Learmann", price: 49.99, count: 60, tag: "Fitness", category: "influencer", popularity: 80 },
            { id: 81, name: "Mikahlynn", price: 59.99, count: 55, tag: "TikTok", category: "influencer", popularity: 79 },
            { id: 82, name: "Elle Fanning", price: 69.99, count: 70, tag: "The Great", category: "actress", popularity: 89 },
            { id: 83, name: "Madelaine Petsch", price: 45.99, count: 75, tag: "Riverdale", category: "actress", popularity: 87 },
            { id: 84, name: "Sophie Turner", price: 59.99, count: 70, tag: "Sansa", category: "actress", popularity: 90 },
            { id: 85, name: "AriGameplays", price: 39.99, count: 80, tag: "Streamer", category: "streamer", popularity: 86 },
            { id: 86, name: "Brittany Venti", price: 45.99, count: 50, tag: "Viral", category: "streamer", popularity: 75 },
            { id: 87, name: "Alison Brie", price: 59.99, count: 65, tag: "Community", category: "actress", popularity: 81 },
            { id: 88, name: "Jane Douglas", price: 45.99, count: 55, tag: "Outside Xbox", category: "influencer", popularity: 78 },
            { id: 89, name: "Hyoon", price: 69.99, count: 60, tag: "Art Streamer", category: "streamer", popularity: 79 },
            { id: 90, name: "Sophia Diamond", price: 69.99, count: 70, tag: "TikTok", category: "influencer", popularity: 83 },
            { id: 91, name: "Yvonie", price: 35.99, count: 60, tag: "OTV & Friends", category: "streamer", popularity: 77 },
            { id: 92, name: "Jordyn Jones", price: 59.99, count: 65, tag: "Dancer", category: "influencer", popularity: 76 },
            { id: 93, name: "QuarterJade", price: 59.99, count: 60, tag: "Streamer", category: "streamer", popularity: 78 },
            { id: 94, name: "Breckie Hill", price: 49.99, count: 120, tag: "Featured", category: "influencer", popularity: 95, isNew: true },
            { id: 95, name: "Itskatchii", price: 49.99, count: 85, tag: "Viral Star", category: "influencer", popularity: 98, isNew: true },
        ];

        const customImages = {
            "Sunday and Demitra": "https://i.postimg.cc/65LGbfrj/Comfy-UI-00517-792a0a1fe76f7938.png",
            "Caitlin Clark": "https://i.postimg.cc/g0MVSHWr/637445564-snapinsta-to-541508550-18521901820020105-8097975070470488108-n.jpg",
            "Blackpink": "https://i.postimg.cc/kg3tfhRF/blackpink-ice-cream-lisa-uhdpaper-com-hd-3-2728.jpg",
            "LilyPichu": "https://i.postimg.cc/tJNMz5DT/i-can-be-ur-angle-lovely-photography-and-style-by-sytography-wowza-latex-was-a-new-experience-12f7e.jpg",
            "Kylie Jenner": "https://i.postimg.cc/s2VTDsgG/kylie-53dfa1da59eefee2c1.jpg",
            "Pokimane": "https://i.postimg.cc/63MztZbg/photo-2025-10-26-12-01-02.jpg",
            "Jenna Ortega": "https://i.postimg.cc/5t3SSvJg/photo-2024-12-13-00-28-17.jpg",
            "Millie Bobby Brown": "https://i.postimg.cc/MGWyHTBS/photo-2025-11-15-16-13-48.jpg",
            "Billie Eilish": "https://i.postimg.cc/vHfq644m/photo-2024-11-20-14-13-06.jpg",
            "Sydney Sweeney": "https://i.postimg.cc/rm50925X/671414648-sydney-429afa696e80e756ca8.jpg",
            "Florence Pugh": "https://i.postimg.cc/k4gzQq0M/4re02pajnjrf16082d1164663b267.jpg",
            "Olivia Rodrigo": "https://i.postimg.cc/CKW1xRC8/00039-2248606582b0d57223620429e2.png",
            "Charli D'Amelio": "https://i.postimg.cc/SRPcTFgQ/313192459-726813592339660-6016100102989116370-n.jpg",
            "Sabrina Carpenter": "https://i.postimg.cc/FzFwNcbg/sabrina-carpenter-5120xs2880-17425.jpg",
            "Taylor Swift": "https://i.postimg.cc/FHqMQ7ng/G2UIo-Jvb-MAALFPx7550a740848ac316.jpg",
            "Dua Lipa": "https://i.postimg.cc/j2xqmZ82/Ai-Latest-Update-(64).png",
            "Selena Gomez": "https://i.postimg.cc/Nj1V2BGh/Ai-Latest-Update-(36).png",
            "Ariana Grande": "https://i.postimg.cc/kGYVy07h/Ai-Latest-Update-(101).png",
            "Anya Taylor-Joy": "https://i.postimg.cc/hjjc0fhf/Ai-Latest-Update-(8).jpg",
            "Dafne Keen": "https://i.postimg.cc/3xnqF9Gr/Ai-Latest-Update-(15).png",
            "Sadie Sink": "https://i.postimg.cc/yYPJnS88/Sadie-Sink-R0500ssb4d60f49758158a.jpg",
            "Madelyn Cline": "https://i.postimg.cc/zXFrgCXP/10000880941276a918es1545894.jpg",
            "Emma Myers": "https://i.postimg.cc/hPWCqNgX/20250810-220000bhy2952ahgy1bd457b8f4.jpg",
            "Cinnabrit": "https://i.postimg.cc/L47cgypb/33c696615837d0436.png",
            "Margaret Qualley": "https://i.postimg.cc/SKMBrCfP/ll28f316aff1d6c525d.webp",
            "Alexandra Daddario": "https://i.postimg.cc/8CQKT3L5/Ai-Latest-Update-1-(57).png",
            "Xochitl Gomez": "https://i.postimg.cc/Jngpt4FF/xochitl2-377a486598238a7d3.jpg",
            "Chloë Grace Moretz": "https://i.postimg.cc/qvPBc83v/Instagram-3789080914459351678b7025cbd01374e9c.jpg",
            "Mckenna Grace": "https://i.postimg.cc/g0hV4qt4/10000265991c67728f99098814.jpg",
            "Kaitlyn Dever": "https://i.postimg.cc/8CqSgDHV/10542d1681bef1fbb.jpg",
            "Isabela Merced": "https://i.postimg.cc/bJWHRVqc/i-12-qs9a34d1023e24bae2.jpg",
            "Madison Beer": "https://i.postimg.cc/WbhczhHL/madison-39db00e9XXb4b77f7663.jpg",
            "Victoria Justice": "https://i.postimg.cc/gjpy5XLk/1000036380dba145fahbhd18f4175.jpg",
            "Anitta Sweet": "https://i.postimg.cc/wBSWDPXn/photo-2025-12-10-21-27-21-(2).jpg",
            'Gina Lynn "Chicken Fil A Girl"': "https://i.postimg.cc/JhJ3ChX6/IMG-7503afd418a2ab9a4380.jpg",
            "Faith Ordway": "https://i.postimg.cc/9FrPkhrJ/anonyviewer-com-Instagram-faithordway-3742063658336958216-145947331c3edd8e448b8b7df.jpg",
            "Shiftymine": "https://i.postimg.cc/zf0V5yQG/2C258088-1697-4D5E-8E13-53B1F3BAA27B5d3e9703c02625e5.jpg",
            "StormFall": "https://i.postimg.cc/nhdXfsgT/G8PK2NZWIAQ50z553fa5405e599bdb7.jpg",
            "Christina Hendricks": "https://i.postimg.cc/X7Y3S2bR/IMG-26689b1817b218313536.jpg",
            "Kira Kosarin": "https://i.postimg.cc/Z5NM13C7/kira-2026cc6c9ab9f2b8ac.jpg",
            "Ella Purnell": "https://i.postimg.cc/s2q9yHqM/12d0f7420e2dfb859.jpg",
            "Bella Poarch": "https://i.postimg.cc/ydwHmK5Z/bellapoarch-photo-DR-Pnc-FEm-L9-20251207-133745-59115634119ed9b27862bb2bd.jpg",
            "Miranda Cosgrove": "https://i.postimg.cc/YqMPJj1S/miranda4-960ee20a50766165c.jpg",
            "Valkyrae": "https://i.postimg.cc/t4RrcbXS/IMG-20251209-141946-727a94s6d6f579c4dce4.jpg",
            "Margot Robbie": "https://i.postimg.cc/yN2CBxxg/IMG-870198fd8f9471d05b18.jpg",
            "Rachel Zegler": "https://i.postimg.cc/bJqHZHsV/rachel-9017932230197d245f.jpg",
            "Addison Rae": "https://i.postimg.cc/Dzp1BW5K/addison6-1809e82debdss921ad49.jpg",
            "Zendaya": "https://i.postimg.cc/0jbWVR7b/10000203814baqsqs95feb18b170b9.jpg",
            "PineappleBrat": "https://i.postimg.cc/BZz44JYm/ssss.jpg",
            "Rhea Ripley": "https://i.postimg.cc/VNNzz5wk/474860089-17903962065071234-584409450834203881-n9d5124e7ea87941d.jpg",
            "QTCinderella": "https://i.postimg.cc/SNtrgvKD/QT-20ef89741d9495e64.jpg",
            "Tate McRae": "https://i.postimg.cc/YSxLsv3M/tate-12753c0ad62420689c.jpg",
            "Milly Alcock": "https://i.postimg.cc/NjsKrstr/Gzot-Gwoa-IAAx0MX93220qsd4f9bff1f39.jpg",
            "Natalie Portman": "https://i.postimg.cc/hPD8dpqH/Nat-12.jpg",
            "Emilia Clarke": "https://i.postimg.cc/mrTykfpP/013ecc0f5cca8fc8c24.jpg",
            "Hayley Williams": "https://i.postimg.cc/tTwrYvVk/589035592-18096054289855248-393605408536999032-ne5bc5e96c0d46cb0.jpg",
            "Brec Bassinger": "https://i.postimg.cc/L83j6W5L/trguyj4cf6c4d6f8524b2b.jpg",
            "Lexie Learmann": "https://i.postimg.cc/cCFVSh3M/uvvuaq6jyqfa1.jpg",
            "Mikahlynn": "https://i.postimg.cc/SKGd3sCf/Comfy-UI-temp-khpeb-00003-343e966e558813bb.png",
            "Elle Fanning": "https://i.postimg.cc/rF7mkwgH/Elle-Fanning-The-Beguiled-Premiere-in-Los-Angeles-04.jpg",
            "Madelaine Petsch": "https://i.postimg.cc/3NDsCYp5/made-18-e9d06d5bf77b13b0.jpg",
            "Sophie Turner": "https://i.postimg.cc/1X5gf7qh/70th-British-Academy-Awards-February-2017.jpg",
            "AriGameplays": "https://i.postimg.cc/pLR2xGgb/FE58i-Jd-XIAknmk-T.jpg",
            "Brittany Venti": "https://i.postimg.cc/ydgMHcjK/Gy-WLiw5W8AMCgm004b0c2b905d03348.jpg",
            "Alison Brie": "https://i.postimg.cc/Xq9p1Zyv/Nylon-Magazine-Dec-2017-1282f05e97796c4306.jpg",
            "Jane Douglas": "https://i.postimg.cc/02qfkDn3/Save-Clip-App-471456250-1294102354965488-1328202258896164287-n63fa1be4c63f8775.jpg",
            "Hyoon": "https://i.postimg.cc/yY9bn7ps/aikuros-photo-DPo-Na1-jt47-20251010-021228-561886984d61e27c2001675a2.jpg",
            "Sophia Diamond": "https://i.postimg.cc/MTKMTZ44/IMG-852975ec2cac16267e58.jpg",
            "Yvonie": "https://i.postimg.cc/Z5W0XD3K/00291-2905784737a821bf54bb0e188.png",
            "Jordyn Jones": "https://i.postimg.cc/Ssvv1RpK/10000092182153f7b7294ed6bd.jpg",
            "QuarterJade": "https://i.postimg.cc/g2j6m2CS/imagea7f81d3c0afc86ea.jpg",
            "Emiru": "https://i.postimg.cc/52ssc0nC/emiru-jpg-photo-DR-mv6dkk-h-20251207-165952-590705858b4ad08accb711da2.jpg",
            "Hailee Steinfeld": "https://i.postimg.cc/3x239s1r/1GQGw-FQ5-o.jpg",
            "Madelyn Cline": "https://i.postimg.cc/zXFrgCXP/10000880941276a918es1545894.jpg",
            "Emma Myers": "https://i.postimg.cc/hPWCqNgX/20250810-220000bhy2952ahgy1bd457b8f4.jpg", // Removed from list
            "Brooke Monk": "https://i.postimg.cc/XNsxhXqb/Ai-Latest-Update-(211).png",
            "HAWK-TUAH (Haliey Welch)": "https://i.postimg.cc/44hq047c/Haliey-Welch-2025-08-08-15-05-02-6692c31406cfc231e.jpg",
            "Faith Ordway": "https://i.postimg.cc/9FrPkhrJ/anonyviewer-com-Instagram-faithordway-3742063658336958216-145947331c3edd8e448b8b7df.jpg",
            "Bella Poarch": "https://i.postimg.cc/ydwHmK5Z/bellapoarch-photo-DR-Pnc-FEm-L9-20251207-133745-59115634119ed9b27862bb2bd.jpg",
            "Valkyrae": "https://i.postimg.cc/t4RrcbXS/IMG-20251209-141946-727a94s6d6f579c4dce4.jpg",
            "Margot Robbie": "https://i.postimg.cc/yN2CBxxg/IMG-870198fd8f9471d05b18.jpg",
            "Addison Rae": "https://i.postimg.cc/Dzp1BW5K/addison6-1809e82debdss921ad49.jpg",
            "Zendaya": "https://i.postimg.cc/0jbWVR7b/10000203814baqsqs95feb18b170b9.jpg",
            "Rhea Ripley": "https://i.postimg.cc/VNNzz5wk/474860089-17903962065071234-584409450834203881-n9d5124e7ea87941d.jpg",
            "QTCinderella": "https://i.postimg.cc/SNtrgvKD/QT-20ef89741d9495e64.jpg",
            "Emma Stone": "https://i.postimg.cc/Z5B1H3JZ/Emma-Stone-2025-Governors-Awards-in-Hollywood-9fd4faf81cbb748b0.jpg",
            "Ssniperwolf": "https://i.postimg.cc/R0NXnGwH/sssniperwolf-59872609-2262287140697854-1346004436202586948-n.jpg",
            "Paige Spiranac": "https://i.postimg.cc/T38RsHYq/272197803-236745528622234-6698913815373851869-n.jpg",
            "Gracie Abrams": "https://i.postimg.cc/gkyYfHX2/IMG-810852deacc7a595ed2e.jpg",
            "Gabi Bee": "https://i.postimg.cc/ZnHwNqKb/550983672-1000001594.jpg",
            "Sadie Mckenna": "https://i.postimg.cc/Jnm3QWFT/10003664100060bd184ab1fe81.jpg",
            "Gibi ASMR": "https://i.postimg.cc/xjXGygpn/118689586-1267112066965164-5369896124012460431-n69d7101592134c1a.jpg",
            "Fuslie": "https://i.postimg.cc/4d6grpw8/474988567-1134701384999652-5490408181003832674-nfcad0a899eb545da.jpg",
            "Maya Higa": "https://i.postimg.cc/P5wF3T6X/100005196791699dbd7f3f6646.jpg",
            "Extra Emily": "https://i.postimg.cc/v8xqHQsZ/image6733a3110697e1ef.jpg",
            "Hadelinemope": "https://i.postimg.cc/65yvN3Jg/MH-bwbikini01-61cd055903ca98fc4.jpg",
            "Annag": "https://i.postimg.cc/MKHqPf2X/10001007029a11b90e4d68e88c.jpg",
            "Breckie Hill": "https://i.postimg.cc/N0gT563X/IMG-394719b51ed51c382b08.jpg",
            "Itskatchii": "https://i.postimg.cc/fbk7Lv2M/28244bdc-c099-455d-a467-05ca2143dec9.jpg",
        };

        // === CUSTOM DROPDOWN LOGIC ===
        const countryTrigger = document.getElementById('country-trigger');
        const countryOptions = document.getElementById('country-options');
        const countryInput = document.getElementById('checkout-country');
        const countrySpan = countryTrigger.querySelector('span');

        countryTrigger.addEventListener('click', () => {
            countryOptions.classList.toggle('open');
            countryTrigger.classList.toggle('active');
        });

        document.querySelectorAll('.custom-option').forEach(option => {
            option.addEventListener('click', () => {
                const value = option.dataset.value;
                const html = option.innerHTML; // Includes image and text

                // Update hidden input
                countryInput.value = value;

                // Update trigger display
                countrySpan.innerHTML = html;

                // UI feedback
                document.querySelectorAll('.custom-option').forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');

                // Close dropdown
                countryOptions.classList.remove('open');
                countryTrigger.classList.remove('active');
            });
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!countryTrigger.contains(e.target) && !countryOptions.contains(e.target)) {
                countryOptions.classList.remove('open');
                countryTrigger.classList.remove('active');
            }
        });

        // === STATE ===
        let cart = [];
        let currentCategory = 'trending';
        let searchQuery = '';
        let currentUser = null; // Hoisted for auth
        let cartUnsubscribe = null; // Hoisted for auth

        // === VALENTINE'S DAY LOGIC ===
        function getValentineStatus() {
            const now = new Date();
            // Start: Now (Feb 11, 2026 for this context)
            // End: Monday Feb 16, 2026 End of Day
            const start = new Date('2026-02-11T00:00:00');
            const end = new Date('2026-02-16T23:59:59');

            return now >= start && now <= end;
        }

        const isValentineSale = getValentineStatus();

        function getSalePrice(originalPrice) {
            if (typeof originalPrice !== 'number') return originalPrice;

            // Permanent Discount: All packs strictly ABOVE $49.99 are now $49.99
            if (originalPrice > 49.99) {
                if (originalPrice >= 59.99) return 49.99;
            }

            // Fallback: If it's a Valentine's sale and under $49.99, it used to have discounts. 
            // We'll keep the Valentine flag check for anything else if needed, but the > $49.99 is permanent.
            if (!isValentineSale) return originalPrice;

            return originalPrice;
        }

        // Apply Theme and Content if Sale is Active
        if (isValentineSale) {
            document.body.classList.add('valentine-mode');
        }

        document.addEventListener('DOMContentLoaded', () => {
            const subtitle = document.getElementById('hero-subtitle');
            if (subtitle) subtitle.innerHTML = "Premium curated image packs. <strong>All collections are now capped at $49.99 maximum!</strong> No exceptions.";

            // Start Dynamic Features
            // Keep the hero headline stable to avoid repeated layout shifts.

        });

        // === TYPING EFFECT ===
        function initTypingEffect() {
            const textElement = document.querySelector('.typing-text');
            if (!textElement) return;

            const phrases = [
                "All Premium Packs Capped at $49.99 💸",
                "Massive Price Drop ⬇️",
                "Instant Digital Deliveries ⚡",
                "Exclusive Collections Unlocked 🔓"
            ];

            let phraseIndex = 0;
            let charIndex = phrases[0].length;
            let isDeleting = false;
            let timeoutId = null;

            function type() {
                const currentPhrase = phrases[phraseIndex];

                if (isDeleting) {
                    textElement.textContent = currentPhrase.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    textElement.textContent = currentPhrase.substring(0, charIndex + 1);
                    charIndex++;
                }

                let typeSpeed = 100;
                if (isDeleting) typeSpeed = 50;

                if (!isDeleting && charIndex === currentPhrase.length) {
                    isDeleting = true;
                    typeSpeed = 2000; // Pause at end
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    typeSpeed = 500; // Pause before next
                }

                timeoutId = setTimeout(type, typeSpeed);
            }
            // Start loop
            setTimeout(() => { isDeleting = true; type(); }, 2000);
        }

        // === ELEMENTS ===
        const grid = document.getElementById('product-grid');
        // searchInput removed as we use IDs directly in setupLiveSearch
        const cartBadge = document.getElementById('cart-badge');
        const cartDrawer = document.getElementById('cart-drawer');
        const cartItemsEl = document.getElementById('cart-items');
        const cartTotalEl = document.getElementById('cart-total');
        const modalOverlay = document.getElementById('modal-overlay');
        const toast = document.getElementById('toast');

        // === FUNCTIONS ===
        const productImagePlaceholder = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="#21172f"/><text x="200" y="190" text-anchor="middle" fill="#d8b4fe" font-family="sans-serif" font-size="30">FameDrop</text><text x="200" y="225" text-anchor="middle" fill="#d0c3df" font-family="sans-serif" font-size="16">Preview unavailable</text></svg>');
        document.addEventListener('error', event => {
            const img = event.target;
            if (img instanceof HTMLImageElement && img.matches('.card-image, .modal-image, .cart-item-image, .search-result-img') && img.getAttribute('src') !== productImagePlaceholder) {
                img.src = productImagePlaceholder;
            }
        }, true);

        function getImageUrl(product) {
            const baseName = product.name.replace(/ Vol\. \d+$/, '');
            return customImages[baseName] || customImages[product.name] ||
                productImagePlaceholder;
        }

        function renderProducts(items) {
            const fragment = document.createDocumentFragment();
            items.forEach((product, i) => {
                const card = document.createElement('div');
                card.className = 'card fade-up';
                card.style.transitionDelay = `${Math.min(i, 8) * 50}ms`;

                let badgeHtml = '';
                // Sale Badge takes priority
                if (isValentineSale && typeof product.price === 'number') {
                    badgeHtml = '<div class="badge badge-sale">💘 SALE</div>';
                } else if (product.hot) {
                    badgeHtml = '<div class="badge badge-hot">🔥 HOT</div>';
                } else if (product.isNew) {
                    badgeHtml = '<div class="badge badge-new">✨ NEW</div>';
                }

                const stars = '★'.repeat(Math.min(5, Math.floor(product.popularity / 20))) + '☆'.repeat(5 - Math.min(5, Math.floor(product.popularity / 20)));

                // Price Logic
                let priceHtml = '';
                if (typeof product.price === 'number') {
                    const salePrice = getSalePrice(product.price);
                    // If the item is on sale (salePrice is less than original price)
                    if (salePrice < product.price) {
                        priceHtml = `
                            <span class="old-price">$${product.price.toFixed(2)}</span>
                            <span class="sale-price">$${salePrice.toFixed(2)}</span>
                        `;
                    } else if (isValentineSale) { // Keep Valentine logic for others if needed
                        priceHtml = `
                            <span class="old-price">$${product.price.toFixed(2)}</span>
                            <span class="sale-price">$${salePrice.toFixed(2)}</span>
                        `;
                    } else {
                        priceHtml = `<span class="price-text">$${product.price.toFixed(2)}</span>`;
                    }
                } else {
                    priceHtml = `<span class="price-text">${product.price}</span>`;
                }

                card.innerHTML = `
                    <div class="card-image-wrapper">
                        <img src="${getImageUrl(product)}" alt="${product.name}" class="card-image" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async">
                        ${badgeHtml}
                        <!-- Removed Photo Count Badge -->
                        <div class="card-overlay">
                            <button class="preview-btn" onclick="event.stopPropagation(); openModal(${product.id})">Quick View</button>
                        </div>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">${product.name}</h3>
                        <div class="card-meta">
                            <span class="stars">${stars}</span>
                            <span>${product.tag}</span>
                        </div>
                        <div class="card-footer">
                            <div class="card-price">${priceHtml}</div>
                            <button class="add-btn" ${typeof product.price === 'number' ? `onclick="event.stopPropagation(); addToCart(${product.id})"` : 'disabled style="opacity:0.6; cursor:not-allowed;"'}>${typeof product.price === 'number' ? 'Add to Cart' : 'Coming Soon'}</button>
                        </div>
                    </div>
                `;
                card.onclick = () => openModal(product.id);
                fragment.appendChild(card);
            });
            grid.replaceChildren(fragment);
            const cards = Array.from(grid.children);
            requestAnimationFrame(() => requestAnimationFrame(() => {
                for (const card of cards) card.classList.add('visible');
            }));
        }

        function filterProducts() {
            let items = [...products];

            if (searchQuery) {
                items = items.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
            } else if (currentCategory === 'trending') {
                items = items.sort((a, b) => b.popularity - a.popularity).slice(0, 20);
            } else if (currentCategory === 'best-seller') {
                items = items.sort((a, b) => b.popularity - a.popularity).slice(0, 8);
            } else if (currentCategory === 'all') {
                // Show all items, sorted by popularity
                items = items.sort((a, b) => b.popularity - a.popularity);
            } else {
                items = items.filter(p => p.category === currentCategory);
            }

            renderProducts(items);
        }

        function addToCart(id) {
            const product = products.find(p => p.id === id);
            if (!product) return;

            // Calculate final price (Sale or Regular)
            const finalPrice = getSalePrice(product.price);

            // Store the specific price at time of add (so it persists even if sale ends while in cart, conceptually)
            if (typeof finalPrice !== 'number' || !Number.isFinite(finalPrice) || finalPrice < 0) {
                showToast('This product is currently unavailable.');
                return;
            }
            let cartId = Date.now();
            while (cart.some(item => item.cartId === cartId)) cartId++;
            cart.push({ ...product, price: finalPrice, originalPrice: product.price, cartId });
            updateCart();

            // Track Add to Cart
            if (typeof gtag === 'function') {
                gtag('event', 'add_to_cart', {
                    currency: 'USD',
                    value: getSalePrice(product.price),
                    celebrity_name: product.name, // Visible in Real-time
                    items: [{ item_id: product.id, item_name: product.name }]
                });
            }

            // Upsell toast: nudge buyer to grab a second pack
            showToast(`✅ ${product.name} added to cart!`);
            closeModal();
        }

        function removeFromCart(cartId) {
            cart = cart.filter(item => item.cartId !== cartId);
            updateCart();
        }

        // Helper to prevent XSS (Cross Site Scripting)
        function escapeHtml(text) {
            if (!text) return text;
            return text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }

        function updateCart(shouldSave = true) {
            cartBadge.textContent = cart.length;
            cartBadge.classList.remove('pulse');
            void cartBadge.offsetWidth;
            cartBadge.classList.add('pulse');

            const total = cart.reduce((sum, item) => sum + (typeof item.price === 'number' ? item.price : 0), 0);
            cartTotalEl.textContent = `$${total.toFixed(2)}`;

            if (cart.length === 0) {
                cartItemsEl.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
            } else {
                cartItemsEl.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${getImageUrl(item)}" alt="${escapeHtml(item.name)}" class="cart-item-image" loading="lazy" decoding="async">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${escapeHtml(item.name)}</div>
                            <div class="cart-item-price">${typeof item.price === 'number' ? '$' + item.price.toFixed(2) : escapeHtml(String(item.price))}</div>
                        </div>
                        <button class="cart-item-remove" aria-label="Remove item from cart" onclick="removeFromCart(${item.cartId})">✕</button>
                    </div>
                `).join('');
            }

            // Sync with Cloud OR Local Storage
            if (shouldSave && typeof saveCartToFirestore === 'function') {
                saveCartToFirestore();
            }
        }

        function toggleCartDrawer() {
            cartDrawer.classList.toggle('active');
        }

        let productModalPreviousFocus = null;
        document.addEventListener('keydown', (event) => {
            const overlay = document.getElementById('modal-overlay');
            if (!overlay || !overlay.classList.contains('active')) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                closeModal();
            } else if (event.key === 'Tab') {
                const items = Array.from(overlay.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter(el => el.getClientRects().length > 0);
                if (!items.length) return;
                const first = items[0], last = items[items.length - 1];
                if (!items.includes(document.activeElement) || (event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
                    event.preventDefault();
                    (event.shiftKey ? last : first).focus();
                }
            }
        });

        function openModal(id) {
            const product = products.find(p => p.id === id);
            if (!product) return;

            document.getElementById('modal-image').src = getImageUrl(product);
            document.getElementById('modal-title').textContent = product.name;

            // Price Display in Modal
            let priceHtml = '';
            if (typeof product.price === 'number') {
                const salePrice = getSalePrice(product.price);
                if (salePrice < product.price) {
                    priceHtml = `<span class="old-price" style="font-size: 0.9em;">$${product.price.toFixed(2)}</span> <span class="sale-price" style="font-size: 1.1em;">$${salePrice.toFixed(2)}</span>`;
                } else if (isValentineSale) {
                    priceHtml = `<span class="old-price" style="font-size: 0.9em;">$${product.price.toFixed(2)}</span> <span class="sale-price" style="font-size: 1.1em;">$${salePrice.toFixed(2)}</span>`;
                } else {
                    priceHtml = `$${product.price.toFixed(2)}`;
                }
            } else {
                priceHtml = product.price; // "Coming Soon" etc.
            }

            document.getElementById('modal-desc').innerHTML = `${product.tag} • ${priceHtml} `;

            // Track Quick View (Select Item)
            if (typeof gtag === 'function') {
                gtag('event', 'select_item', {
                    item_list_id: currentCategory,
                    celebrity_name: product.name, // Visible in Real-time
                    items: [{
                        item_id: product.id,
                        item_name: product.name,
                        price: getSalePrice(product.price)
                    }]
                });
            }

            // === DYNAMIC TESTIMONIALS ===
            const reviews = [
                { text: `"Got the {name} sample instantly on Telegram. Legit service."`, user: "James T. - Verified Buyer" },
                { text: `"Download link for the {name} pack worked perfectly. Quality is 10/10."`, user: "Sarah K. - Verified Buyer" },
                { text: `"Fastest delivery I've ever seen. Highly recommend checking out {name}."`, user: "Alex M. - Verified Buyer" },
                { text: `"Was skeptical but the preview proved it's real. The {name} collection is huge."`, user: "Mike R. - Verified Buyer" },
                { text: `"I've been looking for a good {name} archive for ages. This is the one."`, user: "David L. - Verified Buyer" },
                { text: `"Support answered in 2 minutes. Very professional. Love the {name} content."`, user: "Chris P. - Verified Buyer" },
                { text: `"Simple process. Telegram bot sent the links immediately. 5 stars for {name}."`, user: "Ryan B. - Verified Buyer" },
                { text: `"Best quality {name} images I've found. Worth every penny."`, user: "Kevin H. - Verified Buyer" },
                { text: `"Legit. Received exactly what was advertised. The {name} folder is organized well."`, user: "Tom W. - Verified Buyer" },
                { text: `"No scams here. Verified via support first. {name} pack is fire."`, user: "Andrew S. - Verified Buyer" },
                { text: `"Instant access. Zero issues. {name} looks amazing in 4K."`, user: "Justin M. - Verified Buyer" },
                { text: `"Finally a real site. {name} collection is actually complete."`, user: "Brandon C. - Verified Buyer" }
            ];

            // Pick a review based on Product ID + variation to ensure different cards get different reviews
            // (p.id * 7) makes the selection jump around more so adjacent cards don't have sequential reviews
            const reviewIndex = (id * 7) % reviews.length;
            const reviewTemplate = reviews[reviewIndex];

            // Inject the actual celebrity name to make it unique
            const reviewText = reviewTemplate.text.replace("{name}", product.name);
            const reviewerName = reviewTemplate.user;

            // Or use Random: const review = reviews[Math.floor(Math.random() * reviews.length)];

            document.getElementById('modal-review-text').textContent = reviewText;
            document.getElementById('modal-reviewer').textContent = reviewerName;
            document.getElementById('modal-review').style.display = 'block';

            // SCARCITY LOGIC
            const viewerEl = document.getElementById('live-viewers');
            const stockEl = document.getElementById('stock-left');
            const scarcityContainer = document.getElementById('modal-scarcity');
            if (viewerEl && stockEl && scarcityContainer) {
                viewerEl.textContent = Math.floor(Math.random() * (48 - 12 + 1)) + 12;
                stockEl.textContent = Math.floor(Math.random() * (5 - 2 + 1)) + 2;
                scarcityContainer.style.display = 'block';
            }

            const addBtn = document.getElementById('modal-add-btn');
            if (typeof product.price === 'number') {
                addBtn.textContent = 'Add to Cart';
                addBtn.disabled = false;
                addBtn.style.opacity = '1';
                addBtn.style.cursor = 'pointer';
                addBtn.onclick = () => addToCart(id);
            } else {
                addBtn.textContent = 'Coming Soon';
                addBtn.disabled = true;
                addBtn.style.opacity = '0.6';
                addBtn.style.cursor = 'not-allowed';
                addBtn.onclick = null;
            }
            const overlay = document.getElementById('modal-overlay');
            if (overlay) {
                if (!overlay.classList.contains('active')) productModalPreviousFocus = document.activeElement;
                overlay.classList.add('active');
                overlay.querySelector('.modal-close')?.focus();
            }

            // Update URL
            const newUrl = `${window.location.pathname}?product=${id}`;
            history.pushState({ path: newUrl }, '', newUrl);
        }

        function copyLink() {
            const url = window.location.href;
            if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
                showToast('Copy unavailable. Copy the address from your browser instead.');
                return;
            }
            Promise.resolve().then(() => navigator.clipboard.writeText(url)).then(() => {
                showToast('🔗 Link copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy: ', err);
                showToast('❌ Failed to copy link');
            });
        }

        function closeModal() {
            const overlay = document.getElementById('modal-overlay');
            if (overlay && overlay.classList.contains('active')) {
                overlay.classList.remove('active');
                if (productModalPreviousFocus?.isConnected) productModalPreviousFocus.focus();
                productModalPreviousFocus = null;
            }

            // Revert URL (remove query params)
            const cleanUrl = window.location.pathname;
            history.pushState({ path: cleanUrl }, '', cleanUrl);
        }

        function showToast(message) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // === EVENT LISTENERS ===
        // === EVENT LISTENERS ===
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.dataset.category;

                // Reset search inputs
                // Reset search inputs
                document.getElementById('hero-search-input').value = '';
                searchQuery = '';

                document.getElementById('hero-search-input').value = '';
                searchQuery = '';

                // Track Tab Change
                if (typeof gtag === 'function') {
                    gtag('event', 'view_item_list', {
                        item_list_id: currentCategory,
                        item_list_name: btn.textContent.trim()
                    });
                }

                filterProducts();
            });
        });

        // Old search listener removed in favor of setupLiveSearch

        document.getElementById('cart-btn').addEventListener('click', toggleCartDrawer);

        document.getElementById('modal-overlay').addEventListener('click', (e) => {
            if (e.target === document.getElementById('modal-overlay')) closeModal();
        });

        // === CHECKOUT FUNCTIONS ===
        const checkoutOverlay = document.getElementById('checkout-overlay');
        const checkoutForm = document.getElementById('checkout-form');

        function openCheckout() {
            if (cart.length === 0) {
                showToast('❌ Your cart is empty!');
                return;
            }

            // Update summary
            const total = cart.reduce((sum, item) => sum + (typeof item.price === 'number' ? item.price : 0), 0);
            const summaryEl = document.getElementById('checkout-summary');
            summaryEl.innerHTML = `
                ${cart.map(item => `
                    <div class="checkout-summary-row">
                        <span>${item.name}</span>
                        <span>${typeof item.price === 'number' ? '$' + item.price.toFixed(2) : item.price}</span>
                    </div>
                `).join('')}
                <div class="checkout-summary-row" style="border-top:1px solid rgba(255,255,255,0.1);margin-top:6px;padding-top:8px;">
                    <span>Total (${cart.length} item${cart.length > 1 ? 's' : ''})</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
            `;

            cartDrawer.classList.remove('active');
            checkoutOverlay.classList.add('active');

            // Track Begin Checkout
            if (typeof gtag === 'function') {
                gtag('event', 'begin_checkout', {
                    currency: 'USD',
                    value: total,
                    items: cart.map(item => ({
                        item_id: item.id,
                        item_name: item.name,
                        price: item.price
                    }))
                });
            }
        }

        function closeCheckout() {
            checkoutOverlay.classList.remove('active');
        }

        async function sendOrder(data) {
            try {
                const response = await fetch('/send-order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                if (!response.ok) {
                    const errText = await response.text();
                    console.error('Order failed:', response.status, errText);
                    return { success: false, error: `Server Error(${response.status}): ${errText} ` };
                }

                return { success: true };
            } catch (error) {
                console.error('Network error:', error);
                return { success: false, error: 'Network Error: ' + error.message };
            }
        }

        checkoutForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('checkout-submit-btn');
            if (submitBtn.disabled) return;
            if (!cart.length || cart.some(item => typeof item.price !== 'number' || !Number.isFinite(item.price) || item.price < 0)) {
                showToast('Please review your cart before placing an order.');
                return;
            }

            // 1. RATE LIMIT CHECK (Prevent flooding)
            let lastOrder = null;
            try { lastOrder = localStorage.getItem('lastOrderTime'); } catch (error) { console.warn('Order timestamp unavailable', error); }
            if (lastOrder && Date.now() - parseInt(lastOrder) < 60000) {
                showToast('❌ Please wait 1 minute before sending another order.');
                return;
            }

            // 2. HONEYPOT CHECK (Catch Bots)
            const honey = document.getElementById('checkout-honey').value;
            if (honey) {
                console.warn('Bot detected by honeypot.');
                return; // Silent fail
            }

            const email = document.getElementById('checkout-email').value;
            const telegram = document.getElementById('checkout-telegram').value;

            // 3. INPUT VALIDATION (Basic Security)
            // Prevent HTML injection (XSS) by stripping dangerous chars
            const cleanEmail = email.replace(/[<>]/g, "");
            const cleanTelegram = telegram.replace(/[<>]/g, "");

            if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
                showToast('❌ Invalid email address.');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';

            const country = document.getElementById('checkout-country').value;
            const total = cart.reduce((sum, item) => sum + (typeof item.price === 'number' ? item.price : 0), 0);

            const productsList = cart.map(item => `• ${item.name} - ${typeof item.price === 'number' ? '$' + item.price.toFixed(2) : item.price} `).join('\n');

            const orderData = {
                email: cleanEmail,
                country: country,
                total: total.toFixed(2),
                products: productsList,
                telegram: cleanTelegram,
                honey: '' // Send empty to server
            };

            // Set Rate Limit Timestamp
            try { localStorage.setItem('lastOrderTime', Date.now().toString()); } catch (error) { console.warn('Order timestamp unavailable', error); }

            const result = await sendOrder(orderData);

            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Complete Order';

            if (result.success) {
                closeCheckout();

                // Track Purchase
                if (typeof gtag === 'function') {
                    gtag('event', 'purchase', {
                        transaction_id: 'T_' + Date.now(),
                        value: orderData.total,
                        currency: 'USD',
                        shipping: 0,
                        items: cart.map(item => ({
                            item_id: item.id,
                            item_name: item.name,
                            price: item.price
                        }))
                    });
                }

                cart = [];
                updateCart();
                checkoutForm.reset();
                showSuccessModal();
            } else {
                showToast(`❌ ${result.error || 'Error placing order'} `);
                // Also alert for visibility if toast is too short
                alert('Unable to confirm your order. Please contact support before retrying.');
            }
        });

        checkoutOverlay.addEventListener('click', (e) => {
            if (e.target === checkoutOverlay) closeCheckout();
        });

        // === SUCCESS MODAL LOGIC ===
        const successOverlay = document.getElementById('success-overlay');

        function showSuccessModal() {
            successOverlay.classList.add('active');
        }

        function closeSuccessModal() {
            successOverlay.classList.remove('active');
        }

        // === INIT ===
        try {
            // === INIT ===
            if (typeof products === 'undefined') throw new Error("Products data missing");
            if (typeof renderProducts === 'undefined') throw new Error("renderProducts function missing");
            if (typeof filterProducts === 'undefined') throw new Error("filterProducts function missing");

            filterProducts(); // Render initial view (Trending)
            updateCart(); // Initialize cart state
        } catch (err) {
            alert("Script Error: " + err.message);
            console.error(err);
        }

        // === LIVE SEARCH IMPLEMENTATION ===
        function setupLiveSearch(inputId, resultsId) {
            const input = document.getElementById(inputId);
            const results = document.getElementById(resultsId);

            if (!input || !results) return;

            let searchTimer;
            input.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase().trim();
                clearTimeout(searchTimer);

                // 1. Filter the main grid
                const filteredGrid = products.filter(p => p.name.toLowerCase().includes(query));
                searchTimer = setTimeout(() => renderProducts(filteredGrid), 100);

                // 2. Handle Dropdown Autocomplete
                if (query.length === 0) {
                    results.replaceChildren();
                    results.classList.remove('active');
                    return;
                }

                const matches = filteredGrid.slice(0, 5); // Top 5

                if (matches.length > 0) {
                    results.innerHTML = matches.map(product => `
                <div class="search-result-item" onclick="openModal(${product.id})">
                    <img src="${getImageUrl(product)}" class="search-result-img" alt="${product.name}" loading="lazy" decoding="async">
                        <div class="search-result-info">
                            <span class="search-result-name">${product.name}</span>
                            <span class="search-result-price">${typeof product.price === 'number' ? '$' + product.price.toFixed(2) : product.price}</span>
                        </div>
                    </div>
            `).join('');
                    results.classList.add('active');
                } else {
                    results.replaceChildren();
                    results.classList.remove('active');
                }
            });

            // Hide dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!input.contains(e.target) && !results.contains(e.target)) {
                    results.classList.remove('active');
                }
            });

            // Show dropdown again if focused and has value
            input.addEventListener('focus', () => {
                if (input.value.trim().length > 0 && results.childElementCount > 0) {
                    results.classList.add('active');
                }
            });
        }

        // Initialize search for both Header and Hero inputs
        setupLiveSearch('header-search-input', 'header-search-results');
        setupLiveSearch('hero-search-input', 'hero-search-results');

        // === FIREBASE AUTH & CART LOGIC ===
        // currentUser and cartUnsubscribe are declared at the top

        // Login with Google
        // Login with Google
        window.loginWithGoogle = function () {
            if (typeof window.firebase === 'undefined' || typeof window.auth === 'undefined') {
                alert("Firebase not loaded. Please disable ad-blockers and refresh.");
                return;
            }
            const provider = new firebase.auth.GoogleAuthProvider();
            window.auth.signInWithPopup(provider)
                .then((result) => {
                    showToast(`👋 Welcome, ${result.user.displayName} !`);
                }).catch((error) => {
                    console.error("Login failed:", error);
                    showToast(`❌ Login failed: ${error.message}`);
                });
        }

        // Logout
        window.logout = function () {
            if (!window.auth) return;
            window.auth.signOut().then(() => {
                showToast("✅ Logged out successfully");
            }).catch(error => {
                console.error('Logout failed', error);
                showToast('Could not sign out. Please try again.');
            });
        }

        // Monitor Auth State
        // Wait for auth to be defined if script loads weirdly
        const checkAuthInterval = setInterval(() => {
            if (window.auth) {
                clearInterval(checkAuthInterval);
                window.auth.onAuthStateChanged((user) => {
                    const previousUid = currentUser?.uid;
                    if (cartUnsubscribe) { cartUnsubscribe(); cartUnsubscribe = null; }
                    if (previousUid !== user?.uid) {
                        clearTimeout(saveTimeout);
                        if (previousUid) { cart = []; updateCart(false); }
                    }
                    currentUser = user;
                    const loginBtn = document.getElementById('login-btn');
                    const profileDiv = document.getElementById('user-profile');

                    if (user) {
                        // User is signed in.
                        loginBtn.style.display = 'none';
                        profileDiv.style.display = 'block';
                        document.getElementById('user-avatar').src = user.photoURL;
                        document.getElementById('user-name').textContent = user.displayName;

                        // Sync Cart
                        loadCartFromFirestore();
                    } else {
                        // User is signed out.
                        loginBtn.style.display = 'block';
                        profileDiv.style.display = 'none';
                        if (previousUid) {
                            try {
                                const guest = JSON.parse(localStorage.getItem('guestCart') || '[]');
                                cart = Array.isArray(guest) ? guest : [];
                            } catch (error) { console.warn('Guest cart unavailable', error); }
                            updateCart(false);
                        }
                    }
                });
            }
        }, 100);

        // Save Cart Logic (Cloud OR Local)
        let saveTimeout;
        function saveCartToFirestore() {
            if (!currentUser) {
                // Not logged in? Save to Local Storage!
                try { localStorage.setItem('guestCart', JSON.stringify(cart)); }
                catch (error) { console.error('Guest cart save failed', error); showToast('Cart could not be saved on this device.'); }
                return;
            }

            if (!window.db) return;

            clearTimeout(saveTimeout);
            const userId = currentUser.uid;
            const cartSnapshot = cart.slice();
            saveTimeout = setTimeout(() => {
                if (currentUser?.uid !== userId) return;
                window.db.collection('users').doc(userId).set({
                    cart: cartSnapshot,
                    lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true }).catch(error => {
                    console.error('Cart save failed', error);
                    showToast('Cart could not be synced. Please check your connection.');
                });
            }, 1000); // Debounce
        }

        // Load Cart from Firestore (with Merge)
        function loadCartFromFirestore() {
            if (!currentUser || !window.db) return;
            const uid = currentUser.uid;
            const ref = window.db.collection('users').doc(uid);
            let migrating = false;
            cartUnsubscribe = ref.onSnapshot(async doc => {
                if (currentUser?.uid !== uid || migrating) return;
                let raw = null;
                try { raw = localStorage.getItem('guestCart'); }
                catch (error) { console.warn('Guest cart storage unavailable', error); }
                let guest = [];
                try {
                    const parsed = JSON.parse(raw || '[]');
                    if (Array.isArray(parsed)) guest = parsed;
                } catch (error) { console.error('Invalid guest cart', error); }
                if (guest.length) {
                    migrating = true;
                    try {
                        const merged = await window.db.runTransaction(async transaction => {
                            const snapshot = await transaction.get(ref);
                            const stored = snapshot.exists ? snapshot.data().cart : [];
                            const combined = Array.isArray(stored) ? stored.slice() : [];
                            for (const item of guest) {
                                if (item && !combined.some(existing => existing && existing.cartId === item.cartId && existing.id === item.id)) combined.push(item);
                            }
                            transaction.set(ref, { cart: combined, lastUpdated: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
                            return combined;
                        });
                        if (currentUser?.uid === uid) {
                            if (localStorage.getItem('guestCart') === raw) localStorage.removeItem('guestCart');
                            cart = merged;
                            updateCart(false);
                        }
                    } catch (error) {
                        console.error('Guest cart migration failed', error);
                        if (currentUser?.uid === uid) showToast('Cart transfer failed. Your guest cart is retained. Reconnect and reload to retry.');
                    } finally { migrating = false; }
                    return;
                }
                const stored = doc.exists ? doc.data().cart : [];
                const cloudCart = Array.isArray(stored) ? stored : [];
                if (JSON.stringify(cart) !== JSON.stringify(cloudCart)) {
                    cart = cloudCart;
                    updateCart(false);
                }
            }, error => console.error('Cart synchronization failed', error));
        }

        // Initialize: Load Guest Cart if not logged in
        window.addEventListener('load', () => {
            let guestCartStr = null;
            try { guestCartStr = localStorage.getItem('guestCart'); }
            catch (error) { console.warn('Guest cart storage unavailable', error); }
            if (guestCartStr && !currentUser) {
                try {
                    const savedCart = JSON.parse(guestCartStr);
                    if (Array.isArray(savedCart)) {
                        cart = savedCart;
                        updateCart(false);
                    }
                } catch (e) {
                    console.error("Error loading guest cart", e);
                }
            }

            // === SEO: GENERATE JSON-LD SCHEMA ===
            const schemaData = {
                "@context": "https://schema.org/",
                "@type": "ItemList",
                "itemListElement": products.map((p, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                        "@type": "Product",
                        "name": p.name,
                        "image": getImageUrl(p),
                        "description": `${p.tag} - Exclusive ${p.category} collection.`,
                        "offers": {
                            "@type": "Offer",
                            "priceCurrency": "USD",
                            "price": typeof p.price === 'number' ? p.price.toFixed(2) : "0.00",
                            "availability": typeof p.price === 'number' ? "https://schema.org/InStock" : "https://schema.org/PreOrder"
                        },
                        "aggregateRating": {
                            "@type": "AggregateRating",
                            "ratingValue": (p.popularity / 20).toFixed(1), // Convert 100 scale to 5 stars
                            "reviewCount": p.count
                        }
                    }
                }))
            };

            const script = document.createElement('script');
            script.type = "application/ld+json";
            script.text = JSON.stringify(schemaData);
            document.head.appendChild(script);

            // === HASH ROUTING (DIRECT LINKS) ===
            // Allow opening a product via URL parameter: ?product=123
            const urlParams = new URLSearchParams(window.location.search);
            const productId = urlParams.get('product');
            if (productId) {
                const id = parseInt(productId);
                if (!isNaN(id)) {
                    const id = parseInt(productId);
                    if (!isNaN(id)) {
                        // Open with a tiny safety delay to ensure stack is clear
                        setTimeout(() => openModal(id), 10);
                    }
                }
            }
        });

        // === FOMO TICKER ===
        const fomoLocations = [
            "Germany", "United States", "United Kingdom", "Canada", "Australia", 
            "France", "Spain", "Netherlands", "Sweden", "Switzerland",
            "Italy", "Norway", "Denmark", "Finland", "Belgium", 
            "Austria", "New Zealand", "Ireland", "Japan", "South Korea",
            "Brazil", "Mexico", "Singapore", "United Arab Emirates", "South Africa"
        ];
        
        function showFomoTicker() {
            const ticker = document.getElementById('fomo-ticker');
            if (!ticker) return;
            
            // Dynamically get a random pack from all available products
            let randomName = "an Exclusive Pack";
            if (typeof products !== 'undefined' && products.length > 0) {
                const randomProduct = products[Math.floor(Math.random() * products.length)];
                randomName = randomProduct.name;
            }
            
            const randomLocation = fomoLocations[Math.floor(Math.random() * fomoLocations.length)];
            const textEl = document.getElementById('fomo-text');
            const timeEl = document.querySelector('.fomo-time');
            
            textEl.innerHTML = `Someone in <strong>${randomLocation}</strong> just bought the <strong>${randomName}</strong>!`;
            
            if (timeEl) {
                const rand = Math.random();
                let timeStr = "";
                if (rand < 0.1) {
                    timeStr = "Just now";
                } else if (rand < 0.5) {
                    timeStr = Math.floor(Math.random() * 59) + 1 + " minutes ago";
                } else if (rand < 0.85) {
                    const hrs = Math.floor(Math.random() * 23) + 1;
                    timeStr = hrs === 1 ? "1 hour ago" : hrs + " hours ago";
                } else {
                    const days = Math.floor(Math.random() * 3) + 1;
                    timeStr = days === 1 ? "1 day ago" : days + " days ago";
                }
                timeEl.textContent = timeStr;
            }
            
            ticker.classList.add('show');
            
            setTimeout(() => {
                ticker.classList.remove('show');
            }, 5000);
        }

        // Show first notification after 5 seconds, then every 12-25 seconds
        setTimeout(() => {
            showFomoTicker();
            // Create a randomized interval effect
            function scheduleNext() {
                const randomDelay = Math.floor(Math.random() * 13000) + 12000; // 12-25 seconds
                setTimeout(() => {
                    showFomoTicker();
                    scheduleNext();
                }, randomDelay);
            }
            scheduleNext();
        }, 5000);
    