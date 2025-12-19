import { useEffect, useState } from 'react';
import API from '../api/axios';
import RideCard from '../components/RideCard';

const MyRides = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const fetchMyRides = async () => {
      try {
        const { data } = await API.get('/rides/my-rides');
        setRides(data);
      } catch (err) {
        console.error("Failed to load your rides");
      }
    };
    fetchMyRides();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Your Posted Rides</h2>
      {rides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rides.map(ride => <RideCard key={ride._id} ride={ride} />)}
        </div>
      ) : (
        <p className="text-gray-500 italic">You haven't offered any rides yet.</p>
      )}
    </div>
  );
};

export default MyRides;