// server/models/ApplicationModel.js
const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: [true, 'Company Name is required.']
    },
    position: {
        type: String,
        required: [true, 'Position is required.']
    },
    applicationDate: {
        type: Date,
        required: [true, 'Application Date is required.'],
        validate: {
            // Validator to ensure date is not in the future (from project requirements)
            validator: function(v) {
                // Returns true if date is today or in the past
                return v <= Date.now(); 
            },
            message: 'Application date cannot be in the future.'
        }
    },
    status: {
        type: String,
        required: [true, 'Status is required.'],
        enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
        default: 'Applied'
    },
    notes: {
        type: String,
        required: false
    },
});

// Uniqueness Constraint: Prevents duplicate applications for the same company and position
ApplicationSchema.index({ companyName: 1, position: 1 }, { unique: true });

module.exports = mongoose.model('Application', ApplicationSchema);