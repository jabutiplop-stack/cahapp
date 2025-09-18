const jwt = require('jsonwebtoken');

// Sprawdza, czy użytkownik jest zalogowany (czy ma ważny token)
exports.authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (token == null) return res.sendStatus(401); // Brak tokenu

  jwt.verify(token, process.env.JWT_SECRET, (err, userPayload) => {
    if (err) return res.sendStatus(403); // Nieważny token
    req.user = userPayload.user;
    next();
  });
};

// Sprawdza, czy użytkownik jest adminem (używać PO authenticateToken)
exports.isAdmin = (req, res, next) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Brak uprawnień administratora' });
  }
  next();
};