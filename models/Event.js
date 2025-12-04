const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  location: {
    address: String,
    city: String,
    state: String,
    zip: String,
    lat: Number,
    lng: Number
  },
  imageUrl: String,
  category: [String],
  isFeatured: { type: Boolean, default: false },
  price: {
    type: String,
    enum: ['Free', 'Paid'],
    default: 'Free'
  },
  externalLink: String
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);
