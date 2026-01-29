// Map Initialization
let map;
let markers = {};

function initMap() {
    if (document.getElementById('map')) {
        map = L.map('map').setView([7.8731, 80.7718], 8); // Center of Sri Lanka

        // Satellite Layer (Esri World Imagery) - Magnificent Greens and Blues
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        }).addTo(map);

        // Optional: Add labels on top (Stamen Toner Lite or similar usually used, but let's stick to pure Satellite for the "Wow" factor or add a transparent hybrid layer if available. 
        // For simplicity and stability, we'll stick to beautiful satellite imagery which makes the island look like a gem.)
    }
}

// Helper for marker colors
function getMarkerColor(province) {
    switch (province) {
        case 'Central': return '#10b981'; // emerald-500
        case 'Uva': return '#84cc16'; // lime-500
        case 'Southern': return '#0ea5e9'; // sky-500
        case 'Western': return '#a855f7'; // purple-500
        case 'Northern': return '#f97316'; // orange-500
        case 'Eastern': return '#06b6d4'; // cyan-500
        case 'North Central': return '#f59e0b'; // amber-500
        case 'North Western': return '#eab308'; // yellow-500
        case 'Sabaragamuwa': return '#14b8a6'; // teal-500
        default: return '#3b82f6';
    }
}

const destinations = [
    // Central Province
    {
        id: 1,
        name: "Sigiriya Rock Fortress",
        province: "Central",
        description: "The 'Lion Rock' is an ancient rock fortress and palace ruin surrounded by the remains of an extensive network of gardens, reservoirs, and other structures.",
        image: "images/sigiriya.png",
        location: "https://www.google.com/maps?q=Sigiriya+Rock+Fortress",
        lat: 7.9570, lng: 80.7603
    },
    {
        id: 101,
        name: "Temple of the Sacred Tooth Relic",
        province: "Central",
        description: "A Buddhist temple in the city of Kandy, Sri Lanka. It houses the relic of the tooth of the Buddha.",
        image: "https://images.unsplash.com/photo-1582260656220-425cb97d4c2a?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Sri+Dalada+Maligawa",
        lat: 7.2936, lng: 80.6413
    },
    {
        id: 4,
        name: "Nuwara Eliya Tea Hills",
        province: "Central",
        description: "Known as 'Little England', this city is famous for its cool climate, colonial architecture, and rolling hills covered in lush green tea plantations.",
        image: "images/hero.png",
        location: "https://www.google.com/maps?q=Nuwara+Eliya",
        lat: 6.9497, lng: 80.7891
    },
    {
        id: 102,
        name: "Horton Plains & World's End",
        province: "Central",
        description: "A protected area in the central highlands covered by montane grassland and cloud forest. The sheer precipice of World's End is a key attraction.",
        image: "https://images.unsplash.com/photo-1534960680480-ca9853707e10?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Horton+Plains+National+Park",
        lat: 6.8096, lng: 80.8046
    },
    {
        id: 103, // Hidden Gem
        name: "Knuckles Mountain Range",
        province: "Central",
        description: "A UNESCO World Heritage site known for its dense cloud forests, waterfalls, and hiking trails. A paradise for trekkers and nature lovers.",
        image: "https://images.unsplash.com/photo-1596700862086-444cb36437d2?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Knuckles+Forest+Reserve",
        lat: 7.4675, lng: 80.7225
    },
    {
        id: 104, // Hidden Gem
        name: "Riverston",
        province: "Central",
        description: "A misty peak in the Knuckles range offering breathtaking views. The 'Mini World's End' here is a spectacular cliff drop.",
        image: "https://images.unsplash.com/photo-1628063717208-8317fb57d383?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Riverston+Matale",
        lat: 7.5284, lng: 80.7350
    },
    {
        id: 105, // Waterfall
        name: "Ramboda Falls",
        province: "Central",
        description: "A massive 109m high double-cut waterfall located in the Pussellawa area. A spectacular sight surrounded by lush tea estates.",
        image: "https://images.unsplash.com/photo-1546522229-ea217b9b1875?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Ramboda+Falls",
        lat: 7.0427, lng: 80.7029
    },
    {
        id: 106, // Mountain
        name: "Hanthana Mountain Range",
        province: "Central",
        description: "A popular hiking destination near Kandy comprising seven peaks. It offers panoramic views of the Kandy city and Knuckles range.",
        image: "https://images.unsplash.com/photo-1596700862086-444cb36437d2?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Hanthana+Mountain+Range",
        lat: 7.2797, lng: 80.6120
    },

    // Uva Province
    {
        id: 2,
        name: "Nine Arches Bridge",
        province: "Uva",
        description: "A magnificent stone bridge in Ella, built without steel. It's a spectacular spot to watch the train loop through the misty mountains.",
        image: "images/nine-arches.png",
        location: "https://www.google.com/maps?q=Nine+Arches+Bridge",
        lat: 6.8768, lng: 81.0608
    },
    {
        id: 201,
        name: "Ella Rock",
        province: "Uva",
        description: "A famous hiking destination in Ella offering panoramic views of the surrounding hills, tea plantations, and the southern plains.",
        image: "https://images.unsplash.com/photo-1596700862086-444cb36437d2?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Ella+Rock",
        lat: 6.8586, lng: 81.0538
    },
    {
        id: 202,
        name: "Dunhinda Falls",
        province: "Uva",
        description: "One of Sri Lanka's most beautiful waterfalls, located near Badulla. It famously resembles a bridal veil as it cascades down.",
        image: "https://plus.unsplash.com/premium_photo-1661962360492-c0e860959828?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Dunhinda+Falls",
        lat: 7.0253, lng: 81.0667
    },
    {
        id: 205, // Waterfall
        name: "Diyaluma Falls",
        province: "Uva",
        description: "The second highest waterfall in Sri Lanka. It features natural infinity pools at the top where visitors can swim with a view.",
        image: "https://images.unsplash.com/photo-1546522229-ea217b9b1875?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Diyaluma+Falls",
        lat: 6.7297, lng: 81.0311
    },
    {
        id: 206, // Waterfall
        name: "Ravana Falls",
        province: "Uva",
        description: "A popular waterfall located near Ella. Linked to the legend of Ramayana, it is a wide and stepped cascade right by the road.",
        image: "https://images.unsplash.com/photo-1546522229-ea217b9b1875?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Ravana+Falls",
        lat: 6.8407, lng: 81.0544
    },
    {
        id: 203, // Hidden Gem
        name: "Lipton's Seat",
        province: "Uva",
        description: "A scenic viewpoint where Sir Thomas Lipton famously surveyed his tea empire. Offers panoramic views across seven provinces.",
        image: "https://images.unsplash.com/photo-1546522229-ea217b9b1875?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Liptons+Seat",
        lat: 6.7797, lng: 81.0150
    },
    {
        id: 204, // Hidden Gem
        name: "Madulsima Mini World's End",
        province: "Uva",
        description: "A breathtaking cliff edge in Madulsima, often covered in mist. A camping paradise for those who love adventure.",
        image: "https://images.unsplash.com/photo-1627917719702-861c8a452140?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Madulsima+Mini+Worlds+End",
        lat: 7.0500, lng: 81.1500
    },

    // Southern Province
    {
        id: 3,
        name: "Galle Dutch Fort",
        province: "Southern",
        description: "A UNESCO World Heritage site, this fortified city built by the Portuguese and Dutch is a blend of European architecture and South Asian traditions.",
        image: "images/galle.png",
        location: "https://www.google.com/maps?q=Galle+Dutch+Fort",
        lat: 6.0323, lng: 80.2168
    },
    {
        id: 5,
        name: "Mirissa Beach",
        province: "Southern",
        description: "A stunning crescent beach famous for its relaxed vibe, nightlife, and as one of the world's best locations for blue whale watching.",
        image: "https://images.unsplash.com/photo-1534533965584-369f6eeb833c?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Mirissa+Beach",
        lat: 5.9482, lng: 80.4716
    },
    {
        id: 305, // River
        name: "Madu Ganga River Safari",
        province: "Southern",
        description: "A biodiversity hotspot with extensive mangrove forests. A boat safari here takes you through islands, cinnamon plantations, and fish therapy spas.",
        image: "https://images.unsplash.com/photo-1590425310842-8c109279dc62?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Madu+Ganga",
        lat: 6.2874, lng: 80.0527
    },
    {
        id: 301,
        name: "Yala National Park",
        province: "Southern",
        description: "The most visited national park in Sri Lanka, famous for its high density of leopards, along with elephants, sloth bears, and crocodiles.",
        image: "https://images.unsplash.com/photo-1542618991-d308b006c646?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Yala+National+Park",
        lat: 6.3667, lng: 81.5167
    },
    {
        id: 302,
        name: "Unawatuna Beach",
        province: "Southern",
        description: "A beautiful horseshoe-shaped beach known for its calm turquoise waters and coral reefs, perfect for swimming and snorkeling.",
        image: "https://images.unsplash.com/photo-1582260656209-644917a80b6a?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Unawatuna+Beach",
        lat: 6.0104, lng: 80.2466
    },
    {
        id: 303, // Hidden Gem
        name: "Hiriketiya Beach",
        province: "Southern",
        description: "A hidden horseshoe bay that has become a surfer's paradise. Known for its laid-back vibe and excellent waves.",
        image: "https://images.unsplash.com/photo-1589182393306-6955d8f76e3d?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Hiriketiya+Beach",
        lat: 5.9620, lng: 80.7061
    },
    {
        id: 304, // Hidden Gem
        name: "Mulkirigala Rock Temple",
        province: "Southern",
        description: "Often called the 'Little Sigiriya', this ancient rock temple features caves with sleeping Buddhas and stunning paintings.",
        image: "https://plus.unsplash.com/premium_photo-1697729600773-44161f38b482?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Mulkirigala+Raja+Maha+Viharaya",
        lat: 6.1364, lng: 80.7517
    },

    // Western Province
    {
        id: 9,
        name: "Colombo Lotus Tower",
        province: "Western",
        description: "Standing at 350m, this tower is a modern icon of Colombo. The observation deck offers breathtaking 360-degree views of the city.",
        image: "https://images.unsplash.com/photo-1620619767323-b95a89183081?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Colombo+Lotus+Tower",
        lat: 6.9271, lng: 79.8612
    },
    {
        id: 401,
        name: "Gangaramaya Temple",
        province: "Western",
        description: "One of the most important temples in Colombo, being a mix of modern architecture and cultural essence with a museum and library.",
        image: "https://images.unsplash.com/photo-1580911762228-569658ec3516?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Gangaramaya+Temple",
        lat: 6.9167, lng: 79.8586
    },
    {
        id: 402,
        name: "Negombo Beach",
        province: "Western",
        description: "A popular coaster city known for its long sandy beaches and centuries-old fishing industry. A great stopover near the airport.",
        image: "https://images.unsplash.com/photo-1590425310842-8c109279dc62?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Negombo+Beach",
        lat: 7.2346, lng: 79.8378
    },
    {
        id: 403, // Hidden Gem
        name: "Seethawaka Wet Zone Gardens",
        province: "Western",
        description: "A beautiful botanical garden in Avissawella, showcasing the wet zone flora. A peaceful escape from the city.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Seethawaka+Wet+Zone+Botanic+Gardens",
        lat: 6.9535, lng: 80.2084
    },
    {
        id: 404, // Hidden Gem
        name: "Muthurajawela Wetland",
        province: "Western",
        description: "The largest saline coastal peat bog in Sri Lanka. A boat ride here offers sightings of diverse bird species and crocodiles.",
        image: "https://images.unsplash.com/photo-1544257134-29cb6a27ce57?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Muthurajawela+Wetland",
        lat: 7.0792, lng: 79.8456
    },

    // North Central Province
    {
        id: 6,
        name: "Anuradhapura Ancient City",
        province: "North Central",
        description: "The first capital of ancient Sri Lanka. It contains some of the most preserved ruins of ancient Lankan civilization.",
        image: "https://images.unsplash.com/photo-1588599426938-124b868bc911?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Anuradhapura",
        lat: 8.3114, lng: 80.4037
    },
    {
        id: 501,
        name: "Polonnaruwa Vatadage",
        province: "North Central",
        description: "Part of the ancient city of Polonnaruwa, this circular relic house is one of the most beautiful architectural wonders of the island.",
        image: "https://images.unsplash.com/photo-1544257134-29cb6a27ce57?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Polonnaruwa+Ancient+City",
        lat: 7.9403, lng: 81.0188
    },
    {
        id: 502,
        name: "Mihintale",
        province: "North Central",
        description: "A mountain peak near Anuradhapura, believed to be the site of a meeting between the Buddhist monk Mahinda and King Devanampiyatissa.",
        image: "https://images.unsplash.com/photo-1628063717208-8317fb57d383?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Mihintale",
        lat: 8.3500, lng: 80.5167
    },
    {
        id: 503, // Hidden Gem
        name: "Ritigala Forest Monastery",
        province: "North Central",
        description: "An ancient Buddhist monastery nestled deep in the jungle. The ruins are enigmatic and the atmosphere is mystical.",
        image: "https://images.unsplash.com/photo-1582260656209-644917a80b6a?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Ritigala+Forest+Monastery",
        lat: 8.1167, lng: 80.6500
    },
    {
        id: 504, // Hidden Gem
        name: "Pidurangala Rock",
        province: "North Central",
        description: "Located adjacent to Sigiriya, hiking this rock offers the best view OF Sigiriya Rock itself, especially at sunrise.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Pidurangala+Rock",
        lat: 7.9625, lng: 80.7635
    },

    // Northern Province
    {
        id: 7,
        name: "Nallur Kandaswamy Kovil",
        province: "Northern",
        description: "With its towering golden gopuram, this is the most significant Hindu temple in the Jaffna peninsula and a site of great spiritual energy.",
        image: "images/nallur.png",
        location: "https://www.google.com/maps?q=Nallur+Kandaswamy+Kovil",
        lat: 9.6740, lng: 80.0298
    },
    {
        id: 601,
        name: "Jaffna Public Library",
        province: "Northern",
        description: "One of Jaffna's most notable landmarks. rebuilt in the neo-Mughal style, it is a symbol of the region's cultural resurgence.",
        image: "https://images.unsplash.com/photo-1629864703953-ad7935fa291a?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Jaffna+Public+Library",
        lat: 9.6617, lng: 80.0108
    },
    {
        id: 602,
        name: "Jaffna Fort",
        province: "Northern",
        description: "Built by the Portuguese and later expanded by the Dutch, this large fort overlooks the Jaffna lagoon.",
        image: "https://images.unsplash.com/photo-1590300806443-4dc9757a3e5e?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Jaffna+Fort",
        lat: 9.6619, lng: 80.0094
    },
    {
        id: 603, // Hidden Gem
        name: "Delft Island (Neduntheevu)",
        province: "Northern",
        description: "A remote island known for its wild horses turned feral, coral walls, and baobab trees. A truly unique off-the-beaten-path experience.",
        image: "https://images.unsplash.com/photo-1590606623631-0810ff614529?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Delft+Island",
        lat: 9.5167, lng: 79.7000
    },
    {
        id: 604, // Hidden Gem
        name: "Casuarina Beach",
        province: "Northern",
        description: "Considered the best beach in the Jaffna peninsula, known for its shallow waters and white sands lined with Casuarina trees.",
        image: "https://images.unsplash.com/photo-1589182393306-6955d8f76e3d?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Casuarina+Beach",
        lat: 9.7711, lng: 80.2078
    },

    // Eastern Province
    {
        id: 8,
        name: "Nilaveli Beach",
        province: "Eastern",
        description: "Famous for its soft white sands and the nearby Pigeon Island, which offers some of the best coral reef snorkeling in the country.",
        image: "images/trincomalee.png",
        location: "https://www.google.com/maps?q=Nilaveli+Beach",
        lat: 8.7067, lng: 81.1969
    },
    {
        id: 701,
        name: "Arugam Bay",
        province: "Eastern",
        description: "A world-renowned surf spot with a laid-back vibe. It attracts surfers from all over the globe during the season.",
        image: "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Arugam+Bay",
        lat: 6.8407, lng: 81.8317
    },
    {
        id: 702,
        name: "Koneswaram Temple",
        province: "Eastern",
        description: "Perched atop legendary Swami Rock in Trincomalee, this ancient temple offers stunning views of the Indian Ocean.",
        image: "https://images.unsplash.com/photo-1627917719702-861c8a452140?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Koneswaram+Temple",
        lat: 8.5830, lng: 81.2420
    },
    {
        id: 703, // Hidden Gem
        name: "Pasikudah Beach",
        province: "Eastern",
        description: "Known for having one of the longest stretches of shallow coastline in the world, allowing you to walk kilometers into the blue sea.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Pasikudah+Beach",
        lat: 7.9150, lng: 81.5600
    },
    {
        id: 704, // Hidden Gem
        name: "Kumana National Park",
        province: "Eastern",
        description: "Renowned for its avifauna, particularly its large flocks of migratory waterfowl and wading birds. A birdwatcher's paradise.",
        image: "https://images.unsplash.com/photo-1544257134-29cb6a27ce57?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Kumana+National+Park",
        lat: 6.5500, lng: 81.7000
    },

    // North Western Province
    {
        id: 10,
        name: "Yapahuwa Rock Fortress",
        province: "North Western",
        description: "Often compared to Sigiriya, this short-lived capital is famous for its steep ornamental staircase and stone carvings.",
        image: "https://plus.unsplash.com/premium_photo-1697729600773-44161f38b482?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Yapahuwa+Rock+Fortress",
        lat: 7.8286, lng: 80.3168
    },
    {
        id: 801,
        name: "Kalpitiya",
        province: "North Western",
        description: "A marine sanctuary famous for dolphin and whale watching. It is also a top spot for kitesurfing due to strong winds.",
        image: "https://images.unsplash.com/photo-1589182393306-6955d8f76e3d?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Kalpitiya",
        lat: 8.2333, lng: 79.7667
    },
    {
        id: 802,
        name: "Wilpattu National Park",
        province: "North Western",
        description: "Sri Lanka's largest national park, known for its unique natural lakes ('villus') and high chances of spotting leopards and bears.",
        image: "https://images.unsplash.com/photo-1534960680480-ca9853707e10?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Wilpattu+National+Park",
        lat: 8.4333, lng: 80.0000
    },
    {
        id: 803, // Hidden Gem
        name: "Baththalangunduwa",
        province: "North Western",
        description: "Also known as the 'Dutch Bay', this narrow strip of island offers a remote beach camping experience unlike anywhere else.",
        image: "https://images.unsplash.com/photo-1590425310842-8c109279dc62?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Baththalangunduwa",
        lat: 8.5167, lng: 79.8000
    },

    // Sabaragamuwa Province
    {
        id: 11,
        name: "Adam's Peak (Sri Pada)",
        province: "Sabaragamuwa",
        description: "A refreshing climb of 5,500 steps leads to the sacred summit. The shadow of the peak at sunrise is a natural wonder.",
        image: "https://images.unsplash.com/photo-1546522229-ea217b9b1875?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Sri+Pada",
        lat: 6.8093, lng: 80.4994
    },
    {
        id: 901,
        name: "Udawalawe National Park",
        province: "Sabaragamuwa",
        description: "One of the best places to see wild elephants. The park centers on the Udawalawe reservoir and offers great safari experiences.",
        image: "https://images.unsplash.com/photo-1582035919424-6997d5a57606?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Udawalawe+National+Park",
        lat: 6.4333, lng: 80.8833
    },
    {
        id: 902,
        name: "Sinharaja Forest Reserve",
        province: "Sabaragamuwa",
        description: "A biosphere reserve and World Heritage Site. It represents the last viable area of primary tropical rain forest in the country.",
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Sinharaja+Forest+Reserve",
        lat: 6.3833, lng: 80.4667
    },
    {
        id: 903, // Hidden Gem
        name: "Kitulgala",
        province: "Sabaragamuwa",
        description: "The adventure capital of Sri Lanka, famous for white water rafting in the Kelani River and jungle trekking.",
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Kitulgala",
        lat: 6.9961, lng: 80.4137
    },
    {
        id: 904, // Hidden Gem
        name: "Belihuloya",
        province: "Sabaragamuwa",
        description: "A picturesque hillside village perfect for bathing in natural rock pools and hiking trails with stunning views.",
        image: "https://images.unsplash.com/photo-1628063717208-8317fb57d383?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Belihuloya",
        lat: 6.7000, lng: 80.7833
    },
    {
        id: 905, // Waterfall
        name: "Bopath Ella Falls",
        province: "Sabaragamuwa",
        description: "A unique waterfall shaped like a 'Bo' leaf. It is one of the most studied and visited waterfalls in the country, easily accessible.",
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
        location: "https://www.google.com/maps?q=Bopath+Ella",
        lat: 6.7833, lng: 80.3667
    }
];

const container = document.getElementById('destinations-container');
const searchInput = document.getElementById('searchInput');

function renderDestinations(searchTerm = '') {
    container.innerHTML = '';

    // Clear existing markers
    if (map) {
        Object.values(markers).forEach(marker => map.removeLayer(marker));
        markers = {};
    }

    // Filter destinations
    const filtered = destinations.filter(dest => {
        const term = searchTerm.toLowerCase();
        return dest.name.toLowerCase().includes(term) ||
            dest.province.toLowerCase().includes(term) ||
            dest.description.toLowerCase().includes(term);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="text-center py-20 col-span-full" data-aos="fade-up">
                <i class="fa-solid fa-compass text-6xl text-slate-700 mb-4 animate-bounce"></i>
                <h3 class="text-2xl font-bold text-slate-500">No destinations found</h3>
                <p class="text-slate-600 mt-2">Try searching for something else like "Beach" or "Kandy"</p>
            </div>
        `;
        return;
    }

    // Group destinations by province
    const provinces = {};
    filtered.forEach(dest => {
        if (!provinces[dest.province]) {
            provinces[dest.province] = [];
        }
        provinces[dest.province].push(dest);
    });

    // Create sections for each province
    Object.keys(provinces).forEach((province, pIndex) => {
        const provinceSection = document.createElement('div');
        provinceSection.className = 'province-section';
        // Only animate on initial load or if meaningful re-render
        provinceSection.setAttribute('data-aos', 'fade-up');

        // Province Title
        const titleContent = `
            <div class="flex items-center gap-4 mb-8">
                <div class="h-px province-line flex-grow h-0.5"></div>
                <h3 class="text-3xl font-bold text-sky-400 uppercase tracking-widest text-shadow-sm">${province} Province</h3>
                <div class="h-px province-line flex-grow h-0.5"></div>
            </div>
        `;
        provinceSection.innerHTML = titleContent;

        // Grid for this province
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8';

        provinces[province].forEach((dest, index) => {
            const card = document.createElement('div');
            card.className = 'glass-card rounded-2xl overflow-hidden group cursor-pointer';
            card.onclick = () => {
                if (map) {
                    map.flyTo([dest.lat, dest.lng], 13, {
                        animate: true,
                        duration: 1.5
                    });
                    if (markers[dest.id]) {
                        markers[dest.id].openPopup();
                    }
                }
            };

            card.setAttribute('data-aos', 'fade-up');
            // Faster stagger for filtering
            card.setAttribute('data-aos-delay', (index % 3) * 50);

            card.innerHTML = `
                <div class="relative h-64 overflow-hidden">
                    <img src="${dest.image}" alt="${dest.name}" 
                         class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                         onerror="this.src='images/hero.png'">
                    <div class="absolute top-4 right-4 bg-sky-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                        ${dest.province}
                    </div>
                </div>
                <div class="p-6">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">${dest.name}</h3>
                    </div>
                    <p class="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-3">
                        ${dest.description}
                    </p>
                    <a href="${dest.location}" target="_blank" onclick="event.stopPropagation()"
                       class="inline-flex items-center justify-center w-full gap-2 border border-slate-600 hover:border-sky-500 hover:bg-sky-500/10 text-slate-300 hover:text-white font-medium py-3 rounded-xl transition-all group-hover:shadow-lg group-hover:shadow-sky-500/20">
                        <i class="fa-solid fa-map-location-dot"></i>
                        Google Maps
                    </a>
                </div>
            `;
            grid.appendChild(card);

            // Add colorful marker to map
            if (map) {
                const color = getMarkerColor(dest.province);
                const customIcon = L.divIcon({
                    className: 'custom-marker',
                    html: `<i class="fa-solid fa-location-dot" style="color: ${color}; font-size: 24px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));"></i>`,
                    iconSize: [24, 24],
                    iconAnchor: [12, 24],
                    popupAnchor: [0, -24]
                });

                const marker = L.marker([dest.lat, dest.lng], { icon: customIcon }).addTo(map);

                // Styled Popup
                const popupContent = `
                    <div class="text-slate-900 min-w-[200px]">
                        <div class="h-24 w-full rounded-t-lg overflow-hidden mb-2 relative">
                             <img src="${dest.image}" class="w-full h-full object-cover" onerror="this.src='images/hero.png'">
                             <div class="absolute top-1 right-1 bg-white/90 text-xs px-2 py-0.5 rounded-full font-bold shadow-sm" style="color: ${color}">
                                ${dest.province}
                             </div>
                        </div>
                        <h3 class="font-bold text-sm mb-1">${dest.name}</h3>
                        <a href="${dest.location}" target="_blank" class="text-xs text-sky-600 hover:text-sky-800 underline flex items-center gap-1">
                            <i class="fa-solid fa-external-link-alt"></i> Google Maps
                        </a>
                    </div>
                `;

                marker.bindPopup(popupContent, {
                    className: 'glass-popup'
                });
                markers[dest.id] = marker;
            }
        });

        provinceSection.appendChild(grid);
        container.appendChild(provinceSection);
    });
}

// Search Listener
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        renderDestinations(e.target.value);
    });
}

// Initial Render logic with URL params
initMap();

// Check for URL parameters
const urlParams = new URLSearchParams(window.location.search);
const searchParam = urlParams.get('search');

if (searchParam) {
    if (searchInput) {
        searchInput.value = searchParam;
    }
    // Clean up the search term (remove 'Province' if present for better matching)
    const cleanTerm = searchParam.replace(' Province', '');
    renderDestinations(cleanTerm);
} else {
    // Default render (only if we have the container, mainly for destinations.html)
    // For index.html, we don't want to render the full list if the container is missing or different.
    // But since renderDestinations checks for container existence or I should check:
    if (document.getElementById('destinations-container')) {
        renderDestinations();
    }
}
