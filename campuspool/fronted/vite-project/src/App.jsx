import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import CreateRide from './pages/CreateRide';
import MyRides from './pages/MyRides';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/create-ride" element={<CreateRide />} />
        <Route path="/my-rides" element={<MyRides />} />
      </Routes>
    </Router>
  );
}

export default App;