# 🧮 iOS Calculator

> Pixel-perfect Apple Calculator clone · Vanilla JS · Zero Dependencies

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-working-32d74b?style=flat-square)

---

## Стек

Чистый ванильный стек без фреймворков и зависимостей — только браузер, только хардкор.

| Технология | Применение |
|---|---|
| HTML5 | Разметка, сетка кнопок |
| CSS3 | Стили, анимации, адаптив |
| CSS Grid | Расположение кнопок |
| CSS Variables | Управление размерами (`--btn-size`, `--gap`) |
| Vanilla JS | Вся логика калькулятора |

---

## Что умеет

- ✅ **4 операции** — сложение, вычитание, умножение, деление
- ✅ **Смена знака** — `±` прямо на текущем числе
- ✅ **Анимации** — staggered `popIn` при загрузке, spring-эффект появления, ripple на кнопках
- ✅ **Адаптив** — CSS vars управляют размерами, работает от 380px до десктопа
- ✅ **Деление на ноль** — обрабатывается с сообщением и автосбросом через 1.5с
- ✅ **iOS Status Bar** — декоративная строка с временем, сигналом, WiFi и батареей

---

## Структура проекта

```
ios-calculator/
├── index.html      · разметка, сетка кнопок
├── style.css       · все стили, анимации
├── reset2.css      · CSS-сброс
├── script.js       · вся логика калькулятора
└── *.jpg           · фавикон
```

---

## Архитектура

Логика держится на 4 переменных состояния:

| Переменная | Тип | Описание |
|---|---|---|
| `currentNumber` | `string` | Текущее число на дисплее и второй операнд. По умолчанию `'0'` |
| `firstNumber` | `string \| null` | Сохраняет первый операнд после нажатия на оператор |
| `operator` | `string \| null` | Текущий оператор: `+` `−` `×` `÷`. `null` если не выбран |
| `shouldReset` | `boolean` | Флаг: следующая цифра заменит дисплей вместо дописывания. Ставится в `true` после `=` |

### Поток данных

```
Нажатие цифры
  → shouldReset? → заменить currentNumber
  → иначе      → дописать к currentNumber
  → updateDisplay()

Нажатие оператора
  → firstNumber = currentNumber
  → operator = выбранный оператор
  → currentNumber = '0'

Нажатие =
  → вычислить result(firstNumber, operator, currentNumber)
  → currentNumber = result
  → shouldReset = true
  → firstNumber = null, operator = null
```

---

## Справочник кнопок

| Кнопка | Тип | Действие |
|---|---|---|
| `÷` `×` `−` `+` | operator | Сохраняет первый операнд, ждёт второй |
| `=` | action | Вычисляет результат |
| `AC` | function | Полный сброс состояния |
| `±` | function | Добавляет / убирает минус у `currentNumber` |
| `,` | function | Добавляет `.` — защита от дублирования |
| `0–9` | digit | Ввод цифры с учётом `shouldReset` |

---

## Роадмап

- [x] Базовые арифметические операции
- [x] Анимации появления и нажатия кнопок
- [x] Защита от деления на ноль
- [ ] Поддержка клавиатуры (keyboard events)
- [ ] Процент `%` с логикой как у Apple (5% от 200 = 10)
- [ ] История вычислений
- [ ] Автоуменьшение шрифта при длинных числах
- [ ] Хаптик-фидбек (Vibration API) на мобиле

---

*Сделано с ❤️ · HTML · CSS · Vanilla JS · Zero Dependencies*