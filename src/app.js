const express = require('express');
const { add, sub } = require('./calc');

const app = express();
app.use(express.json());

app.post('/add', (req, res) => {
    const { a, b } = req.body;
    res.json({ result: add(a, b) });
});

app.post('/sub', (req, res) => {
    const { a, b } = req.body;
    res.json({ result: sub(a, b) });
});

app.listen(3000, () => {
    console.log('Calc app started on port 3000');
});