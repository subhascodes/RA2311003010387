
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.get('/test', (req, res) => {
  console.log("✅ TEST ROUTE HIT");
  res.send("OK");
});
app.use(express.json());

const notificationsRouter = require('./routes/notifications');

app.use('/notifications', notificationsRouter);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});