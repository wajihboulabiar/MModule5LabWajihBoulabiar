// app.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Import our custom middleware (we will create it next)
const logger = require('./loggerMiddleware');

// Use the middleware for all routes
app.use(logger);

// A sample route
app.get('/', (req, res) => {
  res.send('Hello from Express with custom logger middleware!');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});