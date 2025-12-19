import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const CreateRide = () => {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    date: '',
    time: '',
    totalSeats: 1,
    price: '' 
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        remainingSeats: Number(formData.totalSeats),
        totalSeats: Number(formData.totalSeats),
        price: Number(formData.price) 
      };

      // FIXED: Added '/create' to match your router.post('/create', ...)
      const response = await API.post('/rides/create', payload);
      
      if (response.status === 201 || response.status === 200) {
        setSuccessMsg("✅ Ride posted successfully! Redirecting...");
        setTimeout(() => navigate('/'), 2000);
      }
    } catch (err) {
      console.error("Post Ride Error:", err.response?.data);
      const msg = err.response?.data?.message || "Failed to post ride.";
      alert("Error: " + msg);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50 p-6"> 
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg border border-slate-100">
        <h2 className="text-3xl font-black mb-6 text-center text-slate-900 tracking-tight">Offer a <span className="text-blue-600">Ride</span></h2>
        
        {successMsg && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-xl text-center font-bold">
            {successMsg}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Pickup Location</label>
            <input required className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 ring-blue-500 outline-none" 
              placeholder="e.g., Main Gate" 
              value={formData.origin}
              onChange={e => setFormData({...formData, origin: e.target.value})} />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Drop-off Location</label>
            <input required className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 ring-blue-500 outline-none" 
              placeholder="e.g., Airport" 
              value={formData.destination}
              onChange={e => setFormData({...formData, destination: e.target.value})} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Date</label>
              <input required type="date" className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none" 
                onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Time</label>
              <input required type="time" className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none" 
                onChange={e => setFormData({...formData, time: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Seats</label>
              <input required type="number" min="1" max="6" className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none" 
                value={formData.totalSeats}
                onChange={e => setFormData({...formData, totalSeats: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase ml-1">Price (₹)</label>
              <input required type="number" min="0" className="w-full bg-slate-50 border-none p-4 rounded-2xl outline-none" 
                placeholder="₹"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className={`w-full text-white py-4 rounded-2xl font-black text-lg transition shadow-lg ${isSubmitting ? 'bg-slate-300' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}
          >
            {isSubmitting ? 'Posting...' : 'Post Ride Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRide;