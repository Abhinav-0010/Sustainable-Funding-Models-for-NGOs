const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  skillTrack: { 
    type: String, 
    required: true 
  },
  status: {
    type: String,
    enum: ['Enrolled', 'Certified', 'Placed', 'Retained_3_Months'],
    default: 'Enrolled'
  },
  placementFeePaid: { 
    type: Boolean, 
    default: false 
  }, // Tracks the INR 6,000 B2B revenue
  riskScore: { 
    type: Number, 
    default: 0 
  } // Your Python ML engine will update this later
}, { timestamps: true });

module.exports = mongoose.model('Candidate', candidateSchema);