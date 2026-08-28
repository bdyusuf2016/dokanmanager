const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const { initDatabase } = require('./config/db');
const apiRoutes = require('./routes/api');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, './')));

// Mount API routes
app.use('/api', apiRoutes);

// SPA Fallback Route
app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
        res.sendFile(path.join(__dirname, 'index.html'));
    }
});

// Start Server & Init MySQL
app.listen(PORT, async () => {
    console.log(`🚀 Dokan Manager Backend Server running on http://localhost:${PORT}`);
    await initDatabase();
});
