const growthForecasts = [12, 45, 5, 78, 15, 35, 62];

/* ---------- 2. Функции ---------- */

// Максимум в массиве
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
