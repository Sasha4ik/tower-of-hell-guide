require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// READ: Отримати всі поради
app.get('/api/tips', (req, res) => {
  try {
    const db = readDB();
    res.json(db.tips);
  } catch (err) {
    res.status(500).json({ error: 'Помилка читання бази даних' });
  }
});

// CREATE: Додати нову пораду
app.post('/api/tips', (req, res) => {
  const { author, tower, text } = req.body;
  if (!author || author.trim().length < 2) {
    return res.status(400).json({ error: 'Нікнейм має містити щонайменше 2 символи.' });
  }
  if (!text || text.trim().length < 5) {
    return res.status(400).json({ error: 'Текст поради має містити щонайменше 5 символів.' });
  }

  const db = readDB();
  const newTip = {
    id: Date.now(),
    author: author.trim(),
    tower: tower ? tower.trim() : 'Загальна',
    text: text.trim()
  };

  db.tips.unshift(newTip);
  writeDB(db);
  res.status(201).json(newTip);
});

// UPDATE: Оновити текст поради
app.put('/api/tips/:id', (req, res) => {
  const id = Number(req.params.id);
  const { text } = req.body;
  if (!text || text.trim().length < 5) {
    return res.status(400).json({ error: 'Новий текст має містити щонайменше 5 символів.' });
  }

  const db = readDB();
  const tip = db.tips.find((t) => t.id === id);
  if (!tip) {
    return res.status(404).json({ error: 'Пораду не знайдено.' });
  }

  tip.text = text.trim();
  writeDB(db);
  res.json(tip);
});

// DELETE: Видалити пораду
app.delete('/api/tips/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  const initialLen = db.tips.length;
  db.tips = db.tips.filter((t) => t.id !== id);

  if (db.tips.length === initialLen) {
    return res.status(404).json({ error: 'Пораду не знайдено.' });
  }

  writeDB(db);
  res.json({ message: 'Пораду видалено' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});