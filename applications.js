// server/routes/applications.js
const express = require('express');
const router = express.Router();
const Application = require('../models/ApplicationModel'); // Make sure you have models/ApplicationModel.js

// POST /api/applications - Add new job application
router.post('/', async (req, res) => {
    try {
        const newApplication = new Application(req.body);
        
        await newApplication.save();
        res.status(201).json({ message: 'Success: Application added!', data: newApplication });
        
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message.replace('Application validation failed: ', '') });
        }
        if (error.code === 11000) {
            return res.status(409).json({ error: 'Error: Duplicate application detected.' });
        }
        console.error(error);
        res.status(500).json({ error: 'Server error during submission.' });
    }
});

// GET /api/applications - Retrieve all job applications
router.get('/', async (req, res) => {
    try {
        const applications = await Application.find({});
        res.status(200).json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error fetching applications.' });
    }
});

module.exports = router;