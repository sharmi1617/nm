// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(express.json()); 

// FIX: Changed specific origin to allow all origins for local testing.
app.use(cors()); 

// 1. Database Connection
if (MONGO_URI) {
    mongoose.connect(MONGO_URI)
        .then(() => console.log('MongoDB connected successfully!'))
        .catch(err => console.error('MongoDB connection error. Is MONGO_URI correct?', err));
} else {
    console.warn("MONGO_URI is not defined in the .env file. Database connection skipped.");
}

// 2. Import and Use Routes (You will need to create the routes/applications.js file later)
const applicationRoutes = require('./routes/applications');
app.use('/api/applications', applicationRoutes); 

// Basic check route
app.get('/', (req, res) => {
    res.send('Job Application Tracker API is running.');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});