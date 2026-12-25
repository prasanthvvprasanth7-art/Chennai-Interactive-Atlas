
import { Place } from "@/types/place";

export const places: Place[] = [
  // BEACHES
  {
    id: "marina-beach",
    name: "Marina Beach",
    category: "Beaches",
    latitude: 13.0500,
    longitude: 80.2824,
    area: "Triplicane",
    description: "Chennai's iconic urban beach along the Bay of Bengal.",
    story: "Marina is a major public gathering place known for its long coastline, promenade and historic surroundings.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Marina_beach_Chennai.jpg/960px-Marina_beach_Chennai.jpg"
  },
  {
    id: "elliots-beach",
    name: "Elliot's Beach",
    category: "Beaches",
    latitude: 12.9992,
    longitude: 80.2707,
    area: "Besant Nagar",
    description: "A popular coastal destination in south Chennai.",
    story: "Also known as Besant Nagar Beach, it is a favourite place for evening walks and seaside gatherings.",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/52/Elliots_Beach_at_Besant_Nagar%2C_Chennai.JPG?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "thiruvanmiyur-beach",
    name: "Thiruvanmiyur Beach",
    category: "Beaches",
    latitude: 12.9825,
    longitude: 80.2695,
    area: "Thiruvanmiyur",
    description: "A coastal stretch in south Chennai.",
    story: "The beach is part of the city's southern coastline and is visited by local residents.",
    image: "https://videocdn.cdnpk.net/videos/c7c59472-5242-5832-a36f-205fecb44032/horizontal/thumbnails/large.jpg?semt=ais_hybrid&item_id=9160928&w=740&q=80"
  },
  {
    id: "palavakkam-beach",
    name: "Palavakkam Beach",
    category: "Beaches",
    latitude: 12.9615,
    longitude: 80.2590,
    area: "Palavakkam",
    description: "A neighbourhood beach along the East Coast Road.",
    story: "Palavakkam forms part of Chennai's southern coastal neighbourhoods.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/d3/a5/88/common-use-of-the-beach.jpg?w=900&h=500&s=1"
  },

  // RELIGIOUS PLACES
  {
    id: "kapaleeshwarar-temple",
    name: "Kapaleeshwarar Temple",
    category: "Religious",
    latitude: 13.0338,
    longitude: 80.2697,
    area: "Mylapore",
    description: "A historic Shiva temple known for Dravidian architecture.",
    story: "Kapaleeshwarar Temple is one of the most recognisable religious and cultural landmarks of Mylapore.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/99/Kapaleeswarar1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original"
  },
  {
    id: "parthasarathy-temple",
    name: "Parthasarathy Temple",
    category: "Religious",
    latitude: 13.0550,
    longitude: 80.2770,
    area: "Triplicane",
    description: "An ancient Vishnu temple in Triplicane.",
    story: "The temple is an important Vaishnavite pilgrimage centre and a major part of Chennai's religious heritage.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Tiruvallikeni1.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
  },
  {
    id: "vadapalani-murugan-temple",
    name: "Vadapalani Murugan Temple",
    category: "Religious",
    latitude: 13.0520,
    longitude: 80.2120,
    area: "Vadapalani",
    description: "A well-known Murugan temple in western Chennai.",
    story: "The temple attracts devotees throughout the year and is especially associated with Murugan worship.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/f6/6a/b2/aerial-view.jpg?w=900&h=-1&s=1"
  },
  {
    id: "ashtalakshmi-temple",
    name: "Ashtalakshmi Temple",
    category: "Religious",
    latitude: 12.9990,
    longitude: 80.2710,
    area: "Besant Nagar",
    description: "A temple dedicated to the eight forms of Goddess Lakshmi.",
    story: "Located near Elliot's Beach, this temple is a notable religious landmark in Besant Nagar.",
    image: "https://www.tamilnadutourism.com/uploads/attractions/banners/ae88a81f-3859-48cc-ab70-b86341a6c913.webp"
  },
  {
    id: "marundeeswarar-temple",
    name: "Marundeeswarar Temple",
    category: "Religious",
    latitude: 12.9820,
    longitude: 80.2590,
    area: "Thiruvanmiyur",
    description: "A historic Shiva temple in south Chennai.",
    story: "The temple is recognised for its Dravidian architecture and longstanding religious traditions.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/75/18/91/marundeeswarar-temple.jpg?w=900&h=-1&s=1"
  },
  {
    id: "santhome-basilica",
    name: "Santhome Cathedral Basilica",
    category: "Religious",
    latitude: 13.0335,
    longitude: 80.2785,
    area: "Santhome",
    description: "A prominent neo-Gothic Catholic basilica near Marina.",
    story: "The basilica is associated with the tradition of Saint Thomas and is an important Christian pilgrimage site.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Santhome_spire_and_church_sideview.jpg/960px-Santhome_spire_and_church_sideview.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: "annai-velankanni-church",
    name: "Annai Velankanni Shrine",
    category: "Religious",
    latitude: 12.9490,
    longitude: 80.2560,
    area: "Besant Nagar",
    description: "A well-known Catholic shrine in south Chennai.",
    story: "The shrine is an important place of worship and pilgrimage for the local community.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_LrClKr6PPUh3wrjG0wnMiZXcqCaa7CECxj3G0vD3bA&s"
  },

  // HERITAGE
  {
    id: "fort-st-george",
    name: "Fort St. George",
    category: "Heritage",
    latitude: 13.0797,
    longitude: 80.2870,
    area: "George Town",
    description: "A historic fort established by the British East India Company.",
    story: "Founded in 1644, Fort St. George is central to the colonial history of Madras.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Fort_St._George%2C_Chennai_2.jpg/960px-Fort_St._George%2C_Chennai_2.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: "vivekananda-house",
    name: "Vivekananda House",
    category: "Heritage",
    latitude: 13.0470,
    longitude: 80.2770,
    area: "Triplicane",
    description: "A historic building associated with Swami Vivekananda.",
    story: "Also known as Vivekanandar Illam, it preserves exhibits about Vivekananda and his legacy.",
    image: "https://vivekanandahouse.org/Slider%20images/Vivekananda_House1.jpg"
  },
  {
    id: "valluvar-kottam",
    name: "Valluvar Kottam",
    category: "Heritage",
    latitude: 13.0520,
    longitude: 80.2420,
    area: "Nungambakkam",
    description: "A monument dedicated to Tamil poet Thiruvalluvar.",
    story: "The monument celebrates the author of the Thirukkural and Tamil literary heritage.",
    image: "https://www.tamilnadutourism.com/uploads/attractions/banners/a1e590cc-c0b5-4462-84c9-bffe5d7e4abc.jpg"
  },
  {
    id: "senate-house",
    name: "Senate House",
    category: "Heritage",
    latitude: 13.0645,
    longitude: 80.2830,
    area: "University of Madras",
    description: "A historic Indo-Saracenic building near Marina Beach.",
    story: "Senate House is an important architectural landmark within the University of Madras campus.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRT132yrxyxReLove0W0VdNvL7MNS_MmHTGmpppsHir4DrVSGSESuOZnU&s=10"
  },
  {
    id: "chepauk-palace",
    name: "Chepauk Palace",
    category: "Heritage",
    latitude: 13.0630,
    longitude: 80.2830,
    area: "Chepauk",
    description: "A historic palace associated with the Nawabs of Arcot.",
    story: "Chepauk Palace is an important example of historic architecture in Chennai.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsR_iwIWJlwxW7_GLZelNVpRnP2PGJ6Me07--XQO7TuA&s=10"
  },
  {
    id: "ripon-building",
    name: "Ripon Building",
    category: "Heritage",
    latitude: 13.0827,
    longitude: 80.2755,
    area: "Park Town",
    description: "A landmark white municipal building in central Chennai.",
    story: "The building is associated with the Greater Chennai Corporation and is known for its colonial architecture.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Ripon_Building_aerial_view.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "madras-high-court",
    name: "Madras High Court",
    category: "Heritage",
    latitude: 13.0870,
    longitude: 80.2870,
    area: "George Town",
    description: "A major judicial complex with distinctive Indo-Saracenic architecture.",
    story: "The High Court is one of Chennai's prominent architectural and institutional landmarks.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Chennai_High_Court.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "st-marys-church",
    name: "St. Mary's Church",
    category: "Heritage",
    latitude: 13.0800,
    longitude: 80.2880,
    area: "Fort St. George",
    description: "A historic Anglican church within Fort St. George.",
    story: "St. Mary's Church is an important surviving heritage building within the historic fort complex.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEAHJ86H9APk42Ussb1OkWHF8pYEclCMK-uZonTJ345w&s=10"
  },

  // PARKS & NATURE
  {
    id: "guindy-national-park",
    name: "Guindy National Park",
    category: "Parks & Nature",
    latitude: 13.0067,
    longitude: 80.2206,
    area: "Guindy",
    description: "An urban national park with woodland habitats and wildlife.",
    story: "Guindy National Park is a protected green space within metropolitan Chennai.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Guindy_national_park.jpg/960px-Guindy_national_park.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: "semmozhi-poonga",
    name: "Semmozhi Poonga",
    category: "Parks & Nature",
    latitude: 13.0569,
    longitude: 80.2495,
    area: "Teynampet",
    description: "A botanical garden in central Chennai.",
    story: "The garden provides landscaped green space in the heart of the city.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/7e/1c/93/semmozhi-poonga-literally.jpg?w=600&h=-1&s=1"
  },
  {
    id: "adyar-eco-park",
    name: "Adyar Eco Park",
    category: "Parks & Nature",
    latitude: 13.0060,
    longitude: 80.2580,
    area: "Adyar",
    description: "A restored urban ecological area associated with the Adyar estuary.",
    story: "The eco park highlights the importance of urban wetlands and coastal ecosystems.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Adyar_Poonga_front.jpg/960px-Adyar_Poonga_front.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: "anna-nagar-tower-park",
    name: "Anna Nagar Tower Park",
    category: "Parks & Nature",
    latitude: 13.0850,
    longitude: 80.2100,
    area: "Anna Nagar",
    description: "A major neighbourhood park with a distinctive observation tower.",
    story: "The park is a popular recreational space in the Anna Nagar neighbourhood.",
    image: "https://pbs.twimg.com/media/E443IyFVgAg8Fwf?format=jpg&name=large"
  },
  {
    id: "chetpet-eco-park",
    name: "Chetpet Eco Park",
    category: "Parks & Nature",
    latitude: 13.0710,
    longitude: 80.2420,
    area: "Chetpet",
    description: "An urban recreational park surrounding Chetpet Lake.",
    story: "The park provides a lakeside recreation area in central Chennai.",
    image: "https://media-cdn.tripadvisor.com/media/photo-s/14/f7/5e/7f/entry-to-chetpet-eco.jpg"
  },
  {
    id: "guindy-snake-park",
    name: "Chennai Snake Park",
    category: "Parks & Nature",
    latitude: 13.0000,
    longitude: 80.2400,
    area: "Guindy",
    description: "A conservation and education centre focused on reptiles.",
    story: "The centre supports public education about reptiles and wildlife conservation.",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/guindy-national-park-chennai-tamil-nadu-2-attr-hero?qlt=82&ts=1726654965231"
  },

  // MUSEUMS
  {
    id: "government-museum",
    name: "Government Museum",
    category: "Museums",
    latitude: 13.0700,
    longitude: 80.2570,
    area: "Egmore",
    description: "A major museum with archaeology, art and natural history collections.",
    story: "Established in 1851, the museum is an important cultural institution in Chennai.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/66/Madras_museum_theatre_in_October_2007.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "fort-museum",
    name: "Fort Museum",
    category: "Museums",
    latitude: 13.0790,
    longitude: 80.2870,
    area: "Fort St. George",
    description: "A museum documenting the history of Fort St. George and colonial Madras.",
    story: "Its collections include historical objects and records associated with the East India Company period.",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/fort-museum-chennai-tamil-nadu-attr-about?qlt=82&ts=1742170636125"
  },
  {
    id: "connemara-library",
    name: "Connemara Public Library",
    category: "Museums",
    latitude: 13.0695,
    longitude: 80.2565,
    area: "Egmore",
    description: "A historic public library and important knowledge centre.",
    story: "The library is part of Chennai's Government Museum cultural complex.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Connemara_Public_Library.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "national-art-gallery",
    name: "National Art Gallery",
    category: "Museums",
    latitude: 13.0690,
    longitude: 80.2560,
    area: "Egmore",
    description: "An art gallery within the Government Museum campus.",
    story: "The gallery is known for its historic architecture and Indian art collections.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/69/Chennai_National_Art_Gallery.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "regional-rail-museum",
    name: "Regional Rail Museum",
    category: "Museums",
    latitude: 13.0810,
    longitude: 80.2530,
    area: "Perambur",
    description: "A railway museum showcasing India's railway heritage.",
    story: "The museum features railway exhibits, locomotives and historical displays.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/c1/6e/93/the-new-selfie-wall-at.jpg?w=1200&h=-1&s=1"
  },

  // SCIENCE & LEARNING
  {
    id: "birla-planetarium",
    name: "Birla Planetarium",
    category: "Science & Learning",
    latitude: 13.0068,
    longitude: 80.2405,
    area: "Kotturpuram",
    description: "A science centre known for astronomy presentations and exhibits.",
    story: "The planetarium is part of the Periyar Science and Technology Centre campus.",
    image: "https://chennaitourism.travel/images/places-to-visit/headers/birla-planetarium-chennai-tourism-entry-fee-timings-holidays-reviews-header.jpg"
  },
  {
    id: "periyar-science-centre",
    name: "Periyar Science and Technology Centre",
    category: "Science & Learning",
    latitude: 13.0060,
    longitude: 80.2400,
    area: "Kotturpuram",
    description: "A science education campus with interactive exhibits.",
    story: "The centre encourages science learning through exhibitions and educational activities.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Periyar_Science_and_Technology_Centre_and_Birla_Planetarium%2C_Chennai_44.jpg/960px-Periyar_Science_and_Technology_Centre_and_Birla_Planetarium%2C_Chennai_44.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20160924165420"
  },

  // MEMORIALS & LANDMARKS
  {
    id: "mgr-memorial",
    name: "MGR Memorial",
    category: "Memorials & Landmarks",
    latitude: 13.0640,
    longitude: 80.2840,
    area: "Marina Beach",
    description: "A memorial dedicated to former Tamil Nadu Chief Minister M. G. Ramachandran.",
    story: "The memorial is an important part of Chennai's Marina seafront and political history.",
    image: "https://www.shutterstock.com/image-photo/chennai-tamil-nadu-india-23-260nw-2480028105.jpg"
  },
  {
    id: "jayalalithaa-memorial",
    name: "Amma Memorial",
    category: "Memorials & Landmarks",
    latitude: 13.0645,
    longitude: 80.2845,
    area: "Marina Beach",
    description: "A memorial dedicated to former Chief Minister J. Jayalalithaa.",
    story: "The memorial is located along the Marina seafront near the MGR Memorial.",
    image: "https://cf-images.assettype.com/tnm/import/sites/default/files/AMMA_Memorial.jpeg?w=1200&h=900&auto=format%2Ccompress&fit=max&enlarge=true"
  },
  {
    id: "chennai-lighthouse",
    name: "Chennai Lighthouse",
    category: "Memorials & Landmarks",
    latitude: 13.0350,
    longitude: 80.2780,
    area: "Marina Beach",
    description: "A prominent lighthouse overlooking the Bay of Bengal.",
    story: "The lighthouse is a recognisable landmark along Chennai's Marina coastline.",
    image: "https://lighthouse.nic.in/sites/default/files/styles/large/public/2025-06/home-slide-1-Chennai.png.webp?itok=xq9W_D6Q"
  },
  {
    id: "victory-war-memorial",
    name: "Victory War Memorial",
    category: "Memorials & Landmarks",
    latitude: 13.0750,
    longitude: 80.2890,
    area: "Island Grounds",
    description: "A historic memorial commemorating military service.",
    story: "The memorial is located near the entrance to the historic Fort St. George area.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/96/Chennai_Victory_War_Memorial.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: "gandhi-mandapam",
    name: "Gandhi Mandapam",
    category: "Memorials & Landmarks",
    latitude: 13.0060,
    longitude: 80.2410,
    area: "Guindy",
    description: "A memorial complex dedicated to Mahatma Gandhi.",
    story: "The memorial is part of the group of public memorials in the Guindy area.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Gandhi_Mandapam%2C_Chennai.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  },

  // MARKETS & SHOPPING
  {
    id: "pondy-bazaar",
    name: "Pondy Bazaar",
    category: "Markets & Shopping",
    latitude: 13.0410,
    longitude: 80.2330,
    area: "T. Nagar",
    description: "A busy shopping district in the heart of T. Nagar.",
    story: "Pondy Bazaar is known for retail shops, street shopping and commercial activity.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/35/8d/94/early-morning.jpg?w=1100&h=1100&s=1"
  },
  {
    id: "ranganathan-street",
    name: "Ranganathan Street",
    category: "Markets & Shopping",
    latitude: 13.0390,
    longitude: 80.2340,
    area: "T. Nagar",
    description: "One of Chennai's best-known busy shopping streets.",
    story: "The street is famous for its dense retail activity, textiles and festive shopping.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/TNagar_Ranganathan_Street.JPG/500px-TNagar_Ranganathan_Street.JPG?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
  },
  {
    id: "burma-bazaar",
    name: "Burma Bazaar",
    category: "Markets & Shopping",
    latitude: 13.0880,
    longitude: 80.2890,
    area: "George Town",
    description: "A historic commercial market area in north Chennai.",
    story: "Burma Bazaar is associated with Chennai's long-standing informal and retail trading culture.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/e3/7d/e3/burma-bazaar.jpg?w=1200&h=-1&s=1"
  }
];
