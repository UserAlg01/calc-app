const express = require('express');
const { add, sub, multiply } = require('./calc');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/add', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: add(a, b) });
});

app.post('/sub', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: sub(a, b) });
});

app.post('/multiply', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: multiply(a, b) });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Calc app started on port ${PORT}`);
});