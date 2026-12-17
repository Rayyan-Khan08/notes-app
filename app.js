const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const notesRoutes = require('./routes/notes.routes');

const app = express();
app.use(cors());
app.use(express.json());

// Serve the frontend (public/index.html, style.css, script.js)
app.use(express.static(path.join(__dirname, 'public')));

// Health check - useful later for load balancer / monitoring
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/notes', notesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
