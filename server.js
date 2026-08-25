import express from 'express';
import cors from 'cors';
import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let db;

// 1. Database Connect & Table Creation
(async () => {
  db = await open({
    filename: './sahan_motors.db',
    driver: sqlite3.Database
  });

  // Table-ka Baabuurta
  await db.exec(`
    CREATE TABLE IF NOT EXISTS vehicles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      price REAL NOT NULL,
      type TEXT NOT NULL,
      image TEXT NOT NULL
    )
  `);

  // Table-ka Dalabaadka (Orders)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderCode TEXT UNIQUE,
      customerName TEXT NOT NULL,
      phone TEXT NOT NULL,
      vehicleId INTEGER,
      amount REAL NOT NULL,
      gateway TEXT NOT NULL,
      status TEXT DEFAULT 'Pending'
    )
  `);

  console.log(' Database connected & tables ready.');
})();

// 2. API Endpoints

// GET: Soo hel dhammaan baabuurta
app.get('/api/vehicles', async (req, res) => {
  try {
    const vehicles = await db.all('SELECT * FROM vehicles');
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Ku dar baabuur cusub (Admin)
app.post('/api/vehicles', async (req, res) => {
  try {
    const { title, price, type, image } = req.body;
    const result = await db.run(
      'INSERT INTO vehicles (title, price, type, image) VALUES (?, ?, ?, ?)',
      [title, price, type, image]
    );
    res.json({ success: true, id: result.lastID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Soo hel dhammaan orders-ka (Admin)
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await db.all('SELECT * FROM orders ORDER BY id DESC');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST: Bixi lacag / Abuur Order cusub (Checkout)
app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, phone, vehicleId, amount, gateway } = req.body;
    const orderCode = 'SM-' + Math.floor(100000 + Math.random() * 900000);

    const result = await db.run(
      'INSERT INTO orders (orderCode, customerName, phone, vehicleId, amount, gateway) VALUES (?, ?, ?, ?, ?, ?)',
      [orderCode, customerName, phone, vehicleId, amount, gateway]
    );

    res.json({ success: true, orderCode, orderId: result.lastID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Sahan Motors Server running on http://localhost:${PORT}`);
});