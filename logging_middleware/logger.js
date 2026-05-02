const axios = require('axios');

const LOG_API = "http://20.207.122.201/evaluation-service/logs";

async function Log(stack, level, pkg, message) {
  const TOKEN = process.env.TOKEN; 

  try {
    await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN?.trim()}`
        }
      }
    );
  } catch (err) {
    
  }
}

module.exports = Log;