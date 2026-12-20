export type Property = {
  id: string;
  title: string;
  location: string;
  price: number;
  type: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  carpetArea: number;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  featured: boolean;
  latitude: number;
  longitude: number;
  agent: { name: string; phone: string; email: string };
};
const referencePhotos: Record<string, string> = {
  '017': 'photo-1600585154340-be6161a56a0c',
  '010': 'photo-1600607687939-ce8a6c25118c',
  '006': 'photo-1545324418-cc1a3fa10c00',
  '013': 'photo-1600596542815-ffad4c1539a9',
  '003': 'photo-1600566753190-17f0baa2a6c3',
  '004': 'photo-1512917774080-9991f1c4c750',
  '001': 'photo-1600607687939-ce8a6c25118c',
  '007': 'photo-1600607687939-ce8a6c25118c',
  '008': 'photo-1600566753190-17f0baa2a6c3',
  '012': 'photo-1600596542815-ffad4c1539a9',
  '014': 'photo-1512917774080-9991f1c4c750',
};
export const frame = (n: string) => `https://images.unsplash.com/${referencePhotos[n]}?auto=format&fit=crop&w=1200&q=85`;
const agent = {
  name: "VeyraMind Property Team",
  phone: "+18005550188",
  email: "hello@veyramind.com",
};
export const properties: Property[] = [
  {
    id: "ridgeview-residence",
    title: "Ridgeview Residence",
    location: "Aspen, Colorado",
    price: 1299900,
    type: "Villa",
    status: "For sale",
    bedrooms: 3,
    bathrooms: 3,
    area: 2031,
    carpetArea: 1850,
    image: frame("017"),
    gallery: [frame("017"), frame("001"), frame("004")],
    description:
      "A light-filled contemporary residence framed by open landscape, with generous living spaces and a seamless connection to the outdoors.",
    amenities: [
      "Private terrace",
      "Panoramic views",
      "Covered parking",
      "Modern kitchen",
      "Garden",
    ],
    featured: true,
    latitude: 39.1911,
    longitude: -106.8175,
    agent,
  },
  {
    id: "the-cedar-house",
    title: "The Cedar House",
    location: "Boulder, Colorado",
    price: 897000,
    type: "House",
    status: "For sale",
    bedrooms: 4,
    bathrooms: 3,
    area: 2480,
    carpetArea: 2210,
    image: frame("010"),
    gallery: [frame("010"), frame("017"), frame("003")],
    description:
      "Warm architecture and thoughtful details make this modern home an inviting retreat close to the city.",
    amenities: ["Garden", "Open-plan living", "Garage", "Smart home"],
    featured: true,
    latitude: 40.015,
    longitude: -105.2705,
    agent,
  },
  {
    id: "parkline-apartments",
    title: "Parkline Apartments",
    location: "Denver, Colorado",
    price: 580750,
    type: "Apartment",
    status: "New listing",
    bedrooms: 2,
    bathrooms: 2,
    area: 1340,
    carpetArea: 1190,
    image: frame("006"),
    gallery: [frame("006"), frame("007"), frame("008")],
    description:
      "Refined city living in a contemporary building with bright interiors and easy access to the neighborhood.",
    amenities: ["Balcony", "Elevator", "Secure entry", "Parking"],
    featured: true,
    latitude: 39.7392,
    longitude: -104.9903,
    agent,
  },
  {
    id: "woodland-retreat",
    title: "Woodland Retreat",
    location: "Lake Tahoe, California",
    price: 1425000,
    type: "Villa",
    status: "For sale",
    bedrooms: 4,
    bathrooms: 4,
    area: 3100,
    carpetArea: 2790,
    image: frame("017"),
    gallery: [frame("017"), frame("010"), frame("004")],
    description:
      "A tranquil getaway where bold architecture meets the natural beauty of the surrounding forest.",
    amenities: ["Forest views", "Private terrace", "Fireplace", "Garage"],
    featured: false,
    latitude: 39.0968,
    longitude: -120.0324,
    agent,
  },
  {
    id: "skyline-loft",
    title: "Skyline Loft",
    location: "Chicago, Illinois",
    price: 725000,
    type: "Apartment",
    status: "For sale",
    bedrooms: 2,
    bathrooms: 2,
    area: 1680,
    carpetArea: 1490,
    image: frame("013"),
    gallery: [frame("013"), frame("012"), frame("014")],
    description:
      "An airy urban home with an open layout, considered finishes and a strong connection to the city.",
    amenities: ["City views", "Concierge", "Elevator", "Secure entry"],
    featured: false,
    latitude: 41.8781,
    longitude: -87.6298,
    agent,
  },
  {
    id: "the-modern-estate",
    title: "The Modern Estate",
    location: "San Diego, California",
    price: 2150000,
    type: "House",
    status: "For sale",
    bedrooms: 5,
    bathrooms: 4,
    area: 3900,
    carpetArea: 3540,
    image: frame("010"),
    gallery: [frame("010"), frame("017"), frame("003")],
    description:
      "A striking contemporary home designed for effortless entertaining and comfortable everyday living.",
    amenities: ["Pool", "Private garden", "Smart home", "Garage"],
    featured: false,
    latitude: 32.7157,
    longitude: -117.1611,
    agent,
  },
];
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
