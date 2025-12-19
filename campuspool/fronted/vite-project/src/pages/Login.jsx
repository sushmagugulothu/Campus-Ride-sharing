import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', formData);
      
      // 1. Save Token for Axios interceptor
      localStorage.setItem('token', data.token);
      
      // 2. Save User Object for RideCard logic
      localStorage.setItem('user', JSON.stringify(data.user));
      
      alert("Login Successful!");
      
      // 3. Redirect and hard reload to refresh the App state
      navigate('/'); 
      window.location.reload(); 
    } catch (err) {
      // Displays the specific backend error (e.g., "Invalid credentials")
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Login</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              required
              type="email" 
              placeholder="name@university.edu" 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              required
              type="password" 
              placeholder="••••••••" 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition duration-300 shadow-md">
            Login Now
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;