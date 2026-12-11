// Тестовый мини-курс для проверки движка
COURSE.setMeta({
  teacher: 'Имя Фамилия',
  course: 'Демо-курс «Сети»',
  module: 'Модуль 0. Проверка движка',
  audience: 'Студенты первого курса'
});

var DEMO_SVG =
  '<svg viewBox="0 0 1200 500" role="img" aria-labelledby="d1-s2-t">' +
  '<title id="d1-s2-t">Запрос клиента к серверу через маршрутизатор</title>' +
  '<defs><marker id="d1-s2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">' +
  '<path d="M0 0 L10 5 L0 10 z"/></marker></defs>' +
  '<rect class="area" x="20" y="20" width="1160" height="460" rx="24"/>' +
  '<g data-hl="1"><rect class="node" x="60" y="190" width="260" height="120" rx="18"/>' +
  '<text class="label" x="190" y="260" font-size="30" text-anchor="middle">Клиент</text></g>' +
  '<g data-from="2" data-hl="2"><rect class="node node--accent" x="470" y="190" width="260" height="120" rx="18"/>' +
  '<text class="label label--on-accent" x="600" y="260" font-size="30" text-anchor="middle">Маршрутизатор</text></g>' +
  '<g data-from="3" data-hl="3"><rect class="node" x="880" y="190" width="260" height="120" rx="18"/>' +
  '<text class="label" x="1010" y="260" font-size="30" text-anchor="middle">Сервер</text></g>' +
  '<line class="link link--accent" data-from="2" x1="320" y1="250" x2="465" y2="250" marker-end="url(#d1-s2-arrow)"/>' +
  '<line class="link link--accent" data-from="3" x1="730" y1="250" x2="875" y2="250" marker-end="url(#d1-s2-arrow)"/>' +
  '<path class="link link--dashed" data-from="4" data-hl="4" d="M1010 310 Q 600 460 190 315" marker-end="url(#d1-s2-arrow)"/>' +
  '<text class="label label--muted" data-from="4" x="600" y="430" font-size="26" text-anchor="middle">Ответ</text>' +
  '<text class="label label--muted" data-to="1" x="190" y="360" font-size="26" text-anchor="middle">Исходное состояние</text>' +
  '</svg>';

COURSE.addSection({
  id: 'd1',
  title: 'Раздел 1. Основы',
  intro: 'Здесь проверяются блоки вёрстки, анимация и тест.',
  slides: [
    {
      id: 'd1-s1', title: 'Блоки вёрстки', source: 'PPTX 1',
      html: '<p class="lead">Вводный абзац со <dfn>словарным термином</dfn> внутри.</p>' +
        '<div class="grid-3"><div class="card"><h3>Первый</h3><p>Текст карточки.</p></div>' +
        '<div class="card card--accent"><h3>Второй</h3><ul><li>Пункт</li><li>Ещё пункт</li></ul></div>' +
        '<div class="card"><h3>Третий</h3><p>Короткая строка.</p></div></div>' +
        '<div class="note">Важный вывод: на телефоне колонки идут столбиком.</div>' +
        '<ol class="steps"><li>Первый шаг</li><li>Второй шаг</li><li>Третий шаг</li></ol>'
    },
    {
      id: 'd1-s2', title: 'Запрос и ответ (анимация)', source: 'PPTX 2; DOCX §1',
      html: '<p>Пройдите этапы кнопками или выберите номер этапа.</p>',
      anim: {
        svg: DEMO_SVG,
        stages: [
          { title: 'Исходное состояние', text: 'Есть только клиент, он готов отправить запрос.' },
          { title: 'Появился маршрутизатор', text: 'Запрос уходит в сеть и попадает на маршрутизатор.' },
          { title: 'Запрос дошёл до сервера', text: 'Маршрутизатор пересылает пакет на сервер.' },
          { title: 'Ответ клиенту', text: 'Сервер отправляет ответ обратно по другому маршруту.' }
        ]
      }
    },
    {
      id: 'd1-s3', title: 'Таблица и хронология', source: 'DOCX §2',
      html: '<div class="table-wrap"><table><thead><tr><th>Сеть</th><th>Охват</th><th>Пример применения</th><th>Скорость</th><th>Стоимость</th></tr></thead>' +
        '<tr><td>LAN</td><td>Здание</td><td>Офис, дом, лаборатория с общим принтером</td><td>до 10 Гбит/с</td><td>Низкая</td></tr>' +
        '<tr><td>WAN</td><td>Страны</td><td>Интернет, корпоративные каналы</td><td>разная</td><td>Высокая</td></tr></table></div>' +
        '<ol class="timeline"><li><b>1969</b> ARPANET</li><li><b>1983</b> Переход на TCP/IP</li></ol>' +
        '<details class="more"><summary>Подробнее</summary><p>Полная формулировка.</p></details>'
    }
  ],
  tests: [
    { questions: [
      { q: 'Что делает маршрутизатор?', options: ['Хранит файлы', 'Пересылает пакеты между сетями', 'Рисует схемы', 'Шифрует диск'], correct: 1, explain: 'Он выбирает маршрут пакетов.', slide: 'd1-s2' },
      { q: 'Какая сеть охватывает здание?', options: ['LAN', 'WAN'], correct: 0, explain: 'LAN — локальная сеть.', slide: 'd1-s3' }
    ] },
    { questions: [
      { q: 'Кто отправляет запрос?', options: ['Клиент', 'Сервер', 'Принтер'], correct: 0, explain: 'Запрос инициирует клиент.', slide: 'd1-s2' },
      { q: 'Когда началась ARPANET?', options: ['1969', '1983', '2001'], correct: 0, explain: 'ARPANET появилась в 1969 году.', slide: 'd1-s3' }
    ] }
  ],
  terms: [
    { term: 'Локальная вычислительная сеть', abbr: 'LAN — Local Area Network', def: 'Сеть в пределах здания или кампуса.', slide: 'd1-s3' },
    { term: 'Маршрутизатор', abbr: '', def: 'Устройство, пересылающее пакеты между сетями.', slide: 'd1-s2' }
  ]
});

COURSE.addSection({
  id: 'd2',
  title: 'Раздел 2. Дополнительно',
  intro: 'Второй раздел: ещё слайды, тест и повторяющийся термин.',
  slides: [
    { id: 'd2-s1', title: 'Два столбца', source: 'PPTX 5',
      html: '<div class="grid-2"><div class="card"><h3>Слева</h3><p>Текст.</p></div><div class="card"><h3>Справа</h3><p>Текст.</p></div></div>' },
    { id: 'd2-s2', title: 'Статичная схема', source: 'PPTX 6',
      html: '<figure class="figure"><svg viewBox="0 0 600 200" role="img" aria-label="Два узла"><rect class="node" x="40" y="60" width="200" height="80" rx="14"/><text class="label" x="140" y="110" font-size="26" text-anchor="middle">A</text><line class="link" x1="240" y1="100" x2="360" y2="100"/><rect class="node node--accent" x="360" y="60" width="200" height="80" rx="14"/><text class="label label--on-accent" x="460" y="110" font-size="26" text-anchor="middle">B</text></svg><figcaption>Рис. 1. Два узла</figcaption></figure>' },
    { id: 'd2-s3', title: 'Итоги', source: 'DOCX §9',
      html: '<p class="lead">Короткое резюме раздела.</p><div class="note">Не забудьте пройти тест.</div>' }
  ],
  tests: [
    { questions: [
      { q: 'Сколько узлов на схеме?', options: ['1', '2', '3'], correct: 1, explain: 'Показаны A и B.', slide: 'd2-s2' }
    ] },
    { questions: [
      { q: 'Что показывает рисунок 1?', options: ['Два узла и связь', 'Таблицу'], correct: 0, explain: 'Это схема из двух узлов.', slide: 'd2-s2' }
    ] }
  ],
  terms: [
    { term: 'Маршрутизатор', abbr: '', def: 'Дубликат — должен быть отброшен.', slide: 'd2-s1' },
    { term: 'Узел', abbr: '', def: 'Устройство в сети.', slide: 'd2-s2' }
  ]
});
