const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  getFeaturedEvents,
  searchEvents,
  createEvent,
  getWeekendEvents
} = require('../controllers/eventController');

router.get('/', getAllEvents);
router.get('/featured', getFeaturedEvents);
router.get('/search', searchEvents);
router.get('/:id', getEventById);
router.post('/', createEvent);
router.get('/weekend', getWeekendEvents);



module.exports = router;
