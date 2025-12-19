const Ride = require('../models/Ride');

// Create a new ride
exports.createRide = async (req, res) => {
  try {
    const { origin, destination, date, time, totalSeats, price } = req.body;

    const newRide = new Ride({
      driver: req.user.id, // Comes from auth middleware
      origin,
      destination,
      date,
      time,
      totalSeats,
      remainingSeats: totalSeats,
      price: Number(price), // Ensure it is saved as a number
      status: 'open'
    });

    const savedRide = await newRide.save();
    res.status(201).json(savedRide);
  } catch (err) {
    // If validation fails (e.g., price missing), this sends the error back
    res.status(400).json({ message: err.message });
  }
};

// Search for rides
exports.searchRides = async (req, res) => {
  try {
    const { origin, destination, date } = req.query;
    let query = { status: 'open' }; // Only show available rides

    if (origin) query.origin = new RegExp(origin, 'i');
    if (destination) query.destination = new RegExp(destination, 'i');
    if (date) query.date = date;

    const rides = await Ride.find(query).populate('driver', 'name');
    res.json(rides);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Join a ride
exports.joinRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ message: "Ride not found" });
    if (ride.remainingSeats <= 0) return res.status(400).json({ message: "No seats left" });

    ride.remainingSeats -= 1;

    // If seats hit 0, update status to 'closed'
    if (ride.remainingSeats === 0) {
      ride.status = 'closed';
    }

    await ride.save();
    res.json(ride);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a ride
exports.deleteRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ message: "Ride not found" });

    // Verify ownership
    if (ride.driver.toString() !== req.user.id) {
      return res.status(401).json({ message: "User not authorized" });
    }

    await ride.deleteOne();
    res.json({ message: "Ride removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get rides created by logged-in user
exports.getMyRides = async (req, res) => {
  try {
    const rides = await Ride.find({ driver: req.user.id });
    res.json(rides);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};