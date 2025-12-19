import { useState, useEffect } from 'react';
import API from '../api/axios';
import RideCard from '../components/RideCard';

const STOPS = ['Campus', 'Main Gate', 'Market', 'Railway Station', 'Airport'];

const Home = () => {
  const [search, setSearch] = useState({ origin: '', destination: '', date: '' });
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRides = async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await API.get('/rides/search', { params });
      setRides(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRides(search);
  };

  const clearFilters = () => {
    const reset = { origin: '', destination: '', date: '' };
    setSearch(reset);
    fetchRides(reset);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-100 px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Available Rides
          </h1>
          {(search.origin || search.destination || search.date) && (
            <button
              onClick={clearFilters}
              className="text-sm font-semibold text-blue-600 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Search Box */}
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-md mb-10"
        >
          <select
            value={search.origin}
            onChange={e => setSearch({ ...search, origin: e.target.value })}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Anywhere</option>
            {STOPS.map(s => <option key={s}>{s}</option>)}
          </select>

          <select
            value={search.destination}
            onChange={e => setSearch({ ...search, destination: e.target.value })}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Anywhere</option>
            {STOPS.map(s => <option key={s}>{s}</option>)}
          </select>

          <input
            type="date"
            value={search.date}
            onChange={e => setSearch({ ...search, date: e.target.value })}
            className="border rounded-lg px-4 py-2"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition"
          >
            {loading ? 'Searching...' : 'Find Rides'}
          </button>
        </form>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rides.length > 0 ? (
            rides.map(ride => (
              <RideCard key={ride._id} ride={ride} onUpdate={fetchRides} />
            ))
          ) : (
            <p className="col-span-full text-center text-slate-400 text-lg">
              No rides found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
