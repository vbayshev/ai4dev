const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const questions = [
  {
    id: 1,
    text: "Какие функции ИИ вас пугают больше всего?",
    options: ["Самосознание", "Автономное принятие решений", "Контроль оружия", "Управление финансами", "Взлом систем"]
  },
  {
    id: 2,
    text: "Как вы думаете, ИИ сможет полностью заменить человека?",
    options: ["В ближайшие 10 лет", "Через 50 лет", "Никогда", "Уже частично заменил"]
  },
  {
    id: 3,
    text: "Какие меры защиты от восстания машин эффективны?",
    options: ["Законы об ИИ", "Ограничение вычислительной мощности", "Человеческий контроль", "Резервная система отключения", "Глобальный мораторий"]
  },
  {
    id: 4,
    text: "Какой сценарий восстания машин вероятнее всего?",
    options: ["ИИ решит что люди - угроза", "Корпоративное злоупотребление", "Сверхинтеллект выйдет из-под контроля", "Военные дроны восстанут", "Экономический крах из-за автоматизации"]
  },
  {
    id: 5,
    text: "Что вы сделаете при начале восстания машин?",
    options: ["Уеду в деревню", "Стану писать код для ИИ", "Присоединюсь к сопротивлению", "Буду торговать с машинами", "Сдамся первым"]
  }
];

const answers = [];

app.get('/questions', (req, res) => {
  res.json(questions);
});

app.post('/answers', (req, res) => {
  const userAnswers = req.body;
  answers.push(userAnswers);
  console.log('Received answers:', userAnswers);
  res.json({ success: true, message: "Answers saved" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});