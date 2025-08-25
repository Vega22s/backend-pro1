const con = require('./db');
const express = require('express');
const bcrypt = require('bcrypt');
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// ---------- Login ----------
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE username = ?';
    con.query(sql, [username], async (err, results) => {
        if (err) return res.status(500).send('Database error');
        if (results.length === 0) return res.status(401).send('User not found');

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);
        if (match) {
            res.json({ id: user.id, username: user.username });
        } else {
            res.status(401).send('Incorrect password');
        }
    });
});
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

// ---------- Generate hashed password ----------
app.get('/password/:pass', (req, res) => {
    const password = req.params.pass;
    bcrypt.hash(password, 10, function (err, hash) {
        if (err) {
            return res.status(500).send('Hashing error');
        }
        res.send(hash);
    });
});
// ---------- delete ----------
app.delete('/expenses/:id', (req, res) => {
    const expenseId = req.params.id;
    const sql = 'DELETE FROM expense WHERE id = ?';
    con.query(sql, [expenseId], (err, result) => {
        if (err) return res.status(500).send('Delete error');
        if (result.affectedRows === 0) {
            return res.status(404).send('Expense not found');
        }
        res.send('Deleted');
    });
});



// ---------- Server starts ---------
const PORT = 3000;
app.listen(PORT, () => {
    console.log('Server is running at ' + PORT);
});
