const Event = require('../models/Event');

// GET /api/events
// const getAllEvents = async (req, res) => {
//   const events = await Event.find({});
//   res.json(events);
// };

// GET /api/events/:id
const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
};

// GET /api/events/featured
const getFeaturedEvents = async (req, res) => {
  const featured = await Event.find({ isFeatured: true });
  res.json(featured);
};

// GET /api/events/search?query=music
const searchEvents = async (req, res) => {
  const { query } = req.query;
  const events = await Event.find({
    $or: [
      { title: new RegExp(query, 'i') },
      { category: new RegExp(query, 'i') }
    ]
  });
  res.json(events);
};

// GET /api/events?keyword=music&price=Free
const getAllEvents = async (req, res) => {
  const { keyword = '', price, page = 1, limit = 6 } = req.query;

  const query = {
    $and: [
      {
        $or: [
          { title: { $regex: keyword, $options: 'i' } },
          { category: { $regex: keyword, $options: 'i' } },
        ],
      },
    ],
  };

  if (price && (price === 'Free' || price === 'Paid')) {
    query.$and.push({ price });
  }

  const total = await Event.countDocuments(query);
  const events = await Event.find(query)
    .sort({ date: 1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json({
    events,
    currentPage: Number(page),
    totalPages: Math.ceil(total / limit),
    totalEvents: total,
  });
};


// POST /api/events
const createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET /api/events/weekend
const getWeekendEvents = async (req, res) => {
  const today = new Date();
  const currentDay = today.getDay();

  // Get Friday (5) to Sunday (7)
  const friday = new Date(today);
  friday.setDate(today.getDate() + ((5 - currentDay + 7) % 7));

  const sunday = new Date(friday);
  sunday.setDate(friday.getDate() + 2);
  sunday.setHours(23, 59, 59, 999);

  const events = await Event.find({
    date: { $gte: friday, $lte: sunday }
  }).sort({ date: 1 });

  res.json(events);
};




module.exports = {
  getAllEvents,
  getEventById,
  getFeaturedEvents,
  searchEvents,
  createEvent,
  getWeekendEvents
};
