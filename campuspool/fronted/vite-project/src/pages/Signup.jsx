import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', formData);
      alert("Success! Now please login.");
      navigate('/login');
    } catch (err) {
      alert("Error during signup");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Signup</h2>
        <input className="w-full border p-2 mb-2" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input className="w-full border p-2 mb-2" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
        <input className="w-full border p-2 mb-2" type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
        <input className="w-full border p-2 mb-4" placeholder="Phone" onChange={e => setFormData({...formData, phone: e.target.value})} />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
};
export default Signup;