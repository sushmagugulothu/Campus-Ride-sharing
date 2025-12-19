const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); 
const { 
  createRide, 
  searchRides, 
  getMyRides, 
  joinRide, 
  deleteRide 
} = require('../controllers/rideController');

// This makes the endpoint: POST /api/rides/create
router.post('/create', auth, createRide); 

router.get('/search', searchRides);
router.get('/my-rides', auth, getMyRides);

// This makes the endpoint: POST /api/rides/:id/join
router.post('/:id/join', auth, joinRide); 

// This makes the endpoint: DELETE /api/rides/:id
router.delete('/:id', auth, deleteRide); 

module.exports = router;