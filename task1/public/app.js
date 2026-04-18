const API_URL = 'http://localhost:3000';

let questions = [];

async function loadQuestions() {
  try {
    const response = await fetch(`${API_URL}/questions`);
    questions = await response.json();
    renderQuestions();
  } catch (error) {
    document.getElementById('loading').textContent = 'Ошибка загрузки вопросов';
  }
}

function renderQuestions() {
  const form = document.getElementById('quiz-form');
  form.style.display = 'block';
  document.getElementById('loading').style.display = 'none';

  questions.forEach(q => {
    const questionBlock = document.createElement('div');
    questionBlock.className = 'question-block';
    questionBlock.dataset.id = q.id;

    const title = document.createElement('h3');
    title.textContent = q.text;
    questionBlock.appendChild(title);

    q.options.forEach(opt => {
      const label = document.createElement('label');
      label.className = 'option';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = `question-${q.id}`;
      checkbox.value = opt;

      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(` ${opt}`));
      questionBlock.appendChild(label);
    });

    form.appendChild(questionBlock);
  });

  document.getElementById('submit-btn').style.display = 'block';
}

function validateForm() {
  const questions = document.querySelectorAll('.question-block');
  for (const q of questions) {
    const checked = q.querySelectorAll('input:checked');
    if (checked.length === 0) {
      return q.querySelector('h3').textContent;
    }
  }
  return null;
}

async function submitAnswers() {
  const error = validateForm();
  if (error) {
    document.getElementById('error').textContent = `Вы не ответили на вопрос: "${error}"`;
    document.getElementById('success').textContent = '';
    return;
  }

  const answers = {};
  questions.forEach(q => {
    const checked = document.querySelectorAll(`input[name="question-${q.id}"]:checked`);
    answers[q.id] = Array.from(checked).map(cb => cb.value);
  });

  try {
    const response = await fetch(`${API_URL}/answers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answers)
    });

    if (response.ok) {
      document.getElementById('quiz-form').style.display = 'none';
      document.getElementById('submit-btn').style.display = 'none';
      document.getElementById('error').textContent = '';
      document.getElementById('success').textContent = 'Спасибо! Ваши ответы сохранены.';
    }
  } catch (error) {
    document.getElementById('error').textContent = 'Ошибка отправки ответов';
  }
}

document.getElementById('submit-btn').addEventListener('click', submitAnswers);

loadQuestions();