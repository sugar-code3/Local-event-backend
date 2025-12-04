const RSVP = require('../models/RSVP');
const Event = require('../models/Event');
const nodemailer = require('nodemailer');

// Create RSVP
const createRSVP = async (req, res) => {
  const { name, email, eventId } = req.body;

  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const rsvp = await RSVP.create({ name, email, eventId });

    // send email now
    sendConfirmationEmail(email, name, event);

    // optionally schedule a reminder
    scheduleReminderEmail(email, name, event);

    res.status(201).json({ message: 'RSVP successful!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Send confirmation
const sendConfirmationEmail = (email, name, event) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_FROM,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: `You're going to ${event.title}! 🎉`,
    html: `
      <h2>Hello ${name},</h2>
      <p>Thanks for RSVPing to <strong>${event.title}</strong>!</p>
      <p><strong>Date:</strong> ${new Date(event.date).toLocaleString()}</p>
      <p><strong>Location:</strong> ${event.location.address}, ${event.location.city}</p>
      <p>See you there! 🎊</p>
    `,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) console.error('Confirmation email failed:', err);
  });
};

// Schedule reminder
const scheduleReminderEmail = (email, name, event) => {
  const eventTime = new Date(event.date).getTime();
  const oneDayBefore = eventTime - 24 * 60 * 60 * 1000;
  const delay = oneDayBefore - Date.now();

  if (delay <= 0) return; // too close to send reminder

  setTimeout(() => {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `⏰ Reminder: ${event.title} is tomorrow!`,
      html: `
        <p>Hey ${name},</p>
        <p>This is your reminder that <strong>${event.title}</strong> is happening soon!</p>
        <p><strong>When:</strong> ${new Date(event.date).toLocaleString()}</p>
        <p>Don't miss it!</p>
      `,
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) console.error('Reminder email failed:', err);
    });
  }, delay);
};

module.exports = { createRSVP };
