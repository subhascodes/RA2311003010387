const axios = require('axios');
const Log = require('../../logging_middleware/logger');

const API_URL = "http://20.207.122.201/evaluation-service/notifications";

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function calculateScore(n) {
  const weight = weights[n.Type] || 0;
  const time = new Date(n.Timestamp).getTime();
  return weight * 1e13 + time;
}

async function getNotifications(query) {
  const TOKEN = process.env.TOKEN;

  console.log("TOKEN EXISTS:", !!TOKEN);
  console.log("TOKEN LENGTH:", TOKEN?.length);

  if (!TOKEN) {
    throw new Error("TOKEN missing");
  }

  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${TOKEN.trim()}`
      }
    });

    let notifications = response.data.notifications || [];

    // FILTER
    if (query.notification_type) {
      notifications = notifications.filter(
        n => n.Type === query.notification_type
      );
    }

    // SORT
    const sorted = notifications
    .map(n => ({ ...n, score: calculateScore(n) }))
    .sort((a, b) => b.score - a.score)
    .map(({ score, ...rest }) => rest); 

    // PAGINATION
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;

    const start = (page - 1) * limit;
    const paginated = sorted.slice(start, start + limit);

    return {
    page,
    limit,
    total: notifications.length,
    data: paginated
    } ;

  } catch (err) {
    console.log("====== AXIOS ERROR ======");
    console.log("STATUS:", err.response?.status);
    console.log("DATA:", err.response?.data);

    throw err;
  }
}

module.exports = { getNotifications };