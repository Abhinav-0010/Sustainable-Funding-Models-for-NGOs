require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Candidate = require('./models/Candidate');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.log('MongoDB Connection Error: ', err));

// --- API ROUTES ---

// 1. Get all candidates (for the dashboard)
app.get('/api/candidates', async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching candidates' });
  }
});

// 2. Simulate Employer paying the ₹6,000 Recruitment Fee
app.post('/api/pay-fee/:id', async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { placementFeePaid: true },
      { new: true }
    );
    res.json({ 
        message: 'INR 6,000 Recruitment Fee Processed Successfully', 
        candidate 
    });
  } catch (error) {
    res.status(500).json({ error: 'Payment processing failed' });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`B2B Enterprise Server running on port ${PORT}`);
});