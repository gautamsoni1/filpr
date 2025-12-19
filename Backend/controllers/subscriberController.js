const Subscriber = require('../models/Subscriber');

// SUBSCRIBE NEWSLETTER
const subscribeEmail = async (req, res) => {
  try {
    const { email } = req.body;

    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: 'Email already subscribed' });
    }

    const subscriber = new Subscriber({ email });
    await subscriber.save();

    res.status(201).json({
      success: true,
      message: 'Subscribed successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET SUBSCRIBERS (Admin)
const getSubscribers = async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 });
    res.status(200).json(subscribers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { subscribeEmail, getSubscribers };
