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
