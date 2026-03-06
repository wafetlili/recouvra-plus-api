const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  // récupérer le token du header
  const token = req.header('x-auth-token');

  // vérifier si token existe
  if (!token) {
    return res.status(401).json({ message: 'Pas de token, autorisation refusée' });
  }

  try {
    // vérifier le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide' });
  }
};