
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL Connection Pool
// Configure these environment variables in your local .env file
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'smartwifi',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

// API Routes

// 1. Get Dashboard Overview Stats
app.get('/api/stats/overview', async (req, res) => {
  try {
    const activeSessions = await pool.query("SELECT COUNT(*) FROM Session WHERE Status = 'Active'");
    const totalDevices = await pool.query("SELECT COUNT(*) FROM Device");
    const downAPs = await pool.query("SELECT COUNT(*) FROM RouterAP WHERE Status = 'Offline'");

    res.json({
      activeSessions: parseInt(activeSessions.rows[0].count),
      totalDevices: parseInt(totalDevices.rows[0].count),
      avgLatency: 42, // Static for demo, could be calculated from Session table
      downAPs: parseInt(downAPs.rows[0].count)
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 2. Get All Subscribers
app.get('/api/subscribers', async (req, res) => {
  try {
    const allSubscribers = await pool.query(`
      SELECT s.*, sub.PlanType as plan_name
      FROM Subscriber s
      LEFT JOIN Subscription sub ON s.SubscriberID = sub.SubscriberID
      ORDER BY s.SubscriberID DESC
    `);
    res.json(allSubscribers.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 3. Get All Infrastructure (APs)
app.get('/api/infrastructure', async (req, res) => {
  try {
    const allRouters = await pool.query("SELECT * FROM RouterAP ORDER BY Status DESC");
    res.json(allRouters.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 4. Create New Subscriber
app.post('/api/subscribers', async (req, res) => {
  try {
    const { name, contactNumber, email, address } = req.body;
    const newSubscriber = await pool.query(
      "INSERT INTO Subscriber (Name, ContactNumber, Email, Address, SubscriptionStatus) VALUES($1, $2, $3, $4, 'Active') RETURNING *",
      [name, contactNumber, email, address]
    );
    res.json(newSubscriber.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

app.listen(port, () => {
  console.log(`SmartWiFi Backend running on port ${port}`);
});
