const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const initialUsers = require('./data/users');
let users = [...initialUsers];

app.get('/users', (req, res) => res.json(users));

app.post('/users', (req, res) => {
  const { name, phone, email, address, age, photoUrl } = req.body;
  if (!name || !phone || !email || !address || typeof age === 'undefined' || !photoUrl) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }
  const newUser = { name, phone, email, address, age: Number(age), photoUrl };
  users = [newUser, ...users];
  res.status(201).json(newUser);
});

app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));