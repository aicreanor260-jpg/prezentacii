# Контракт презентаций (общий для всех модулей)

Не менять без согласования с главной сессией. Движок — `презы/engine/deck.css` + `deck.js`.
Каждая презентация — `презы/<модуль>/index.html` + `data/*.js`. Без сборки и зависимостей,
открывается двойным кликом (file://) и на GitHub Pages.

## 1. Подключение (index.html модуля)

```html
<link rel="stylesheet" href="../engine/deck.css">
<script src="../engine/deck.js"></script>          <!-- создаёт window.COURSE -->
<script src="data/course.js"></script>              <!-- COURSE.setMeta({...}) -->
<script src="data/topic-1.js"></script>             <!-- COURSE.addSection({...}) -->
<script src="data/topic-2.js"></script>
<script>COURSE.start();</script>
```

## 2. Данные

```js
COURSE.setMeta({
  teacher: 'Имя Фамилия',         // заглушка допустима, движок покажет как есть
  course: 'Сети',
  module: 'Модуль 1',
  audience: ''                     // необязательно
});

COURSE.addSection({
  id: 't1',                        // латиница, уникально в модуле
  title: 'Название раздела',
  intro: 'Что студент поймёт в разделе (1–2 предложения)',
  slides: [ Slide, ... ],
  tests: [ Variant, Variant, ... ],   // >= 2 содержательно разных варианта
  terms: [ Term, ... ]
});
```

**Slide**
```js
{
  id: 't1-s03',                    // уникально в модуле: <sectionId>-sNN
  title: 'Заголовок слайда',
  source: 'PPTX 3; DOCX §1',       // откуда взято (карта преобразования)
  html: '<p class="lead">…</p>…',  // основное содержание (см. §3)
  anim: Anim                       // необязательно: пошаговая SVG-анимация
}
```

**Anim** — SVG + этапы. Этапы нумеруются с 1 (этап 1 = исходное состояние).
```js
{
  svg: '<svg viewBox="0 0 1200 600" role="img" aria-labelledby="t1-s03-t"><title id="t1-s03-t">…</title> … </svg>',
  stages: [ { title: 'Исходное состояние', text: 'Что видно и почему' }, … ]   // N этапов
}
```
Атрибуты элементов внутри SVG (управляет движок):
- `data-from="k"` — элемент виден начиная с этапа k (без атрибута — виден всегда);
- `data-to="k"` — элемент виден до этапа k включительно;
- `data-hl="k m"` — на этапах k, m элемент подсвечивается (класс `is-hl`).

**Variant** (одна попытка теста)
```js
{ questions: [ { q: 'Вопрос?', options: ['A','B','C','D'], correct: 1, explain: 'Почему', slide: 't1-s03' }, … ] }
```
`correct` — индекс с 0. `slide` — id слайда, где объяснено (для разбора ошибок).

**Term**
```js
{ term: 'Глобальная вычислительная сеть', abbr: 'WAN — Wide Area Network', def: 'Краткое точное определение', slide: 't1-s05' }
```

## 3. Строительные блоки html (классы deck.css)

| Разметка | Что это |
|---|---|
| `<p class="lead">` | вводный крупный абзац |
| `<div class="grid-2">` / `<div class="grid-3">` | колонки (на телефоне — в столбик) |
| `<div class="card">` / `<div class="card card--accent">` | смысловой блок; внутри `<h3>` + текст/список |
| `<div class="note">` | вывод, важное замечание |
| `<ol class="steps">` | нумерованные шаги процесса |
| `<ol class="timeline"><li><b>1969</b> текст</li>…</ol>` | хронология |
| `<div class="table-wrap"><table>…</table></div>` | таблица (локальная горизонтальная прокрутка) |
| `<figure class="figure"><svg…>…</svg><figcaption>…</figcaption></figure>` | статичная SVG-схема |
| `<dfn>Термин</dfn>` | первое появление термина в тексте |
| `<details class="more"><summary>Подробнее</summary>…</details>` | раскрываемая полная формулировка |

Классы для SVG (цвета берутся из темы, сами цвета не задавать):
`.node` (узел/блок), `.node--accent`, `.node--muted`, `.link` (линия связи), `.link--accent`,
`.link--dashed`, `.label` (подпись), `.label--muted`, `.label--on-accent`, `.area` (фоновая зона).
Стрелки: `marker-end="url(#<slideId>-arrow)"`, маркер объявлять в `<defs>` с id, начинающимся с id слайда.
Текст в SVG — `<text>`, не контуры; font-size в единицах viewBox (подписи 22–28, заголовки 30–36).

## 4. Что строит движок сам

Титул (преподаватель → курс → модуль) → программа (список разделов) → для каждого раздела:
слайд-заставка (title + intro) и его slides → тесты по каждому разделу (по слайду на раздел) →
общий словарь (термины всех разделов, по алфавиту, со ссылками) . Плюс диалог «Карта источника»
(slide.source по всем слайдам) и список слайдов.

## 5. Дополнения раздела (логика «как на моём сайте»)

Отдельный файл `data/topic-N.extra.js`, подключается сразу после `topic-N.js`:

```js
COURSE.extend('t1', {
  goals: ['Объяснить, …', 'Различать …', 'Рассчитать …'],   // 3–5 пунктов «после лекции вы сможете»
  remember: ['Главный факт 1', …],                            // 5–8 пунктов «Что запомнить»
  takeaways: { 't1-s01': 'Главный вывод слайда одной фразой', … }  // плашка внизу слайда
});
```
Движок: заставка раздела → «Цель главы» (goals); у слайда — плашка вывода внизу; после тестов — «Что запомнить» (по разделам); словарь; «Вопросы?». Кнопка «Прогон» — автопоказ.

## 6. Оформление модулей 2–6 (тема «Ночь»)

`index.html` подключает `../engine/theme-night.css` и ставит `<body data-theme="emerald|neon|violet|teal|orange">`.
Фоны-иллюстрации: `COURSE.setMeta({ …, scenes: '../engine/img/scenes/mN/' })` — в папке `cover.jpg` и `ch1.jpg`, `ch2.jpg`… по главам.
Движок сам красит последнее слово заголовка в акцент темы. Текст лежит прямо на фоне: `.card` — без рамки, с тонкой линией слева.

## 7. Раскладки и живые блоки (deck.css + widgets.js)

`index.html` подключает `<script src="../engine/widgets.js"></script>` сразу после `deck.js`.
`COURSE.setMeta({ takeaways: false })` — не показывать плашку вывода (когда вывод уже в заголовке).

| Разметка | Что это |
|---|---|
| `<div class="hero-num"><b>2ⁿ</b><span>подпись</span></div>` | крупное число/формула на весь кадр |
| `<div class="split">…левая…<figure class="figure">svg</figure></div>` (`split--rev`) | текст слева, картинка справа |
| `<div class="term"><dfn>Бит</dfn><span class="term__en">Binary Digit</span><p>…</p></div>` | термин крупно |
| `<div class="icards"><div class="icard"><svg class="icon" viewBox="0 0 48 48"><path d="…"/></svg><h3>…</h3><p>…</p></div>…</div>` | карточки с линейными иконками (stroke темы) |
| `<figure class="figure figure--hero">svg</figure>` | схема-герой на всю высоту |
| `<div class="quiz" data-widget="quiz" data-correct="1"><div class="quiz__opts"><button>A</button>…</div><p class="quiz__why">…</p></div>` | вопрос-клик: зелёный/красный, пояснение после верного |
| `<div data-widget="byte" data-value="00110001"></div>` | 8 бит-переключателей → число и символ ASCII |
| `<div data-widget="speed" data-mbit="100" data-gb="2.5"></div>` | время скачивания |
| `<div data-widget="rgb" data-rgb="65,145,230"></div>` | цвет пикселя из R, G, B |
| `<div data-widget="utf8" data-text="Сеть 5G"></div>` | байты текста в UTF-8 по символам |
| `<div data-widget="imgsize" data-w="1280" data-h="720" data-bits="24"></div>` | объём растрового изображения |

### 7.x. Анимации: ширина схемы
- Схема с viewBox шире 2,6 : 1 автоматически получает класс `anim--wide`: на экране шире 900 px она идёт на всю ширину, а этапы, управление и пояснение — компактной «липкой» панелью под ней.
- `<body data-anim="big">` — для глав с короткими пояснениями этапов: схеме отдаётся больше ширины (2,4 : 1 вместо 1,75 : 1). Модули 1–6 его не используют: их длинные пояснения в узкой колонке не влезают в кадр.
