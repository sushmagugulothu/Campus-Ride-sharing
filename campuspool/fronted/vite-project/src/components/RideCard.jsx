import API from '../api/axios';
import { useState } from 'react';

const RideCard = ({ ride, onUpdate }) => {
  const [booked, setBooked] = useState(false);

  // User auth check
  const user = JSON.parse(localStorage.getItem('user'));
  const currentUserId = user?.id || user?._id;
  
  // Update logic: Access nested address field from your new GeoJSON schema
  const pickupAddress = ride.origin?.address || ride.origin || "Pickup point missing";
  const dropAddress = ride.destination?.address || ride.destination || "Destination missing";
  
  const isOwner = currentUserId === (ride.driver?._id || ride.driver);

  const handleJoin = async () => {
    try {
      await API.post(`/rides/${ride._id}/join`);
      setBooked(true);
      alert("Success! Join request sent.");
      if (onUpdate) onUpdate();
    } catch (err) {
      alert(err.response?.data?.message || "Login to join a ride!");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this ride?")) {
      try {
        await API.delete(`/rides/${ride._id}`);
        alert("Ride deleted successfully");
        if (onUpdate) onUpdate();
      } catch (err) {
        alert(err.response?.data?.message || "Failed to delete ride");
      }
    }
  };

  const displayDate = ride.date ? new Date(ride.date).toLocaleDateString() : "Date TBD";

  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all border border-blue-50">
      
      {/* Driver Info Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-extrabold text-slate-900 text-lg capitalize">
            {ride.driver?.name || "Member"}
            {isOwner && (
              <span className="ml-2 text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase font-bold">
                Your Ride
              </span>
            )}
          </h3>
          <p className="text-xs text-blue-600 font-bold uppercase tracking-wide">
            {ride.time} • {displayDate}
          </p>
        </div>

        <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-tighter
          ${ride.remainingSeats === 0 
            ? 'bg-red-100 text-red-600' 
            : 'bg-blue-100 text-blue-700'}`}>
          {ride.remainingSeats} Seats Left
        </span>
      </div>

      {/* Visual Route Timeline */}
      <div className="relative pl-6 border-l-2 border-dashed border-slate-200 space-y-5 mb-6 ml-2">
        <div className="relative">
          <span className="absolute -left-[31px] top-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></span>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Pickup</p>
          <p className="text-sm font-semibold text-slate-700 line-clamp-1">
            {pickupAddress}
          </p>
        </div>

        <div className="relative">
          <span className="absolute -left-[31px] top-1 w-3 h-3 bg-slate-900 rounded-full border-2 border-white shadow-sm"></span>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Drop-off</p>
          <p className="text-sm font-semibold text-slate-700 line-clamp-1">
            {dropAddress}
          </p>
        </div>
      </div>

      {/* Pricing and Action Button */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-50">
        <div>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Price</p>
          <p className="text-2xl font-black text-slate-900">
            ₹{ride.price ?? 0}
          </p>
        </div>

        {isOwner ? (
          <button
            onClick={handleDelete}
            className="bg-red-50 text-red-600 px-5 py-2 rounded-xl text-xs font-bold hover:bg-red-600 hover:text-white transition shadow-sm"
          >
            🗑️ Delete
          </button>
        ) : (
          <button
            onClick={handleJoin}
            disabled={booked || ride.remainingSeats === 0}
            className={`px-6 py-3 rounded-xl text-xs font-bold transition shadow-md
              ${booked || ride.remainingSeats === 0
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-slate-900 text-white hover:bg-blue-600'}`}
          >
            {booked ? 'Requested ✓' : ride.remainingSeats === 0 ? 'Full' : 'Request to Join'}
          </button>
        )}
      </div>
    </div>
  );
};

export default RideCard;