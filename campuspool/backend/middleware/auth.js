const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const token = req.header('x-auth-token'); // Matches axios.js config
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Assign the decoded payload to req.user
    // In authController above, we stored user ID as { id: user._id }
    req.user = decoded; 
    
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};