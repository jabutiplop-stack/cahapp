require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

// Middleware
app.use(cors()); // Umożliwia komunikację z frontendem na innym porcie
app.use(express.json()); // Pozwala na parsowanie JSON w ciele requestu

// Trasy API
app.get('/api', (req, res) => {
  res.json({ message: 'Witaj w API do aplikacji CAHApp!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});