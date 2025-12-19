const mongoose = require('mongoose');

const RideSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  totalSeats: { type: Number, required: true },
  remainingSeats: { type: Number, required: true },
  // FIX: Ensure price is explicitly required with a helpful error message
  price: { 
    type: Number, 
    required: [true, 'Price is required'] 
  },
  status: { 
    type: String, 
    // FIX: Included 'closed' to prevent the enum validation error
    enum: ['open', 'closed', 'cancelled'], 
    default: 'open' 
  }
});

module.exports = mongoose.model('Ride', RideSchema);