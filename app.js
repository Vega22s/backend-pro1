const con = require('./db');
const express = require('express');
const bcrypt = require('bcrypt');
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- insert by user ----------
app.post('/expenses', (req, res) => {
  const { user_id, item, paid, date } = req.body;
  const sql = 'INSERT INTO expense (user_id, item, paid, date) VALUES (?, ?, ?, ?)';
  con.query(sql, [user_id, item, paid, date], (err, result) => {
    if (err) return res.status(500).send('Insert error');
    res.status(201).send('Inserted');
  });
});

// ---------- Get expenses by user ----------
app.get('/expenses', (req, res) => {
    const userId = req.query.user_id;
    const sql = 'SELECT * FROM expense WHERE user_id = ? ORDER BY date';
    con.query(sql, [userId], (err, results) => {
        if (err) return res.status(500).send('Database error');
        res.json(results);
    });
});

// ---------- Server status ---------
const PORT = 3000;
app.listen(PORT, () => {
    console.log('Server is running at ' + PORT);
});

