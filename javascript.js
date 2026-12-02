const growthForecasts = [12, 45, 5, 78, 15, 35, 62];

function findMax(arr) {
    if (!arr.length) return null;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

function filterHighForecasts(arr, threshold = 20) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > threshold) result.push(arr[i]);
    }
    return result;
}

function calculateSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

function calculateAverage(arr) {
    if (!arr.length) return 0;
    return calculateSum(arr) / arr.length;
}

const userName = prompt('Как вас зовут?') || 'друг';
alert(`Привет, ${userName}! Сейчас я проанализирую прогнозы роста.`);

const maxGrowth = findMax(growthForecasts);
const highForecasts = filterHighForecasts(growthForecasts, 20);
const totalSum = calculateSum(growthForecasts);
const avgGrowth = calculateAverage(growthForecasts);

let lowCount = 0;
for (let i = 0; i < growthForecasts.length; i++) {
    if (growthForecasts[i] <= 5) {
        lowCount++;
    }
}
const lowShare = (lowCount / growthForecasts.length * 100).toFixed(1);

alert(
    `Средний прогнозируемый рост – ${avgGrowth.toFixed(1)}%, ` +
    `${highForecasts.length} прогнозов – высокие.`
);

console.log('=== Лабораторная работа №4 ===');
console.log('Исходный массив прогнозов, %:', growthForecasts);
console.log(`Максимальный прогноз: ${maxGrowth}%`);
console.log(
    `Высокие прогнозы (> 20%): ${highForecasts.join(', ')} ` +
    `(${highForecasts.length} шт.)`
);
console.log(`Сумма всех прогнозов: ${totalSum}%`);
console.log(`Средний прогноз: ${avgGrowth.toFixed(1)}%`);
console.log(`Низких прогнозов (≤ 5%): ${lowCount} шт., доля: ${lowShare}%`);

if (maxGrowth > 50) {
    console.log('Некоторые прогнозы выглядят очень амбициозно!');
}

if (avgGrowth >= 20) {
    console.log('В среднем рынки настроены оптимистично.');
} else if (avgGrowth >= 10) {
    console.log('Умеренный рост — стабильный сценарий.');
} else {
    console.log('Низкие прогнозы — рынки в стагнации.');
}

console.table(
    growthForecasts.map((value, index) => ({
        '№': index + 1,
        'Прогноз, %': value,
        'Высокий (> 20%)': value > 20 ? 'да' : 'нет',
        'Низкий (≤ 5%)': value <= 5 ? 'да' : 'нет'
    }))
);

const STORAGE_KEYS = {
    forecasts: 'futurist.forecasts',
    theme: 'futurist.theme',
    hidden: 'futurist.hidden'
};

const DEFAULT_FORECASTS = [
    {
        id: 'default-1',
        title: 'Медицина',
        description: 'К 2035 году *нейроинтерфейсы* позволят восстанавливать утраченные функции организма и ускорять реабилитацию.',
        probability: 78
    },
    {
        id: 'default-2',
        title: 'Транспорт',
        description: 'К 2045 году *гиперлуп* свяжет крупные города и сократит время в пути в 4–5 раз.',
        probability: 62
    },
    {
        id: 'default-3',
        title: 'Космос',
        description: 'К 2060 году появятся первые *обитаемые колонии* на орбите Земли и на Луне.',
        probability: 45
    }
];

function safeGet(key) {
    try {
        return localStorage.getItem(key);
    } catch (e) {
        console.warn('localStorage недоступен (чтение):', e);
        return null;
    }
}

function safeSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        console.warn('localStorage недоступен (запись):', e);
    }
}

function loadForecasts() {
    const raw = safeGet(STORAGE_KEYS.forecasts);
    if (!raw) return DEFAULT_FORECASTS.map(f => ({ ...f }));
    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
    } catch (e) {
        console.warn('Не удалось распарсить прогнозы, используем defaults:', e);
    }
    return DEFAULT_FORECASTS.map(f => ({ ...f }));
}

function saveForecasts(list) {
    safeSet(STORAGE_KEYS.forecasts, JSON.stringify(list));
}

function loadTheme() {
    return safeGet(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark';
}

function saveTheme(theme) {
    safeSet(STORAGE_KEYS.theme, theme);
}

function loadHidden() {
    return safeGet(STORAGE_KEYS.hidden) === '1';
}

function saveHidden(hidden) {
    safeSet(STORAGE_KEYS.hidden, hidden ? '1' : '0');
}

function generateId() {
    return 'f_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function renderDescription(text) {
    const safe = String(text).replace(/[<>&]/g, c => ({
        '<': '&lt;', '>': '&gt;', '&': '&amp;'
    }[c]));
    return safe.replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
}

function createForecastCard(forecast) {
    const card = document.createElement('article');
    card.className = 'forecast-cell';
    card.dataset.id = forecast.id;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'forecast-delete';
    deleteBtn.setAttribute('aria-label', 'Удалить прогноз');
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', () => deleteForecast(forecast.id));

    const title = document.createElement('h3');
    title.textContent = forecast.title || 'Без названия';

    const desc = document.createElement('p');
    desc.innerHTML = renderDescription(forecast.description || '');

    const prob = document.createElement('p');
    prob.className = 'probability';
    prob.innerHTML = 'Вероятность: <strong>' + Number(forecast.probability) + '%</strong>';

    card.appendChild(deleteBtn);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(prob);
    return card;
}

let forecasts = [];

function renderForecasts() {
    const container = document.getElementById('forecast-list');
    if (!container) {
        console.warn('Элемент не найден: #forecast-list');
        return;
    }
    const oldCards = container.querySelectorAll('.forecast-cell');
    oldCards.forEach(c => c.remove());

    forecasts.forEach(f => container.appendChild(createForecastCard(f)));
}

function addForecast() {
    const desc = prompt('Описание прогноза:');
    if (desc === null) return;
    const descTrimmed = desc.trim();
    if (!descTrimmed) {
        alert('Описание не может быть пустым.');
        return;
    }

    const probRaw = prompt('Вероятность в % (0–100):', '50');
    if (probRaw === null) return;
    const prob = Number(String(probRaw).replace(',', '.'));
    if (!Number.isFinite(prob) || prob < 0 || prob > 100) {
        alert('Вероятность должна быть числом от 0 до 100.');
        return;
    }

    const title = prompt('Название сферы:', 'Новый прогноз');
    if (title === null) return;

    forecasts.push({
        id: generateId(),
        title: title.trim() || 'Без названия',
        description: descTrimmed,
        probability: prob
    });
    saveForecasts(forecasts);
    renderForecasts();
}

function deleteForecast(id) {
    const card = document.querySelector('.forecast-cell[data-id="' + id + '"]');
    if (!card) {
        console.warn('Карточка для удаления не найдена:', id);
        return;
    }
    card.classList.add('removing');
    setTimeout(() => {
        card.remove();
        forecasts = forecasts.filter(f => f.id !== id);
        saveForecasts(forecasts);
    }, 280);
}

function toggleForecastsSection() {
    const container = document.getElementById('forecast-list');
    const btn = document.getElementById('toggle-forecasts');
    if (!container || !btn) {
        console.warn('Элемент не найден: #forecast-list или #toggle-forecasts');
        return;
    }
    const isHidden = container.classList.toggle('hidden');
    saveHidden(isHidden);
    btn.textContent = isHidden ? 'Показать прогнозы' : 'Скрыть прогнозы';
    btn.setAttribute('aria-expanded', String(!isHidden));
}

function applyTheme(theme) {
    const isLight = theme === 'light';
    document.body.classList.toggle('theme-light', isLight);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.textContent = isLight ? '☀ Светлая тема' : '🌙 Тёмная тема';
        btn.setAttribute('aria-pressed', String(isLight));
    }
}

function toggleTheme() {
    const isLight = document.body.classList.contains('theme-light');
    const next = isLight ? 'dark' : 'light';
    applyTheme(next);
    saveTheme(next);
}

function initLab5() {
    const addBtn = document.getElementById('add-forecast');
    const toggleBtn = document.getElementById('toggle-forecasts');
    const themeBtn = document.getElementById('theme-toggle');
    const container = document.getElementById('forecast-list');

    if (!addBtn)    console.warn('Элемент не найден: #add-forecast');
    if (!toggleBtn) console.warn('Элемент не найден: #toggle-forecasts');
    if (!themeBtn)  console.warn('Элемент не найден: #theme-toggle');
    if (!container) console.warn('Элемент не найден: #forecast-list');

    forecasts = loadForecasts();
    renderForecasts();

    applyTheme(loadTheme());

    if (loadHidden() && container) {
        container.classList.add('hidden');
        if (toggleBtn) {
            toggleBtn.textContent = 'Показать прогнозы';
            toggleBtn.setAttribute('aria-expanded', 'false');
        }
    }

    if (addBtn)    addBtn.addEventListener('click', addForecast);
    if (toggleBtn) toggleBtn.addEventListener('click', toggleForecastsSection);
    if (themeBtn)  themeBtn.addEventListener('click', toggleTheme);
}

initLab5();
