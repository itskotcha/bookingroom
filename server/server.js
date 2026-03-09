const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const db = require('./db');

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// ================= API =================

// 1. Login (แจก Token)
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    if (users.length === 0) return res.status(401).json({ message: 'ไม่พบผู้ใช้งาน' });

    const user = users[0];
    if (password !== user.password) return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
    res.json({ success: true, token, user: { id: user.id, username: user.username, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// 2. ดึงห้องประชุมทั้งหมด
app.get('/api/rooms', async (req, res) => {
  try {
    const [rooms] = await db.query('SELECT * FROM rooms WHERE status = "active"');
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. สร้างการจอง (เช็คเวลาทับซ้อน)
app.post('/api/bookings', async (req, res) => {
  const { userId, roomId, date, startTime, endTime } = req.body;
  try {
    const [existing] = await db.query(
      `SELECT * FROM bookings WHERE room_id = ? AND booking_date = ? AND status = 'confirmed' 
       AND ((start_time < ? AND end_time > ?) OR (start_time < ? AND end_time > ?) OR (start_time >= ? AND end_time <= ?))`,
      [roomId, date, endTime, startTime, startTime, endTime, startTime, endTime]
    );

    if (existing.length > 0) return res.status(400).json({ message: 'ห้องไม่ว่างในช่วงเวลานี้ ❌' });

    await db.query(`INSERT INTO bookings (user_id, room_id, booking_date, start_time, end_time, status) VALUES (?, ?, ?, ?, ?, 'confirmed')`, [userId, roomId, date, startTime, endTime]);
    res.json({ success: true, message: 'จองสำเร็จ!' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// 4. ดึงประวัติการจองของผู้ใช้
app.get('/api/bookings/user/:userId', async (req, res) => {
  try {
    const [bookings] = await db.query(
      `SELECT b.*, r.name as roomName FROM bookings b JOIN rooms r ON b.room_id = r.id WHERE b.user_id = ? ORDER BY b.booking_date DESC, b.start_time DESC`,
      [req.params.userId]
    );
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT, () => console.log(`🚀 Server running on http://localhost:${process.env.PORT}`));