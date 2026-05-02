const express = require('express');
const router = express.Router();

const { getNotifications } = require('../services/notificationService');

router.get('/', async (req, res) => {
  console.log("ROUTE HIT");

  try {
    const data = await getNotifications(req.query);
    res.json(data);
  } catch (err) {
    console.error("ROUTE ERROR:", err.message);
    console.error("FULL ERROR:", err.response?.data);

    res.status(err.response?.status || 500).json({
      error: err.response?.data || err.message
    });
  }
});

module.exports = router;