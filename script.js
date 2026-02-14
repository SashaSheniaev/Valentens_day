const heartsLayer = document.getElementById('heartsLayer');
const particlesLayer = document.getElementById('particlesLayer');

const nameInput = document.getElementById('nameInput');
const startDateInput = document.getElementById('startDateInput');
const savePersonalBtn = document.getElementById('savePersonalBtn');
const personalTitle = document.getElementById('personalTitle');
const daysTogether = document.getElementById('daysTogether');
const loveSeconds = document.getElementById('loveSeconds');
const openHeartBtn = document.getElementById('openHeartBtn');
const heartTap = document.getElementById('heartTap');
const typingText = document.getElementById('typingText');
const heartSecret = document.getElementById('heartSecret');

const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const photoFrame = document.getElementById('photoFrame');

const catchField = document.getElementById('catchField');
const runHeart = document.getElementById('runHeart');
const catchResult = document.getElementById('catchResult');
const quizBox = document.getElementById('quizBox');
const complimentBtn = document.getElementById('complimentBtn');
const complimentText = document.getElementById('complimentText');
const shootBtn = document.getElementById('shootBtn');
const arrow = document.getElementById('arrow');
const cupidResult = document.getElementById('cupidResult');

const secretWordInput = document.getElementById('secretWordInput');
const secretWordBtn = document.getElementById('secretWordBtn');
const hoverZone = document.getElementById('hoverZone');
const hoverSecretBtn = document.getElementById('hoverSecretBtn');
const tinySecretHeart = document.getElementById('tinySecretHeart');
const secretScreen = document.getElementById('secretScreen');
const closeSecretScreenBtn = document.getElementById('closeSecretScreenBtn');

const mainModal = document.getElementById('mainModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModalBtn = document.getElementById('closeModalBtn');

const storageKeys = {
  name: 'valentine_name',
  date: 'valentine_date'
};

const confessions = [
  '{name}, рядом с тобой я чувствую себя дома.',
  'Любить тебя, {name}, мой самый красивый выбор.',
  '{name}, с тобой каждый день теплее и светлее.',
  'Ты, {name}, моя любимая история с счастливым продолжением.',
  'Каждое утро рядом с тобой, {name}, как маленькое чудо.'
];

const compliments = [
  'Твоя улыбка умеет лечить усталость.',
  'Ты выглядишь как самая красивая мысль дня.',
  'С тобой даже понедельник становится романтичным.',
  'Ты невероятно тёплый и светлый человек.',
  'Твоё присутствие делает всё лучше.'
];

const quizData = [
  { q: 'Какой момент со мной самый уютный?', a: ['Прогулка', 'Сериалы и плед', 'Любой с тобой'], c: 2 },
  { q: 'Что я выберу вечером?', a: ['Тишину и объятия', 'Шумную вечеринку', 'Тренировку'], c: 0 },
  { q: 'Мой идеальный подарок?', a: ['Внимание', 'Гаджет', 'Носки'], c: 0 },
  { q: 'Как я говорю о чувствах?', a: ['Поступками', 'Только словами', 'Никак'], c: 0 },
  { q: 'Что для меня главное в любви?', a: ['Доверие и забота', 'Соревнование', 'Драма'], c: 0 }
];

let currentName = 'любимый человек';
let relationDate = '';
let typingTimer = null;
let heartTapCount = 0;
let catchDone = false;
let quizIndex = 0;
let quizScore = 0;
let keyBuffer = '';

// Load personalization from localStorage.
function loadPersonalData() {
  const savedName = localStorage.getItem(storageKeys.name);
  const savedDate = localStorage.getItem(storageKeys.date);

  if (savedName) {
    nameInput.value = savedName;
  }

  if (savedDate) {
    startDateInput.value = savedDate;
  }

  applyPersonalData();
}

// Apply personalization values and refresh UI texts.
function applyPersonalData() {
  currentName = nameInput.value.trim() || 'любимый человек';
  relationDate = startDateInput.value;

  localStorage.setItem(storageKeys.name, nameInput.value.trim());
  localStorage.setItem(storageKeys.date, relationDate);

  personalTitle.textContent = `Для тебя, ${currentName}`;
  modalTitle.textContent = `Для ${currentName}`;
  updateDaysTogether();
}

function updateDaysTogether() {
  if (!relationDate) {
    daysTogether.textContent = '0';
    return;
  }

  const start = new Date(`${relationDate}T00:00:00`);
  const now = new Date();
  const days = Math.max(Math.floor((now - start) / (1000 * 60 * 60 * 24)), 0);
  daysTogether.textContent = String(days);
}

function startLoveSecondsCounter() {
  const since = new Date('2024-02-14T00:00:00');
  const tick = () => {
    const seconds = Math.max(Math.floor((Date.now() - since.getTime()) / 1000), 0);
    loveSeconds.textContent = seconds.toLocaleString('ru-RU');
  };

  tick();
  setInterval(tick, 1000);
}

function typeConfession(text, speed = 34) {
  if (typingTimer) {
    clearInterval(typingTimer);
  }

  typingText.textContent = '';
  typingText.classList.add('cursor');

  let i = 0;
  typingTimer = setInterval(() => {
    typingText.textContent = text.slice(0, i + 1);
    i += 1;

    if (i >= text.length) {
      clearInterval(typingTimer);
      typingText.classList.remove('cursor');
      typingTimer = null;
    }
  }, speed);
}

function getRandomConfession() {
  const t = confessions[Math.floor(Math.random() * confessions.length)];
  return t.replaceAll('{name}', currentName);
}

// Small particle burst for wins and secret moments.
function burstAt(container, x = 0, y = 0, count = 18) {
  const colors = ['#ffd6ec', '#ffc0df', '#fff1f8'];

  for (let i = 0; i < count; i += 1) {
    const p = document.createElement('span');
    p.className = 'soft-particle';
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty('--x', `${Math.round((Math.random() - 0.5) * 180)}px`);
    p.style.setProperty('--y', `${Math.round((Math.random() - 0.5) * 180)}px`);
    p.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);

    container.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }
}

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  mainModal.classList.add('show');
  mainModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  mainModal.classList.remove('show');
  mainModal.setAttribute('aria-hidden', 'true');
}

function moveRunHeart(pointerX, pointerY) {
  if (catchDone) {
    return;
  }

  const fieldRect = catchField.getBoundingClientRect();
  const heartRect = runHeart.getBoundingClientRect();
  const cx = heartRect.left + heartRect.width / 2;
  const cy = heartRect.top + heartRect.height / 2;
  const d = Math.hypot(pointerX - cx, pointerY - cy);

  if (d > 110) {
    return;
  }

  const maxX = fieldRect.width - heartRect.width;
  const maxY = fieldRect.height - heartRect.height;
  runHeart.style.left = `${Math.random() * maxX}px`;
  runHeart.style.top = `${Math.random() * maxY}px`;
}

function renderQuiz() {
  if (quizIndex >= quizData.length) {
    const percent = Math.round((quizScore / quizData.length) * 100);
    let level = 'романтический гений';

    if (percent < 80 && percent >= 40) {
      level = 'милый эксперт по моему сердцу';
    }

    if (percent < 40) {
      level = 'ученик любви, но очень перспективный';
    }

    quizBox.innerHTML = `
      <p class="quiz-question">${currentName}, твой результат: <strong>${percent}%</strong></p>
      <p class="quiz-progress">Статус: ${level}</p>
      <button class="btn ghost" id="restartQuizBtn" type="button">Пройти снова</button>
    `;

    document.getElementById('restartQuizBtn').addEventListener('click', () => {
      quizIndex = 0;
      quizScore = 0;
      renderQuiz();
    });

    return;
  }

  const item = quizData[quizIndex];
  const options = item.a.map((opt, idx) => (
    `<button class="quiz-option" type="button" data-idx="${idx}">${opt}</button>`
  )).join('');

  quizBox.innerHTML = `
    <p class="quiz-progress">Вопрос ${quizIndex + 1} из ${quizData.length}</p>
    <p class="quiz-question">${item.q}</p>
    <div class="quiz-options">${options}</div>
  `;

  quizBox.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.idx);
      if (picked === item.c) {
        quizScore += 1;
      }
      quizIndex += 1;
      renderQuiz();
    });
  });
}

function spawnBackgroundHearts(total = 26) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < total; i += 1) {
    const h = document.createElement('span');
    h.className = 'floating-heart';
    h.textContent = '❤';
    h.style.left = `${Math.random() * 100}%`;
    h.style.setProperty('--size', `${11 + Math.random() * 18}px`);
    h.style.setProperty('--dur', `${10 + Math.random() * 12}s`);
    h.style.setProperty('--delay', `${Math.random() * -16}s`);
    h.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 90)}px`);
    fragment.appendChild(h);
  }
  heartsLayer.appendChild(fragment);
}

function setupParallax() {
  const heroBox = document.getElementById('heroBox');
  window.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    heroBox.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
}

savePersonalBtn.addEventListener('click', applyPersonalData);

openHeartBtn.addEventListener('click', () => {
  heartTap.classList.remove('open');
  void heartTap.offsetWidth;
  heartTap.classList.add('open');

  typeConfession(getRandomConfession());
  burstAt(particlesLayer, window.innerWidth / 2, window.innerHeight / 2, 26);
});

heartTap.addEventListener('click', () => {
  heartTapCount += 1;
  if (heartTapCount >= 5) {
    heartSecret.classList.add('show');
  }
});

photoInput.addEventListener('change', () => {
  const file = photoInput.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    photoPreview.src = String(reader.result);
    photoFrame.classList.add('show');
  };
  reader.readAsDataURL(file);
});

catchField.addEventListener('pointermove', (event) => {
  moveRunHeart(event.clientX, event.clientY);
});

catchField.addEventListener('pointerdown', (event) => {
  moveRunHeart(event.clientX, event.clientY);
});

runHeart.addEventListener('click', () => {
  catchDone = true;
  catchResult.classList.add('show');
  burstAt(catchField, runHeart.offsetLeft + 30, runHeart.offsetTop + 30, 20);
});

complimentBtn.addEventListener('click', () => {
  const phrase = compliments[Math.floor(Math.random() * compliments.length)];
  complimentText.textContent = `${currentName}, ${phrase}`;
  complimentText.classList.add('show');
});

shootBtn.addEventListener('click', () => {
  arrow.classList.remove('fly');
  void arrow.offsetWidth;
  arrow.classList.add('fly');

  setTimeout(() => {
    cupidResult.classList.add('show');
    burstAt(document.getElementById('cupidStage'), 260, 60, 16);
  }, 650);
});

secretWordBtn.addEventListener('click', () => {
  if (secretWordInput.value.trim().toUpperCase() === 'LOVE') {
    secretScreen.classList.add('show');
    secretScreen.setAttribute('aria-hidden', 'false');
  } else {
    openModal('Почти', 'Нужен правильный секретный код.');
  }
});

function showHoverSecretButton() {
  hoverSecretBtn.classList.add('show');
  setTimeout(() => hoverSecretBtn.classList.remove('show'), 4500);
}

hoverZone.addEventListener('mouseenter', showHoverSecretButton);
hoverZone.addEventListener('click', showHoverSecretButton);

hoverSecretBtn.addEventListener('click', () => {
  openModal('Секрет найден', `${currentName}, у тебя талант находить магию в деталях.`);
});

tinySecretHeart.addEventListener('click', () => {
  openModal('Бонусное признание', `${currentName}, ты мой самый нежный секрет и моя любимая радость.`);
});

// Detect keyboard combo L + O + V + E to trigger love explosion.
document.addEventListener('keydown', (event) => {
  keyBuffer += event.key.toUpperCase();
  keyBuffer = keyBuffer.slice(-4);

  if (keyBuffer === 'LOVE') {
    burstAt(particlesLayer, window.innerWidth / 2, window.innerHeight / 2, 60);
    openModal('LOVE-комбо!', 'Взрыв любви активирован. Сердце перегружено нежностью.');
  }

  if (event.key === 'Escape') {
    closeModal();
    secretScreen.classList.remove('show');
    secretScreen.setAttribute('aria-hidden', 'true');
  }
});

document.getElementById('hugBtn').addEventListener('click', () => {
  openModal('С любовью', `${currentName}, сегодня и всегда я выбираю тебя.`);
});

closeModalBtn.addEventListener('click', closeModal);
mainModal.addEventListener('click', (event) => {
  if (event.target === mainModal) {
    closeModal();
  }
});

closeSecretScreenBtn.addEventListener('click', () => {
  secretScreen.classList.remove('show');
  secretScreen.setAttribute('aria-hidden', 'true');
});

loadPersonalData();
renderQuiz();
startLoveSecondsCounter();
spawnBackgroundHearts();
setupParallax();
setInterval(updateDaysTogether, 60000);
