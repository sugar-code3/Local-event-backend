const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event'); // adjust path to your Event model

dotenv.config(); 

const sampleEvents = [
  {
    title: "Weekend Food Festival",
    description:
      "Explore diverse cuisines and enjoy a festive weekend with foodies!",
    date: new Date("2025-06-28"),
    location: {
      address: "Marine Drive",
      city: "Mumbai",
      state: "MH",
      zip: "400002",
      lat: 18.943,
      lng: 72.823,
    },
    category: ["Food", "Festival"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?food,festival",
    externalLink: "https://mumbaifoodfest.com",
    isFeatured: true,
  },
  {
    title: "Startup Pitch Night",
    description:
      "Meet investors, pitch your idea, and network with innovators.",
    date: new Date("2025-06-30"),
    location: {
      address: "WeWork Tower",
      city: "Bengaluru",
      state: "KA",
      zip: "560001",
      lat: 12.9716,
      lng: 77.5946,
    },
    category: ["Business", "Networking"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?startup,business",
    externalLink: "https://startuppitchnight.com",
    isFeatured: false,
  },
  {
    title: "Goa Beach Party",
    description: "An electrifying night of dance, music, and beachside vibes.",
    date: new Date("2025-07-02"),
    location: {
      address: "Baga Beach",
      city: "Goa",
      state: "GA",
      zip: "403516",
      lat: 15.552,
      lng: 73.751,
    },
    category: ["Music", "Party"],
    price: "Paid",
    imageUrl: "https://source.unsplash.com/800x400/?beach,party",
    externalLink: "https://goabeachparty.com",
    isFeatured: true,
  },
  {
    title: "Indie Film Screening",
    description: "Watch award-winning indie films from across the world.",
    date: new Date("2025-07-03"),
    location: {
      address: "PVR Cinemas",
      city: "Delhi",
      state: "DL",
      zip: "110001",
      lat: 28.6139,
      lng: 77.209,
    },
    category: ["Film", "Art"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?cinema,movie",
    externalLink: "https://indiefilmscreening.com",
    isFeatured: false,
  },
  {
    title: "Yoga on the Hill",
    description: "Join a sunrise yoga session in the beautiful Nilgiri hills.",
    date: new Date("2025-07-01"),
    location: {
      address: "Ooty Hill Point",
      city: "Ooty",
      state: "TN",
      zip: "643001",
      lat: 11.4064,
      lng: 76.6932,
    },
    category: ["Wellness", "Health"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?yoga,nature",
    externalLink: "https://hilltopwellness.in",
    isFeatured: true,
  },

  {
    title: "Tech Innovations Expo",
    description:
      "Discover the latest in technology and innovation at this expo.",
    date: new Date("2025-07-05"),
    location: {
      address: "Bangalore International Exhibition Centre",
      city: "Bengaluru",
      state: "KA",
      zip: "560058",
      lat: 13.0827,
      lng: 77.5946,
    },
    category: ["Technology", "Expo"],
    price: "Paid",
    imageUrl: "https://source.unsplash.com/800x400/?technology,expo",
    externalLink: "https://techexpo.com",
    isFeatured: false,
  },

  {
    title: "Art in the Park",
    description: "A day of art, music, and community in the heart of the city.",
    date: new Date("2025-07-06"),
    location: {
      address: "Central Park",
      city: "New Delhi",
      state: "DL",
      zip: "110001",
      lat: 28.6139,
      lng: 77.209,
    },
    category: ["Art", "Community"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?art,community",
    externalLink: "https://artinthepark.com",
    isFeatured: true,
  },
  {
    title: "Cultural Heritage Walk",
    description:
      "Explore the rich cultural heritage of Jaipur with a guided walk.",
    date: new Date("2025-07-07"),
    location: {
      address: "Hawa Mahal",
      city: "Jaipur",
      state: "RJ",
      zip: "302002",
      lat: 26.9124,
      lng: 75.7873,
    },
    category: ["Culture", "Heritage"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?heritage,culture",
    externalLink: "https://heritagewalkjaipur.com",
    isFeatured: false,
  },
  {
    title: "Music Under the Stars",
    description: "An evening of live music under the stars at Marine Drive.",
    date: new Date("2025-07-08"),
    location: {
      address: "Marine Drive",
      city: "Mumbai",
      state: "MH",
      zip: "400002",
      lat: 18.943,
      lng: 72.823,
    },
    category: ["Music", "Nightlife"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?music,nightlife",
    externalLink: "https://musicunderthestars.com",
    isFeatured: true,
  },
  {
    title: "Food Truck Festival",
    description: "Taste the best food from local food trucks at this festival.",
    date: new Date("2025-07-09"),
    location: {
      address: "City Square",
      city: "Pune",
      state: "MH",
      zip: "411001",
      lat: 18.5204,
      lng: 73.8567,
    },
    category: ["Food", "Festival"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?food,truck",
    externalLink: "https://foodtruckfestival.com",
    isFeatured: false,
  },

  {
    title: "Startup Networking Meetup",
    description:
      "Connect with fellow entrepreneurs and investors in the startup ecosystem.",
    date: new Date("2025-07-10"),
    location: {
      address: "Tech Park",
      city: "Hyderabad",
      state: "TS",
      zip: "500081",
      lat: 17.385,
      lng: 78.4867,
    },
    category: ["Business", "Networking"],
    price: "Free",
    imageUrl: "https://source.unsplash.com/800x400/?startup,networking",
    externalLink: "https://startupnetworking.com",
    isFeatured: true,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    await Event.deleteMany();
    console.log('🗑️ Old events deleted');

    await Event.insertMany(sampleEvents);
    console.log('🌱 Sample events inserted successfully');

    process.exit();
  } catch (error) {
    console.error('❌ Seeder error:', error);
    process.exit(1);
  }
};

seedDatabase();