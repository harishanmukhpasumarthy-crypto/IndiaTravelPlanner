// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const statesData = [
  {
    name: "Karnataka",
    description: "Land of heritage, nature, and technology. Famous for historical ruins at Hampi, scenic hills in Coorg, and beaches in Gokarna.",
    attractions: [
      {
        name: "Hampi Ruins",
        description: "A UNESCO World Heritage Site featuring the ruins of the medieval Vijayanagara Empire. Marvel at the stone chariot, Virupaksha temple, and ancient bazaars.",
        latitude: 15.3350,
        longitude: 76.4600,
        category: "Historical",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Coorg (Madikeri)",
        description: "Known as the Scotland of India, Coorg is famous for its lush coffee plantations, misty hills, and beautiful waterfalls.",
        latitude: 12.4244,
        longitude: 75.7382,
        category: "Nature",
        budget: 3500,
        imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Apr"
      },
      {
        name: "Gokarna Beaches",
        description: "A quieter, more laidback alternative to Goa, Gokarna is home to famous beaches like Om Beach and Half Moon Beach, surrounded by hills.",
        latitude: 14.5479,
        longitude: 74.3188,
        category: "Beach",
        budget: 2000,
        imageUrl: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Mysore Palace",
        description: "The historical palace of the royal family of Mysore. A breathtaking example of Indo-Saracenic architecture, especially when illuminated on Sundays.",
        latitude: 12.3051,
        longitude: 76.6551,
        category: "Historical",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Abbey Falls",
        description: "A spectacular waterfall located in Coorg, nested within lush coffee plantations and spice estates. A hanging bridge offers a perfect view.",
        latitude: 12.4578,
        longitude: 75.7214,
        category: "Nature",
        budget: 500,
        imageUrl: "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Oct"
      },
      {
        name: "Dubare Elephant Camp",
        description: "An ecotourism site on the banks of the Kaveri River where visitors can learn about elephants, watch them bathe, and feed them.",
        latitude: 12.3688,
        longitude: 75.9038,
        category: "Adventure",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - May"
      },
      {
        name: "Jog Falls",
        description: "The second-highest plunge waterfall in India, created by the Sharavathi River falling from a height of 830 feet.",
        latitude: 14.2272,
        longitude: 74.8115,
        category: "Nature",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1563200780-f00e998782bd?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Nov"
      },
      {
        name: "Chikmagalur",
        description: "The birthplace of coffee in India. Offers beautiful trekking spots like Mullayanagiri (the highest peak in Karnataka) and Kemmangundi.",
        latitude: 13.3161,
        longitude: 75.7720,
        category: "Adventure",
        budget: 2500,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Mar"
      },
      {
        name: "Dandeli Wildlife Rafting",
        description: "Go white water rafting on the Kali River, explore ancient caves, and spot hornbills in the dense forests of Dandeli.",
        latitude: 15.2449,
        longitude: 74.6181,
        category: "Adventure",
        budget: 4000,
        imageUrl: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - May"
      },
      {
        name: "Badami Caves",
        description: "A complex of four Hindu, Jain, and Buddhist cave temples carved out of red sandstone cliffs, representing early Chalukya architecture.",
        latitude: 15.9189,
        longitude: 75.6782,
        category: "Historical",
        budget: 700,
        imageUrl: "https://images.unsplash.com/photo-1590050752117-238cb0612b1b?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Murudeshwar Temple & Beach",
        description: "Home to the world's second-tallest Shiva statue, sitting directly on the coast of the Arabian Sea, with an adjacent beach and scuba diving at Netrani Island.",
        latitude: 14.0942,
        longitude: 74.4849,
        category: "Spiritual",
        budget: 1800,
        imageUrl: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      }
    ]
  },
  {
    name: "Kerala",
    description: "God's Own Country. Famous for serene backwaters, tea gardens, palm-fringed beaches, and Ayurvedic wellness treatments.",
    attractions: [
      {
        name: "Munnar Tea Hills",
        description: "A scenic hill station situated at the confluence of three mountain streams, famous for its sprawling, velvety tea plantations.",
        latitude: 10.0889,
        longitude: 77.0595,
        category: "Nature",
        budget: 3000,
        imageUrl: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - May"
      },
      {
        name: "Alleppey Backwaters Houseboat",
        description: "Cruise through the emerald backwaters of Kerala in a traditional Kettuvallam (houseboat) surrounded by coconut groves.",
        latitude: 9.4981,
        longitude: 76.3388,
        category: "Nature",
        budget: 6000,
        imageUrl: "https://images.unsplash.com/photo-1593693411515-c202e974eb17?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Varkala Cliff Beach",
        description: "A unique coastal beach bordered by red clay cliffs directly overlooking the Arabian Sea, known for its mineral springs and sunset views.",
        latitude: 8.7303,
        longitude: 76.7130,
        category: "Beach",
        budget: 2200,
        imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Wayanad Wildlife Sanctuary",
        description: "Part of the Nilgiri Biosphere Reserve, offering scenic bamboo forests, waterfalls, and treehouse stays.",
        latitude: 11.6854,
        longitude: 76.1320,
        category: "Adventure",
        budget: 2800,
        imageUrl: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - May"
      },
      {
        name: "Athirappilly Waterfalls",
        description: "Popularly known as the 'Niagara of India', this massive 80-foot waterfall is surrounded by dense, biodiverse rainforests.",
        latitude: 10.2851,
        longitude: 76.5698,
        category: "Nature",
        budget: 700,
        imageUrl: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jun - Nov"
      },
      {
        name: "Fort Kochi",
        description: "A historic seaside neighborhood famous for its giant Chinese Fishing Nets, colonial Portuguese/Dutch architecture, and art galleries.",
        latitude: 9.9658,
        longitude: 76.2421,
        category: "Historical",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Kovalam Beach",
        description: "One of India's most famous beaches, recognizable by its iconic red-and-white striped lighthouse on a rocky headland.",
        latitude: 8.3989,
        longitude: 76.9787,
        category: "Beach",
        budget: 2500,
        imageUrl: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Mar"
      },
      {
        name: "Sabarimala Temple",
        description: "A major ancient pilgrimage center in the Western Ghats, dedicated to Lord Ayyappa, surrounded by dense forests and hills.",
        latitude: 9.4402,
        longitude: 77.0819,
        category: "Spiritual",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1609137144814-722a45d0bb06?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Jan"
      },
      {
        name: "Thekkady (Periyar Forest)",
        description: "A tiger and elephant sanctuary based around a scenic artificial lake. Famous for bamboo rafting, spice walks, and boat safaris.",
        latitude: 9.5786,
        longitude: 77.1652,
        category: "Adventure",
        budget: 3000,
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Feb"
      },
      {
        name: "Bekal Fort",
        description: "A giant keyhole-shaped fort overlooking the Arabian Sea, standing on a sandy beach. Known for its appearance in classic Indian cinema.",
        latitude: 12.3900,
        longitude: 75.0344,
        category: "Historical",
        budget: 900,
        imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Guruvayur Temple",
        description: "One of the most sacred pilgrimage destinations in Kerala, dedicated to Lord Krishna (Guruvayurappan).",
        latitude: 10.5946,
        longitude: 76.0381,
        category: "Spiritual",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        bestTime: "Year-Round"
      }
    ]
  },
  {
    name: "Tamil Nadu",
    description: "A land of monumental Dravidian temples, colonial hill stations, and rich classical heritage.",
    attractions: [
      {
        name: "Meenakshi Amman Temple",
        description: "An ancient, architectural masterpiece in Madurai with 14 towering gopurams decorated in thousands of colorful stone figures.",
        latitude: 9.9195,
        longitude: 78.1193,
        category: "Spiritual",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1609137144814-722a45d0bb06?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Ooty (Udhagamandalam)",
        description: "The Queen of Hill Stations, famous for its toy train, botanical gardens, tea fields, and cool mountain climate.",
        latitude: 11.4102,
        longitude: 76.6950,
        category: "Nature",
        budget: 3200,
        imageUrl: "https://images.unsplash.com/photo-1598463167191-ffbf7e21299f?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Jun"
      },
      {
        name: "Mahabalipuram Shore Temple",
        description: "A complex of 7th-century rock-cut monuments and temples on the Coromandel Coast, carved out of granite cliffs.",
        latitude: 12.6163,
        longitude: 80.1921,
        category: "Historical",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1580974511812-4b719705df38?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Kanyakumari Sunset Point",
        description: "The southernmost tip of mainland India where the Arabian Sea, Bay of Bengal, and Indian Ocean meet. Features the massive Thiruvalluvar Statue.",
        latitude: 8.0883,
        longitude: 77.5385,
        category: "Beach",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1542397284385-6010176424b2?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Brihadeeswarar Temple",
        description: "Also known as the Big Temple in Thanjavur, this 1000-year-old temple built entirely of granite showcases Chola architecture at its zenith.",
        latitude: 10.7828,
        longitude: 79.1318,
        category: "Historical",
        budget: 700,
        imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Rameshwaram Jyotirlinga",
        description: "A sacred island town, home to the Ramanathaswamy Temple featuring the longest carved temple corridor in India.",
        latitude: 9.2881,
        longitude: 79.3129,
        category: "Spiritual",
        budget: 1800,
        imageUrl: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Kodaikanal Lake & Pine Forest",
        description: "Known as the Gift of the Forest, Kodaikanal is a misty hill retreat centered around a star-shaped lake, surrounded by pine forests.",
        latitude: 10.2381,
        longitude: 77.4892,
        category: "Nature",
        budget: 2800,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - May"
      },
      {
        name: "Mudumalai National Park",
        description: "Part of the Nilgiri Biosphere Reserve, sharing borders with Kerala and Karnataka, home to tigers, leopards, and wild elephants.",
        latitude: 11.5623,
        longitude: 76.6214,
        category: "Adventure",
        budget: 3500,
        imageUrl: "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - May"
      },
      {
        name: "Hogenakkal Falls",
        description: "Often referred to as the Niagara Falls of India, located on the Kaveri river. Famous for its therapeutic baths and coracle boat rides.",
        latitude: 12.1159,
        longitude: 77.7788,
        category: "Nature",
        budget: 1100,
        imageUrl: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Oct"
      },
      {
        name: "Yercaud Hills",
        description: "A budget-friendly quiet hill station in the Shevaroy Hills, known for orange groves, coffee plantations, and trekking routes.",
        latitude: 11.7752,
        longitude: 78.2093,
        category: "Adventure",
        budget: 2000,
        imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Jun"
      },
      {
        name: "Marina Beach",
        description: "The longest natural urban beach in the country, stretching along the coast of Chennai, popular for food stalls and evening strolls.",
        latitude: 13.0500,
        longitude: 80.2824,
        category: "Beach",
        budget: 400,
        imageUrl: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      }
    ]
  },
  {
    name: "Andhra Pradesh",
    description: "Famous for the rich shrine of Tirumala, scenic coastal lines in Vizag, and the grand canyon of Gandikota.",
    attractions: [
      {
        name: "Tirupati Venkateswara Temple",
        description: "One of the most visited and richest spiritual shrines in the world, dedicated to Lord Venkateswara on the hills of Tirumala.",
        latitude: 13.6833,
        longitude: 79.3500,
        category: "Spiritual",
        budget: 2000,
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Feb"
      },
      {
        name: "Araku Valley",
        description: "A beautiful hill station in the Eastern Ghats, famous for coffee plantations, green orchards, waterfalls, and tribal museums.",
        latitude: 18.2727,
        longitude: 82.8797,
        category: "Nature",
        budget: 2500,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Mar"
      },
      {
        name: "Borra Caves",
        description: "Millions of years old limestone caves located in the Ananthagiri hills, containing unique stalactite and stalagmite formations.",
        latitude: 18.2801,
        longitude: 83.0385,
        category: "Adventure",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Gandikota Grand Canyon",
        description: "Known as the Grand Canyon of India, Gandikota features a magnificent gorge formed by the Pennar River cutting through Erramala hills.",
        latitude: 14.8123,
        longitude: 78.2863,
        category: "Adventure",
        budget: 1800,
        imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Rishikonda Beach",
        description: "A beautiful golden-sand beach in Visakhapatnam, offering water sports like windsurfing, speed boating, and kayaking.",
        latitude: 17.7831,
        longitude: 83.3845,
        category: "Beach",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Belum Caves",
        description: "The second-largest cave system in the Indian subcontinent, famous for its long passages, galleries, and fresh water galleries.",
        latitude: 15.1012,
        longitude: 78.1130,
        category: "Historical",
        budget: 900,
        imageUrl: "https://images.unsplash.com/photo-1542397284385-6010176424b2?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Feb"
      },
      {
        name: "Lepakshi Veerabhadra Temple",
        description: "A 16th-century temple famous for its Vijayanagara architecture, mural paintings, massive monolithic Nandi bull, and the hanging pillar.",
        latitude: 13.8016,
        longitude: 77.6083,
        category: "Historical",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Talakona Waterfall",
        description: "The highest waterfall in Andhra Pradesh, located inside Sri Venkateswara National Park, surrounded by dense forest.",
        latitude: 13.6706,
        longitude: 79.2163,
        category: "Nature",
        budget: 600,
        imageUrl: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Jan"
      },
      {
        name: "Horsley Hills",
        description: "A serene series of hills in Chittoor, offering viewpoints, clean air, a forest museum, and a pleasant climate all year.",
        latitude: 13.6481,
        longitude: 78.4110,
        category: "Nature",
        budget: 2200,
        imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - May"
      },
      {
        name: "Amaravati Stupa",
        description: "A major ruined Buddhist monument built between the 2nd century BCE and the 3rd century CE, holding relics and detailed reliefs.",
        latitude: 16.5746,
        longitude: 80.3567,
        category: "Historical",
        budget: 700,
        imageUrl: "https://images.unsplash.com/photo-1542397284385-6010176424b2?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Kanaka Durga Temple",
        description: "A famous ancient temple located on the Indrakeeladri hill on the banks of Krishna River in Vijayawada.",
        latitude: 16.5152,
        longitude: 80.6050,
        category: "Spiritual",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1609137144814-722a45d0bb06?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      }
    ]
  },
  {
    name: "Telangana",
    description: "Rich in monuments, waterfalls, and lakes. Blends historical Nizam history with modern development.",
    attractions: [
      {
        name: "Charminar",
        description: "The global icon of Hyderabad, constructed in 1591 by Muhammad Quli Qutb Shah. Features beautiful minarets and a buzzing market bazaar.",
        latitude: 17.3616,
        longitude: 78.4747,
        category: "Historical",
        budget: 500,
        imageUrl: "https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Golconda Fort",
        description: "An impressive historic fortress complex, once the capital of the Qutb Shahi dynasty. Famous for its acoustic systems and diamond mines.",
        latitude: 17.3833,
        longitude: 78.4011,
        category: "Historical",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Mar"
      },
      {
        name: "Ramappa Temple",
        description: "A UNESCO World Heritage Site in Mulugu, built in 1213 AD, featuring incredible floating brick engineering and detailed basalt carvings.",
        latitude: 18.2612,
        longitude: 79.9433,
        category: "Spiritual",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Ananthagiri Hills",
        description: "The birthplace of Musi river, offering beautiful forests, scenic views, and seasonal trekking trails close to Hyderabad.",
        latitude: 17.3512,
        longitude: 77.8681,
        category: "Nature",
        budget: 2200,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Oct"
      },
      {
        name: "Kuntala Waterfalls",
        description: "The highest waterfall in Telangana, cascading from a height of 147 feet, nested deep inside the Sahyadri mountain range forests.",
        latitude: 19.3331,
        longitude: 78.6948,
        category: "Nature",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Nov"
      },
      {
        name: "Thousand Pillar Temple",
        description: "A historic star-shaped Kakatiya temple in Hanamkonda dedicated to Shiva, Vishnu, and Surya, containing 1000 richly carved pillars.",
        latitude: 18.0062,
        longitude: 79.5762,
        category: "Spiritual",
        budget: 700,
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Warangal Fort",
        description: "Famous for its massive ornamental stone gateways (Kakatiya Kala Thoranam) and historical ruins of the Kakatiya dynasty empire.",
        latitude: 17.9575,
        longitude: 79.6150,
        category: "Historical",
        budget: 600,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Nagarjuna Sagar Dam & Island",
        description: "One of the world's largest masonry dams, with a boat ride to Nagarjunakonda, a Buddhist museum island in the reservoir.",
        latitude: 16.5861,
        longitude: 79.3121,
        category: "Adventure",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Feb"
      },
      {
        name: "Laknavaram Lake & Hanging Bridge",
        description: "A beautiful lake surrounded by green hills, featuring a popular 160-meter suspension bridge connecting lakeside islands.",
        latitude: 18.1500,
        longitude: 80.0833,
        category: "Adventure",
        budget: 1700,
        imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Dec"
      },
      {
        name: "Birla Mandir",
        description: "A beautiful temple constructed of pure white Rajasthani marble, situated on a high hillock overlooking Hussain Sagar Lake.",
        latitude: 17.4062,
        longitude: 78.4690,
        category: "Spiritual",
        budget: 300,
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Hussain Sagar Lake & Buddha Statue",
        description: "A large heart-shaped lake built in 1563, featuring a monolithic 18-meter high statue of Gautama Buddha at its center.",
        latitude: 17.4239,
        longitude: 78.4738,
        category: "Beach", // Classifying as waterbody/beach for this system's category matching
        budget: 500,
        imageUrl: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      }
    ]
  },
  {
    name: "Goa",
    description: "Sun, sand, spices, and historic churches. A unique blend of Portuguese and Indian culture on the Arabian Sea.",
    attractions: [
      {
        name: "Baga & Calangute Beaches",
        description: "The heartbeat of North Goa, offering massive stretches of sand, water sports, beach shacks, and active nightlife options.",
        latitude: 15.5539,
        longitude: 73.7550,
        category: "Beach",
        budget: 2500,
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Basilica of Bom Jesus",
        description: "A UNESCO World Heritage site in Old Goa, containing the mortal remains of St. Francis Xavier, featuring baroque architecture.",
        latitude: 15.5008,
        longitude: 73.9116,
        category: "Historical",
        budget: 500,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Dudhsagar Waterfalls",
        description: "A magnificent four-tiered waterfall on the Mandovi River, looking like a cascade of milk running down the mountain side.",
        latitude: 15.3125,
        longitude: 74.3138,
        category: "Nature",
        budget: 2200,
        imageUrl: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - May"
      },
      {
        name: "Fort Aguada",
        description: "A well-preserved 17th-century Portuguese fort and lighthouse overlooking the Sinquerim beach and the Arabian Sea.",
        latitude: 15.4925,
        longitude: 73.7739,
        category: "Historical",
        budget: 600,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Palolem Beach",
        description: "A scenic crescent-shaped beach in South Goa, known for its calm water, silent discos, and coconut palm fringe.",
        latitude: 15.0100,
        longitude: 74.0250,
        category: "Beach",
        budget: 2800,
        imageUrl: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Anjuna Flea Market & Beach",
        description: "Famous for its rocky shores, hippy past, and weekly flea markets offering local handicrafts, spices, and clothing.",
        latitude: 15.5786,
        longitude: 73.7431,
        category: "Adventure",
        budget: 2000,
        imageUrl: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Mangueshi Temple",
        description: "A 450-year-old temple dedicated to Lord Manguesh (an incarnation of Shiva), featuring a beautiful deepastambha lamp tower.",
        latitude: 15.4439,
        longitude: 73.9681,
        category: "Spiritual",
        budget: 600,
        imageUrl: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Grand Island Scuba Diving",
        description: "Located off the coast of Vasco da Gama, the island is the premium spot for scuba diving and marine coral viewing in Goa.",
        latitude: 15.3501,
        longitude: 73.7667,
        category: "Adventure",
        budget: 4500,
        imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - May"
      },
      {
        name: "Sahakari Spice Farm",
        description: "Explore organic farms of vanilla, cardamom, and nutmeg. Enjoy a traditional Goan buffet lunch and watch elephant wash activities.",
        latitude: 15.4293,
        longitude: 74.0205,
        category: "Nature",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Chapora Fort",
        description: "A historic hilltop fortification famous for its spectacular sunset views of Vagator Beach and its feature in Bollywood cult films.",
        latitude: 15.6063,
        longitude: 73.7360,
        category: "Historical",
        budget: 500,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Arambol Sweet Water Lake",
        description: "A freshwater lagoon situated close to the sea, fed by natural hot springs and surrounded by green hills.",
        latitude: 15.6881,
        longitude: 73.7025,
        category: "Nature",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      }
    ]
  },
  {
    name: "Rajasthan",
    description: "The land of kings. Home to spectacular desert landscapes, massive forts, and colorful heritage palaces.",
    attractions: [
      {
        name: "Hawa Mahal",
        description: "The Palace of Winds in Jaipur, constructed in 1799 with 953 small jharokha windows built for royal ladies to view city streets.",
        latitude: 26.9239,
        longitude: 75.8267,
        category: "Historical",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1477587458883-471a5ed08ff4?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Amber Palace",
        description: "A majestic fort located on a hill in Amer, featuring artistic Hindu elements, built of yellow and pink sandstone and white marble.",
        latitude: 26.9854,
        longitude: 75.8513,
        category: "Historical",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Udaipur Lake Palace",
        description: "A gorgeous white-marble summer palace situated in the middle of Lake Pichola, giving the illusion of floating on water.",
        latitude: 24.5756,
        longitude: 73.6800,
        category: "Nature",
        budget: 5000,
        imageUrl: "https://images.unsplash.com/photo-1562979314-bee7453e911c?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Mehrangarh Fort",
        description: "One of the largest forts in India, standing 400 feet above Jodhpur. Features massive thick walls and beautiful decorated palace courtyards.",
        latitude: 26.2978,
        longitude: 73.0189,
        category: "Historical",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Jaisalmer Desert Dunes Safari",
        description: "Ride camels and camp overnight under the starry sky in the Sam Sand Dunes of the Thar Desert, experiencing folk dances and music.",
        latitude: 26.9012,
        longitude: 70.9081,
        category: "Adventure",
        budget: 3500,
        imageUrl: "https://images.unsplash.com/photo-1454179083322-198bb4daae41?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Pushkar Brahma Temple & Lake",
        description: "One of the very few existing temples dedicated to the Hindu creator god Brahma, centered around a sacred lake with 52 ghats.",
        latitude: 26.4883,
        longitude: 74.5510,
        category: "Spiritual",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Ranthambore Tiger Safari",
        description: "One of the biggest national parks in Northern India, historic ruins of forts within the park, and famous for its diurnal Bengal tigers.",
        latitude: 25.9922,
        longitude: 76.4011,
        category: "Adventure",
        budget: 4000,
        imageUrl: "https://images.unsplash.com/photo-1602491453979-04de48566c28?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Apr"
      },
      {
        name: "Dilwara Jain Temples",
        description: "A group of marble temples located near Mount Abu, world-famous for their extraordinarily detailed ornamental carvings.",
        latitude: 24.6001,
        longitude: 72.7222,
        category: "Spiritual",
        budget: 800,
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Feb"
      },
      {
        name: "Chittorgarh Fort",
        description: "The largest fort in India, spanning over 700 acres, containing ancient towers like Vijay Stambha and Kirti Stambha.",
        latitude: 24.8879,
        longitude: 74.6450,
        category: "Historical",
        budget: 900,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Mount Abu Hill Station",
        description: "The only hill station in Rajasthan, sitting in the Aravalli range, centered around Nakki Lake, offering cool evening breezes.",
        latitude: 24.5925,
        longitude: 72.7156,
        category: "Nature",
        budget: 2500,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - May"
      },
      {
        name: "Jaisalmer Fort",
        description: "A massive golden sandstone fort rising from the Thar Desert. It is a living fort, with a quarter of the city's population residing inside.",
        latitude: 26.9124,
        longitude: 70.9126,
        category: "Historical",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      }
    ]
  },
  {
    name: "Maharashtra",
    description: "Features ancient rock cave monuments, hill retreats like Lonavala, and the commercial metropolis of Mumbai.",
    attractions: [
      {
        name: "Ajanta Caves",
        description: "A series of 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE, featuring world-famous ancient paintings and frescoes.",
        latitude: 20.5522,
        longitude: 75.7001,
        category: "Historical",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Mar"
      },
      {
        name: "Ellora Caves",
        description: "A monumental temple cave complex, featuring the monolithic Kailash Temple - the largest single rock-cut temple excavation in the world.",
        latitude: 20.0264,
        longitude: 75.1772,
        category: "Historical",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1600100397608-f010e527fcbf?auto=format&fit=crop&w=800&q=80",
        bestTime: "Nov - Mar"
      },
      {
        name: "Lonavala-Khandala Valley",
        description: "Popular mist-draped hill twin towns close to Mumbai, famous for beautiful viewpoints, Bhaja caves, and sweet chikki candies.",
        latitude: 18.7541,
        longitude: 73.4024,
        category: "Nature",
        budget: 2800,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jul - Oct"
      },
      {
        name: "Mahabaleshwar Plateau",
        description: "A beautiful hill resort in the Western Ghats range, famous for its sweet strawberry farms, viewpoints, and Venna Lake.",
        latitude: 17.9237,
        longitude: 73.6586,
        category: "Nature",
        budget: 3200,
        imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Jun"
      },
      {
        name: "Gateway of India",
        description: "An iconic arch-monument built in the early 20th century in Mumbai, overlooking the Arabian Sea, adjacent to Taj Palace.",
        latitude: 18.9220,
        longitude: 72.8347,
        category: "Historical",
        budget: 600,
        imageUrl: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Shirdi Sai Baba Temple",
        description: "One of the most active pilgrimage centers in India, dedicated to the revered spiritual saint Sai Baba of Shirdi.",
        latitude: 19.7667,
        longitude: 74.4833,
        category: "Spiritual",
        budget: 1500,
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
        bestTime: "Year-Round"
      },
      {
        name: "Tadoba-Andhari Tiger Reserve",
        description: "The oldest and largest national park in Maharashtra, containing a rich diversity of wildlife and high frequency of tiger sightings.",
        latitude: 20.2123,
        longitude: 79.3038,
        category: "Adventure",
        budget: 4500,
        imageUrl: "https://images.unsplash.com/photo-1602491453979-04de48566c28?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Jun"
      },
      {
        name: "Kaas Flower Plateau",
        description: "Often called the Valley of Flowers of Maharashtra, a UNESCO World Heritage site known for endemic seasonal wildflower carpets.",
        latitude: 17.7208,
        longitude: 73.8239,
        category: "Nature",
        budget: 1000,
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        bestTime: "Sep - Oct"
      },
      {
        name: "Murud Janjira Sea Fort",
        description: "An unconquered 15th-century island fortress located off the coastal town of Murud, surrounded completely by the sea.",
        latitude: 18.2981,
        longitude: 72.9628,
        category: "Historical",
        budget: 1200,
        imageUrl: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Harihareshwar Temple & Beach",
        description: "Known as Dev-Ghar (House of God), bordered by four hills and the Arabian Sea, featuring a historic temple and quiet rocky beaches.",
        latitude: 17.9892,
        longitude: 73.0189,
        category: "Beach",
        budget: 1800,
        imageUrl: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=800&q=80",
        bestTime: "Oct - Mar"
      },
      {
        name: "Kundalika River White Water Rafting",
        description: "A popular white water rafting spot at Kolad, fed by excess waters released from the local hydroelectric dams.",
        latitude: 18.4481,
        longitude: 73.2130,
        category: "Adventure",
        budget: 3500,
        imageUrl: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80",
        bestTime: "Jun - Sep"
      }
    ]
  }
];

async function main() {
  console.log('Clearing old data from database...');
  await prisma.itineraryAttraction.deleteMany({});
  await prisma.itinerary.deleteMany({});
  await prisma.attraction.deleteMany({});
  await prisma.state.deleteMany({});

  console.log('Seeding states and attractions...');
  for (const s of statesData) {
    const createdState = await prisma.state.create({
      data: {
        name: s.name,
        description: s.description
      }
    });

    const attractionsData = s.attractions.map(attr => ({
      ...attr,
      stateId: createdState.id
    }));

    await prisma.attraction.createMany({
      data: attractionsData
    });

    console.log(`Seeded State: ${s.name} with ${s.attractions.length} attractions.`);
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
