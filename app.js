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
// ---------- Server status ---------
const PORT = 3000;
app.listen(PORT, () => {
    console.log('Server is running at ' + PORT);
});