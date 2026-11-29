const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <html>
    <head><title>Dynamic App - Experiment 10</title></head>
    <body style="font-family:sans-serif; background:#0f0c29; color:#fff; text-align:center; padding:80px;">
      <h1>🚀 Dynamic App Deployed!</h1>
      <p>This Node.js + Express server is running live on Vercel.</p>
      <p style="color:#06b6d4;">Server Time: ${new Date().toLocaleString()}</p>
    </body>
    </html>
  `);
});

// REMOVE the app.listen() line
// app.listen(PORT, () => console.log('Server running on port ' + PORT));

// EXPORT the app for Vercel
module.exports = app;