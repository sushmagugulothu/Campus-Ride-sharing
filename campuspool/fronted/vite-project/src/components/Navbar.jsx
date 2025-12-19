import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-black text-blue-600 tracking-tighter">CAMPUSPOOL</Link>
      <div className="flex gap-6 items-center font-medium text-gray-600">
        {user ? (
          <>
            <Link to="/" className="hover:text-blue-600">Find</Link>
            <Link to="/create-ride" className="hover:text-blue-600">Offer</Link>
            <Link to="/my-rides" className="hover:text-blue-600">My Rides</Link>
            <button onClick={() => { logout(); navigate('/login'); }} className="text-red-500 border border-red-200 px-4 py-1 rounded-full hover:bg-red-50">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-600">Login</Link>
            <Link to="/signup" className="bg-blue-600 text-white px-5 py-2 rounded-full">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;