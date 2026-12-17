/* ==========================================================================
   PROPERTY DATA — add, edit or remove properties here.
   --------------------------------------------------------------------------
   Every property uses the same shape:
     id, title, status ("Sale" | "Rent"), type, price, location, address,
     beds, baths, area (sqft), floor, facing, parking, furnished, yearBuilt,
     images[], features[], description, mapQuery, featured, listedAt
   Images live in the PHOTOS library below. Every URL is a free-to-use
   Unsplash or Pexels photograph; the full list is in assets/CREDITS.md.
   To use your own photos, replace the URL with a local path such as
   "/assets/img/my-photo.jpg".
   ========================================================================== */

const PHOTOS = {
  /* interiors */
  loungeLuxe: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
  loungeTerra: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1400",
  loungeSoft: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80",
  loungeBeige: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
  loungeBold: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80",
  loungeCream: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80",
  loungePlants: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
  loungeGreen: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=80",
  loungeNeutral: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
  livingClassic: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80",
  livingWhite: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1400",
  apartmentBright: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1400",
  apartmentAiry: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1400",
  apartmentMinimal: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
  bedroomDark: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
  kitchenBright: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
  kitchenIsland: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=80",

  /* houses & villas */
  houseModern: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
  whiteVillaPool: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
  houseGlassPool: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1400&q=80",
  poolNight: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
  houseLawn: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80",
  houseBrick: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400",
  housePorch: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1400",
  houseCottage: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1400",
  houseGabled: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80",
  houseDusk: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1400",
  buildingModern: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1400",
  cityTower: "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1400",

  /* land */
  fieldSunset: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
  hills: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
  forest: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80",
  suburbAerial: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=1400",

  /* commercial */
  towersUp: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
  officeEmpty: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
  officeGlass: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
  officeChairs: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
  officeGrey: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80"
};

const PROPERTIES = [
  {
    id: "gulshan-2-luxe-apartment",
    title: "Luxe 3-Bedroom Apartment in Gulshan 2",
    status: "Sale",
    type: "Apartment",
    price: 32500000,
    location: "Gulshan 2, Dhaka",
    address: "Road 53, Gulshan 2, Dhaka 1212",
    beds: 3,
    baths: 4,
    area: 2400,
    floor: "8th of 12",
    facing: "South-East",
    parking: true,
    furnished: true,
    yearBuilt: 2019,
    images: [
      PHOTOS.loungeLuxe,
      PHOTOS.loungeTerra,
      PHOTOS.loungeSoft,
      PHOTOS.loungeBeige,
      PHOTOS.kitchenBright
    ],
    features: [
      "2 dedicated parking spaces",
      "24/7 security & CCTV",
      "High-speed passenger lift",
      "Standby generator",
      "Gas line & rooftop garden",
      "Concealed central AC",
      "Imported sanitary fittings",
      "Community gym & lounge"
    ],
    description:
      "A calm, light-filled residence on a quiet tree-lined road in Gulshan 2. The open living and dining space flows onto a wide south-east balcony, while the bedrooms are tucked away for privacy. The building offers a rooftop garden, a small gym and full-time concierge service, with embassies, cafés and Gulshan Lake Park within walking distance.",
    mapQuery: "Gulshan 2, Dhaka, Bangladesh",
    featured: true,
    listedAt: "2026-11-09"
  },
  {
    id: "banani-rent-apartment",
    title: "Designer 3-Bed Apartment for Rent in Banani",
    status: "Rent",
    type: "Apartment",
    price: 95000,
    location: "Banani, Dhaka",
    address: "Road 11, Banani, Dhaka 1213",
    beds: 3,
    baths: 3,
    area: 1800,
    floor: "5th of 9",
    facing: "North",
    parking: true,
    furnished: true,
    yearBuilt: 2020,
    images: [
      PHOTOS.loungeBold,
      PHOTOS.apartmentBright,
      PHOTOS.apartmentAiry,
      PHOTOS.loungeCream
    ],
    features: [
      "Fully furnished with designer pieces",
      "Lift & 24/7 guard",
      "Generator backup",
      "Balcony with city view",
      "Built-in wardrobes",
      "Modular kitchen with appliances",
      "Piped gas",
      "Pet friendly"
    ],
    description:
      "Move-in ready and thoughtfully furnished, this apartment sits two minutes from Banani's café strip and a short drive from Gulshan. The living room opens to a north-facing balcony that stays cool through the afternoon, and the kitchen comes fully equipped. Ideal for a family or a relocating corporate tenant.",
    mapQuery: "Banani, Dhaka, Bangladesh",
    featured: true,
    listedAt: "2026-11-12"
  },
  {
    id: "bashundhara-duplex-villa",
    title: "Contemporary 5-Bed Duplex Villa in Bashundhara",
    status: "Sale",
    type: "House",
    price: 48000000,
    location: "Bashundhara R/A, Dhaka",
    address: "Block C, Bashundhara Residential Area, Dhaka 1229",
    beds: 5,
    baths: 5,
    area: 4200,
    floor: "2 storeys",
    facing: "West",
    parking: true,
    furnished: false,
    yearBuilt: 2016,
    images: [
      PHOTOS.houseModern,
      PHOTOS.houseLawn,
      PHOTOS.whiteVillaPool,
      PHOTOS.loungeSoft
    ],
    features: [
      "Private driveway for 2 cars",
      "Landscaped front garden",
      "Double-height living room",
      "Servant quarters",
      "Rooftop terrace",
      "Solar water heating",
      "Wide 40 ft road access",
      "Close to International School Dhaka"
    ],
    description:
      "A generous duplex on a quiet block in Bashundhara, built around a double-height living room and a private garden. Five bedrooms are spread across two floors, with a separate servant quarter and a rooftop terrace that catches the evening breeze. The house is on a wide 40 ft road with easy access to Pragati Sarani and ISD.",
    mapQuery: "Bashundhara Residential Area, Dhaka, Bangladesh",
    featured: true,
    listedAt: "2026-10-28"
  },
  {
    id: "uttara-sector-7-family-apartment",
    title: "Family Apartment Near Uttara Sector 7 Park",
    status: "Rent",
    type: "Apartment",
    price: 45000,
    location: "Uttara Sector 7, Dhaka",
    address: "Road 12, Sector 7, Uttara, Dhaka 1230",
    beds: 2,
    baths: 2,
    area: 1250,
    floor: "3rd of 6",
    facing: "East",
    parking: true,
    furnished: false,
    yearBuilt: 2018,
    images: [
      PHOTOS.livingClassic,
      PHOTOS.livingWhite,
      PHOTOS.loungeBeige,
      PHOTOS.kitchenIsland
    ],
    features: [
      "One covered parking space",
      "Lift & generator",
      "Secured building entrance",
      "Two balconies",
      "Piped gas",
      "Walking distance to park & school"
    ],
    description:
      "A practical, bright family home one road away from Sector 7 park. Both bedrooms have built-in wardrobes, the living room opens to an east balcony, and the building is well maintained with a lift, generator and daytime guard. Schools, a mosque and the Sector 7 market are all within a five-minute walk.",
    mapQuery: "Uttara Sector 7, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-11-05"
  },
  {
    id: "dhanmondi-27-classic-apartment",
    title: "Classic 4-Bed Apartment in Dhanmondi 27",
    status: "Sale",
    type: "Apartment",
    price: 29000000,
    location: "Dhanmondi 27, Dhaka",
    address: "Road 27, Dhanmondi, Dhaka 1209",
    beds: 4,
    baths: 4,
    area: 2800,
    floor: "4th of 8",
    facing: "South",
    parking: true,
    furnished: false,
    yearBuilt: 2010,
    images: [
      PHOTOS.loungeSoft,
      PHOTOS.loungeGreen,
      PHOTOS.bedroomDark,
      PHOTOS.kitchenBright
    ],
    features: [
      "Two parking spaces",
      "Two lifts",
      "Full building generator",
      "South-facing balcony",
      "Separate dining room",
      "Rooftop access",
      "Beside Dhanmondi Lake"
    ],
    description:
      "A well-proportioned 4-bedroom home with a separate dining room and a long south-facing balcony overlooking Dhanmondi Lake. The building has been carefully maintained and includes two lifts and a full-capacity generator. Cafés, schools and the lake walk are right outside, while the interior street stays surprisingly quiet.",
    mapQuery: "Dhanmondi 27, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-10-19"
  },
  {
    id: "purbachal-ready-plot",
    title: "Ready 5-Katha Plot in Purbachal New Town",
    status: "Sale",
    type: "Plot",
    price: 13500000,
    location: "Purbachal, Dhaka",
    address: "Sector 12, Purbachal New Town, Dhaka",
    beds: null,
    baths: null,
    area: 3600,
    katha: 5,
    floor: "—",
    facing: "South",
    parking: false,
    furnished: false,
    yearBuilt: null,
    images: [
      PHOTOS.fieldSunset,
      PHOTOS.hills,
      PHOTOS.forest,
      PHOTOS.suburbAerial
    ],
    features: [
      "Government-approved layout",
      "All utilities at the road",
      "South-facing plot",
      "40 ft approach road",
      "Clear & mutation-ready title",
      "Ready for immediate construction"
    ],
    description:
      "A flat, south-facing 5-katha plot with all utility lines already laid to the road. The boundary is clearly demarcated and the title is fully mutation-ready, so construction can begin as soon as plans are approved. The sector is developing quickly, with the Purbachal expressway link and new schools a short drive away.",
    mapQuery: "Purbachal New Town, Dhaka, Bangladesh",
    featured: true,
    listedAt: "2026-11-11"
  },
  {
    id: "motijheel-corporate-office",
    title: "Fitted Corporate Office on Motijheel C/A",
    status: "Rent",
    type: "Commercial",
    price: 180000,
    location: "Motijheel C/A, Dhaka",
    address: "Dilkusha C/A, Motijheel, Dhaka 1000",
    beds: null,
    baths: 3,
    area: 2200,
    floor: "10th of 16",
    facing: "North-West",
    parking: true,
    furnished: true,
    yearBuilt: 2015,
    images: [
      PHOTOS.officeGlass,
      PHOTOS.officeEmpty,
      PHOTOS.officeChairs,
      PHOTOS.officeGrey
    ],
    features: [
      "Fitted with 30 workstations",
      "Two cabins & board room",
      "Three washrooms",
      "Central AC & UPS backup",
      "High-speed elevators",
      "Reserved parking",
      "24/7 building access",
      "Fire-safety compliant"
    ],
    description:
      "A fully fitted 2,200 sqft office in the heart of the financial district, ready for a mid-sized team. It comes with thirty workstations, two private cabins, a board room and a pantry, plus central AC and UPS backup. The building has reserved parking and round-the-clock access for late closings.",
    mapQuery: "Motijheel Commercial Area, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-11-02"
  },
  {
    id: "mirpur-dohs-rent-apartment",
    title: "Quiet 3-Bed Apartment in Mirpur DOHS",
    status: "Rent",
    type: "Apartment",
    price: 55000,
    location: "Mirpur DOHS, Dhaka",
    address: "Avenue 3, Mirpur DOHS, Dhaka 1216",
    beds: 3,
    baths: 3,
    area: 1550,
    floor: "6th of 10",
    facing: "West",
    parking: true,
    furnished: false,
    yearBuilt: 2021,
    images: [
      PHOTOS.apartmentBright,
      PHOTOS.apartmentMinimal,
      PHOTOS.livingWhite,
      PHOTOS.livingClassic
    ],
    features: [
      "DOHS security & gated access",
      "Covered parking",
      "Lift & generator",
      "Two balconies",
      "Modern kitchen",
      "Children's play area nearby",
      "Close to Mirpur Cantonment"
    ],
    description:
      "Built in 2021 and barely lived in, this apartment sits inside the secure, gated lanes of Mirpur DOHS. The layout keeps the bedrooms separate from the living area, with two west-facing balconies and a modern kitchen. Gated security, a play area and quiet streets make it an easy choice for families.",
    mapQuery: "Mirpur DOHS, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-11-07"
  },
  {
    id: "baridhara-signature-villa",
    title: "Signature 6-Bed Villa in Baridhara Diplomatic Zone",
    status: "Sale",
    type: "House",
    price: 95000000,
    location: "Baridhara, Dhaka",
    address: "Road 5, Baridhara Diplomatic Zone, Dhaka 1212",
    beds: 6,
    baths: 6,
    area: 6000,
    floor: "3 storeys",
    facing: "South",
    parking: true,
    furnished: true,
    yearBuilt: 2014,
    images: [
      PHOTOS.whiteVillaPool,
      PHOTOS.houseGlassPool,
      PHOTOS.poolNight,
      PHOTOS.loungeTerra
    ],
    features: [
      "Private swimming pool",
      "Landscaped 6-katha garden",
      "Four-car garage",
      "Staff quarters & laundry",
      "Home lift",
      "Imported marble & hardwood",
      "Full house generator",
      "Diplomatic-zone security"
    ],
    description:
      "A statement residence on one of Baridhara's most sought-after roads, set on six kathas of landscaped grounds. The house offers six en-suite bedrooms, a private pool, a home lift and a four-car garage, with staff quarters kept discreetly separate. Security, greenery and embassy neighbours define the address.",
    mapQuery: "Baridhara Diplomatic Zone, Dhaka, Bangladesh",
    featured: true,
    listedAt: "2026-11-13"
  },
  {
    id: "gulshan-1-showroom",
    title: "Street-Level Showroom in Gulshan 1",
    status: "Sale",
    type: "Commercial",
    price: 26000000,
    location: "Gulshan 1, Dhaka",
    address: "DCC Market Road, Gulshan 1, Dhaka 1212",
    beds: null,
    baths: 2,
    area: 1500,
    floor: "Ground floor",
    facing: "South",
    parking: true,
    furnished: false,
    yearBuilt: 2012,
    images: [
      PHOTOS.officeGlass,
      PHOTOS.towersUp,
      PHOTOS.officeGrey,
      PHOTOS.officeEmpty
    ],
    features: [
      "Main-road frontage",
      "12 ft glass storefront",
      "Two washrooms",
      "Mezzanine storage",
      "Three-phase electricity",
      "Shared parking bay",
      "High footfall location"
    ],
    description:
      "A hard-to-find ground-floor showroom with twelve feet of glass frontage on a busy Gulshan 1 road. The space works well for retail, a clinic or a bank branch, with a mezzanine for storage and two washrooms at the rear. Footfall is strong throughout the day and parking is available in the shared bay.",
    mapQuery: "Gulshan 1, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-10-22"
  },
  {
    id: "mohammadpur-cozy-flat",
    title: "Cozy 2-Bed Flat in Mohammadpur",
    status: "Rent",
    type: "Apartment",
    price: 32000,
    location: "Mohammadpur, Dhaka",
    address: "Block D, Mohammadpur, Dhaka 1207",
    beds: 2,
    baths: 2,
    area: 1100,
    floor: "2nd of 5",
    facing: "East",
    parking: true,
    furnished: false,
    yearBuilt: 2017,
    images: [
      PHOTOS.loungeCream,
      PHOTOS.apartmentBright,
      PHOTOS.loungeNeutral,
      PHOTOS.livingWhite
    ],
    features: [
      "One parking space",
      "Generator backup",
      "Lift",
      "East-facing balcony",
      "Piped gas",
      "Near Mohammadpur bus stand"
    ],
    description:
      "An affordable, well-kept two-bedroom flat with a sunny east balcony and a practical layout. The building has a lift, generator backup and one parking space. Public transport, schools and the Mohammadpur market are a short walk away, making it a convenient base for a small family.",
    mapQuery: "Mohammadpur, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-10-30"
  },
  {
    id: "savar-green-plot",
    title: "3-Katha Green Plot Near Savar",
    status: "Sale",
    type: "Plot",
    price: 4200000,
    location: "Savar, Dhaka",
    address: "Bhakurta, Savar, Dhaka 1340",
    beds: null,
    baths: null,
    area: 2160,
    katha: 3,
    floor: "—",
    facing: "North",
    parking: false,
    furnished: false,
    yearBuilt: null,
    images: [
      PHOTOS.suburbAerial,
      PHOTOS.fieldSunset,
      PHOTOS.hills,
      PHOTOS.forest
    ],
    features: [
      "North-facing, level land",
      "20 ft internal road",
      "Electricity & water at plot",
      "Boundary wall on three sides",
      "Clean ownership documents",
      "Close to Dhaka–Aricha highway"
    ],
    description:
      "A level, north-facing plot in a growing residential pocket just off the Dhaka–Aricha highway. Three sides are already walled, utilities reach the plot, and the internal road is twenty feet wide. It is a straightforward buy for a weekend home or a long-term land investment.",
    mapQuery: "Savar, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-10-14"
  },
  {
    id: "banani-office-floor",
    title: "Full Office Floor in Banani",
    status: "Sale",
    type: "Commercial",
    price: 58000000,
    location: "Banani, Dhaka",
    address: "Kemal Ataturk Avenue, Banani, Dhaka 1213",
    beds: null,
    baths: 4,
    area: 3300,
    floor: "7th of 12",
    facing: "South-West",
    parking: true,
    furnished: false,
    yearBuilt: 2018,
    images: [
      PHOTOS.officeEmpty,
      PHOTOS.officeChairs,
      PHOTOS.officeGlass,
      PHOTOS.officeGrey
    ],
    features: [
      "Entire floor, 3,300 sqft",
      "Four washrooms",
      "Two reserved car parks",
      "Central AC provision",
      "100% power backup",
      "Two high-speed lifts",
      "Prime corporate address"
    ],
    description:
      "An entire seventh floor on Kemal Ataturk Avenue, offered vacant and ready for fit-out. With 3,300 sqft of column-free space, four washrooms and two reserved car parks, it suits an HQ, a law firm or a technology office. The building runs full power backup and two high-speed lifts.",
    mapQuery: "Kemal Ataturk Avenue, Banani, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-10-08"
  },
  {
    id: "uttara-sector-4-rental-house",
    title: "Spacious 4-Bed House for Rent in Uttara",
    status: "Rent",
    type: "House",
    price: 120000,
    location: "Uttara Sector 4, Dhaka",
    address: "Road 18, Sector 4, Uttara, Dhaka 1230",
    beds: 4,
    baths: 4,
    area: 2600,
    floor: "3 storeys",
    facing: "South",
    parking: true,
    furnished: true,
    yearBuilt: 2013,
    images: [
      PHOTOS.houseBrick,
      PHOTOS.housePorch,
      PHOTOS.houseCottage,
      PHOTOS.houseGabled
    ],
    features: [
      "Three-storey independent house",
      "Two-car garage",
      "Furnished throughout",
      "Rooftop garden",
      "Servant quarters",
      "Generator & solar panels",
      "Walk to Uttara Sector 4 market"
    ],
    description:
      "A fully furnished independent house over three floors, ideal for an expatriate family or a company lease. There are four bedrooms, a rooftop garden and a two-car garage, plus servant quarters and solar panels that cut the utility bill. Uttara Sector 4 market and the metro station are a short walk away.",
    mapQuery: "Uttara Sector 4, Dhaka, Bangladesh",
    featured: false,
    listedAt: "2026-11-01"
  }
];

/* ==========================================================================
   HELPERS — formatting & lookup. Used by every page.
   ========================================================================== */

function trimNumber(value) {
  return Number(value.toFixed(2)).toString();
}

function groupNumber(value) {
  return Number(value).toLocaleString("en-IN");
}

/** Human price without the period: "৳3.25 Crore", "৳42 Lakh", "৳95,000". */
function formatPrice(property) {
  const symbol = CONFIG.currency;
  if (property.status === "Rent") {
    return symbol + groupNumber(property.price);
  }
  if (property.price >= 10000000) {
    return symbol + trimNumber(property.price / 10000000) + " Crore";
  }
  if (property.price >= 100000) {
    return symbol + trimNumber(property.price / 100000) + " Lakh";
  }
  return symbol + groupNumber(property.price);
}

/** Price with "/month" appended for rentals. */
function priceLabel(property) {
  return formatPrice(property) + (property.status === "Rent" ? "/month" : "");
}

/** "2,400 sqft" or "5 Katha · 3,600 sqft" for land. */
function areaLabel(property) {
  if (property.katha) {
    return property.katha + " Katha · " + groupNumber(property.area) + " sqft";
  }
  return groupNumber(property.area) + " sqft";
}

function propertyById(id) {
  return PROPERTIES.find(function (property) {
    return property.id === id;
  });
}

function similarProperties(property, limit) {
  return PROPERTIES.filter(function (item) {
    return item.id !== property.id && item.status === property.status;
  })
    .sort(function (a, b) {
      const scoreA = (a.type === property.type ? 2 : 0) + (a.location === property.location ? 1 : 0);
      const scoreB = (b.type === property.type ? 2 : 0) + (b.location === property.location ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, limit || 3);
}

/** Reusable property card markup (used on every page). */
function propertyCardHTML(property) {
  const isSaved = typeof Shortlist !== "undefined" && Shortlist.has(property.id);
  const isNew = (Date.now() - new Date(property.listedAt).getTime()) / 86400000 <= 21;
  const meta = [];

  if (property.beds) {
    meta.push(
      '<span><i data-lucide="bed-double" aria-hidden="true"></i>' +
        property.beds +
        " Beds</span>"
    );
  }
  if (property.baths) {
    meta.push(
      '<span><i data-lucide="bath" aria-hidden="true"></i>' +
        property.baths +
        " Baths</span>"
    );
  }
  meta.push(
    '<span><i data-lucide="scan" aria-hidden="true"></i>' +
      areaLabel(property) +
      "</span>"
  );

  return (
    '<article class="property-card reveal" data-id="' +
    property.id +
    '">' +
    '<div class="card-media">' +
    '<a href="/property?id=' +
    encodeURIComponent(property.id) +
    '" aria-label="View ' +
    escapeHTML(property.title) +
    '">' +
    '<img src="' +
    property.images[0] +
    '" alt="' +
    escapeHTML(property.title) +
    '" loading="lazy" />' +
    '<span class="status-badge ' +
    (property.status === "Rent" ? "is-rent" : "is-sale") +
    '">For ' +
    property.status +
    "</span>" +
    (property.featured ? '<span class="ribbon">Featured</span>' : "") +
    (isNew && !property.featured ? '<span class="ribbon ribbon-new">New</span>' : "") +
    "</a>" +
    '<button class="fav-btn' +
    (isSaved ? " is-saved" : "") +
    '" type="button" data-fav="' +
    property.id +
    '" aria-label="' +
    (isSaved ? "Remove from shortlist" : "Add to shortlist") +
    '" aria-pressed="' +
    isSaved +
    '">' +
    '<i data-lucide="heart" aria-hidden="true"></i>' +
    "</button>" +
    "</div>" +
    '<div class="card-body">' +
    '<p class="card-type">' +
    property.type +
    " · " +
    escapeHTML(property.location) +
    "</p>" +
    '<h3 class="card-title"><a href="/property?id=' +
    encodeURIComponent(property.id) +
    '">' +
    escapeHTML(property.title) +
    "</a></h3>" +
    '<p class="card-loc"><i data-lucide="map-pin" aria-hidden="true"></i>' +
    escapeHTML(property.address) +
    "</p>" +
    '<div class="card-meta">' +
    meta.join("") +
    "</div>" +
    '<div class="card-foot">' +
    '<div class="card-price">' +
    formatPrice(property) +
    (property.status === "Rent" ? ' <span class="per">/month</span>' : "") +
    "</div>" +
    '<a class="card-link" href="/property?id=' +
    encodeURIComponent(property.id) +
    '">Details <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>' +
    "</div>" +
    "</div>" +
    "</article>"
  );
}
