const events = [
  {
    title: "City Jazz Festival 2025",
    description: "A weekend filled with soulful jazz performances from around the world.",
    date: new Date("2025-07-20T18:00:00Z"),
    location: {
      address: "Central Park Stage",
      city: "New York",
      state: "NY",
      zip: "10001",
      lat: 40.785091,
      lng: -73.968285
    },
    imageUrl: "https://source.unsplash.com/featured/?jazz,concert",
    category: ["Music", "Live"],
    isFeatured: true,
    price: "Paid",
    externalLink: "https://example.com/jazzfest2025"
  },
  {
    title: "Tech Innovators Meetup",
    description: "Meet local developers, startups, and product builders.",
    date: new Date("2025-07-15T10:00:00Z"),
    location: {
      address: "TechSpace Hub, Silicon Ave",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      lat: 37.7749,
      lng: -122.4194
    },
    imageUrl: "https://source.unsplash.com/featured/?technology,event",
    category: ["Tech", "Networking"],
    isFeatured: false,
    price: "Free",
    externalLink: "https://example.com/techmeet"
  },
  {
    title: "Art in the Alley",
    description: "Local artists showcase their latest work in this outdoor pop-up gallery.",
    date: new Date("2025-07-10T15:30:00Z"),
    location: {
      address: "Old Market Street",
      city: "Austin",
      state: "TX",
      zip: "73301",
      lat: 30.2672,
      lng: -97.7431
    },
    imageUrl: "https://source.unsplash.com/featured/?art,exhibition",
    category: ["Art", "Outdoor"],
    isFeatured: true,
    price: "Free",
    externalLink: "https://example.com/artalley"
  }
];

module.exports = events;
