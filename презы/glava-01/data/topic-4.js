/* Глава 1. Раздел 4. x */
(function () {
  // ---- помощники для SVG (только классы из контракта) ----
  function kit(id) {
    var k = {};
    k.svg = function (vb, title, body) {
      return '<svg viewBox="' + vb + '" role="img" aria-labelledby="' + id + '-t"><title id="' + id + '-t">' + title + '</title>' +
        '<defs><marker id="' + id + '-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="label" d="M0 0L10 5L0 10z"/></marker></defs>' +
        body + '</svg>';
    };
    // блок с текстом: cls, x, y, w, h, строки, атрибуты группы, размер шрифта, значение data-hl
    k.B = function (cls, x, y, w, h, lines, attr, fs, hl) {
      fs = fs || 24;
      if (typeof lines === 'string') { lines = [lines]; }
      var tc = cls.indexOf('accent') >= 0 ? 'label label--on-accent' : 'label';
      var s = '<g ' + (attr || '') + '><rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>';
      for (var i = 0; i < lines.length; i++) {
        var yy = y + h / 2 - (lines.length - 1) * fs * 0.6 + i * fs * 1.2 + fs * 0.35;
        s += '<text class="' + tc + '" x="' + (x + w / 2) + '" y="' + yy + '" text-anchor="middle" font-size="' + fs + '">' + lines[i] + '</text>';
      }
      return s + '</g>';
    };
    // подпись: x, y, текст, атрибуты, класс-модификатор, размер, anchor
    k.L = function (x, y, txt, attr, cls, fs, anchor) {
      return '<text class="label ' + (cls || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (fs || 24) + '" ' + (attr || '') + '>' + txt + '</text>';
    };
    // линия (со стрелкой, если arrow = true)
    k.K = function (cls, x1, y1, x2, y2, attr, arrow, hl) {
      return '<line class="link ' + (cls || '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + (arrow ? 'marker-end="url(#' + id + '-arrow)" ' : '') + (hl ? 'data-hl="' + hl + '" ' : '') + (attr || '') + '/>';
    };
    // значок компьютера: монитор 110×72, стойка, основание; подпись под значком
    k.PC = function (x, y, label, attr, hl) {
      var s = '<g ' + (attr || '') + '><rect class="node" x="' + x + '" y="' + y + '" width="110" height="72" rx="8"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        '<rect class="node node--muted" x="' + (x + 12) + '" y="' + (y + 10) + '" width="86" height="52" rx="4"/>' +
        '<rect class="node node--muted" x="' + (x + 47) + '" y="' + (y + 72) + '" width="16" height="14"/>' +
        '<rect class="node node--muted" x="' + (x + 25) + '" y="' + (y + 86) + '" width="60" height="8" rx="3"/>';
      if (label) { s += '<text class="label" x="' + (x + 55) + '" y="' + (y + 126) + '" text-anchor="middle" font-size="24">' + label + '</text>'; }
      return s + '</g>';
    };
    // значок сервера (стойка с полосками) 100×130
    k.SRV = function (x, y, label, attr, hl) {
      var s = '<g ' + (attr || '') + '><rect class="node" x="' + x + '" y="' + y + '" width="100" height="130" rx="10"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>';
      for (var i = 0; i < 3; i++) {
        s += '<rect class="node node--muted" x="' + (x + 12) + '" y="' + (y + 14 + i * 38) + '" width="76" height="26" rx="4"/>' +
          '<circle class="node node--accent" cx="' + (x + 76) + '" cy="' + (y + 27 + i * 38) + '" r="5"/>';
      }
      if (label) { s += '<text class="label" x="' + (x + 50) + '" y="' + (y + 166) + '" text-anchor="middle" font-size="24">' + label + '</text>'; }
      return s + '</g>';
    };
    // значок коммутатора/маршрутизатора (плоский блок с портами) 170×56
    k.SW = function (x, y, label, attr, hl) {
      var s = '<g ' + (attr || '') + '><rect class="node" x="' + x + '" y="' + y + '" width="170" height="56" rx="8"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>';
      for (var i = 0; i < 6; i++) {
        s += '<rect class="node node--muted" x="' + (x + 14 + i * 25) + '" y="' + (y + 28) + '" width="16" height="14" rx="2"/>';
      }
      if (label) { s += '<text class="label" x="' + (x + 85) + '" y="' + (y + 90) + '" text-anchor="middle" font-size="24">' + label + '</text>'; }
      return s + '</g>';
    };
    // облако сети: ширина около 200, подпись внутри
    k.CLOUD = function (x, y, label, attr, hl) {
      return '<g ' + (attr || '') + '><path class="node node--muted" transform="translate(' + x + ',' + y + ')" d="M45 130 C0 130 0 70 50 70 C50 20 125 10 145 60 C200 50 215 130 160 130 Z"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        '<text class="label" x="' + (x + 105) + '" y="' + (y + 106) + '" text-anchor="middle" font-size="26">' + label + '</text></g>';
    };
    // пакет (конверт) 56×38
    k.PKT = function (x, y, attr, cls) {
      return '<g ' + (attr || '') + '><rect class="' + (cls || 'node node--accent') + '" x="' + x + '" y="' + y + '" width="56" height="38" rx="4"/>' +
        '<path class="link" d="M' + x + ' ' + y + ' L' + (x + 28) + ' ' + (y + 22) + ' L' + (x + 56) + ' ' + y + '" style="stroke:#fff"/></g>';
    };
    return k;
  }

  var N = 'node', NA = 'node node--accent', NM = 'node node--muted';
  var slides = [];

  // Большой текст в SVG (формулы, числа)
  function big(x, y, txt, fs, cls) {
    return '<text class="label ' + (cls || '') + '" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + fs + '" font-weight="700">' + txt + '</text>';
  }

  // ---------- s01 (31): схема-герой ----------
  (function () {
    var k = kit('t4-s01');
    var body = k.B(NA, 30, 40, 340, 250, ['А'], '', 170) +
      k.K('link--accent', 376, 165, 444, 165, 'style="stroke-width:6"', true) +
      k.B(N, 450, 40, 300, 250, ['65'], '', 130) +
      k.K('link--accent', 756, 165, 824, 165, 'style="stroke-width:6"', true) +
      k.B(N, 830, 40, 340, 250, ['01000001'], '', 54) +
      k.L(200, 350, 'символ', '', 'label--muted', 34) + k.L(600, 350, 'код (число)', '', 'label--muted', 34) + k.L(1000, 350, 'байт', '', 'label--muted', 34);
    slides.push({
      id: 't4-s01',
      title: 'Для компьютера буква — это число',
      source: 'Раскадровка 31; Глава §1.5.1',
      html: `<figure class="figure figure--hero">${k.svg('0 0 1200 380', 'Схема: буква А — число 65 — байт 01000001', body)}</figure>
<p class="lead"><dfn>ASCII</dfn> (American Standard Code for Information Interchange — американский стандартный код для обмена информацией): 7 бит, 128 символов, кириллицы нет.</p>
<details class="more"><summary>Подробнее</summary><p>Число, поставленное символу в соответствие, — <dfn>код символа</dfn>; правило соответствия — <dfn>кодировка</dfn>.</p></details>`
    });
  })();

  // ---------- s02 (32): анимация ----------
  (function () {
    var k = kit('t4-s02');
    var ch = ['H', 'E', 'L', 'L', 'O'], cd = [72, 69, 76, 76, 79];
    var by = ['01001000', '01000101', '01001100', '01001100', '01001111'];
    var body = '';
    for (var i = 0; i < 5; i++) {
      var x = 20 + i * 232;
      body += k.B(NA, x, 20, 200, 130, [ch[i]], '', 80, '1') +
        k.K('link--accent', x + 100, 152, x + 100, 213, 'data-from="2"', true) +
        k.B(NM, x, 215, 200, 100, [String(cd[i])], 'data-from="2"', 56, '2') +
        k.K('link--accent', x + 100, 317, x + 100, 378, 'data-from="3"', true) +
        k.B(N, x, 380, 200, 100, [by[i]], 'data-from="3"', 30, '3');
    }
    body += k.L(600, 540, '5 байт = 40 бит', 'data-from="3"', '', 40);
    slides.push({
      id: 't4-s02',
      title: 'HELLO = 5 байт',
      source: 'Раскадровка 32; Глава §1.5.1, рис. 1.15',
      html: `<p class="lead">Один символ ASCII — один байт.</p>`,
      anim: {
        svg: k.svg('0 0 1200 570', 'Схема: буквы HELLO, их коды ASCII и двоичные байты', body),
        stages: [
          { title: 'Буквы', text: 'Слово HELLO состоит из пяти символов.' },
          { title: 'Коды', text: 'Каждой букве соответствует число по таблице ASCII: 72, 69, 76, 76, 79.' },
          { title: 'Двоичные байты', text: 'Каждый код записывается одним байтом: всего 5 байт = 40 бит.' }
        ]
      }
    });
  })();

  // ---------- s03 (33): карточки с иконками ----------
  slides.push({
    id: 't4-s03',
    title: 'Символ «1» ≠ число 1',
    source: 'Раскадровка 33; Глава §1.5.1; тест, задача про 00110001',
    html: `<div class="icards">
<div class="icard"><svg class="icon" viewBox="0 0 48 48"><path d="M16 14 L26 8 V40"/><path d="M14 40 H38"/></svg><h3>Число 1</h3><p class="lead">00000001</p></div>
<div class="icard"><svg class="icon" viewBox="0 0 48 48"><path d="M8 40 L24 8 L40 40"/><path d="M14 28 H34"/></svg><h3>Символ «1»</h3><p class="lead">00110001 (код 49)</p></div>
</div>
<details class="more"><summary>Подробнее</summary><p>Байт 00110001 как двоичное число — 49, а как код ASCII — символ «1». Результат зависит от того, как данные интерпретируют.</p></details>`
  });

  // ---------- s04 (34): термин + схема ----------
  (function () {
    var k = kit('t4-s04');
    var body = k.B(NA, 50, 20, 500, 140, ['П'], '', 110) +
      k.K('link--accent', 300, 164, 300, 246, 'style="stroke-width:6"', true) + k.L(330, 215, 'Unicode: номер', '', '', 30, 'start') +
      k.B(N, 50, 250, 500, 140, ['U+041F'], '', 72) +
      k.K('link--accent', 300, 394, 300, 476, 'style="stroke-width:6"', true) + k.L(330, 445, 'UTF-8: байты', '', '', 30, 'start') +
      k.B(N, 50, 480, 500, 140, ['D0  9F'], '', 72);
    slides.push({
      id: 't4-s04',
      title: 'Unicode даёт номер, UTF-8 записывает его байтами',
      source: 'Раскадровка 34; Глава §1.5.2',
      html: `<div class="split">
<div>
<div class="term"><dfn>Unicode</dfn><span class="term__en">Юникод</span><p>Каждому символу любой письменности — свой номер, <dfn>кодовая точка</dfn>.</p></div>
<div class="term"><dfn>UTF-8</dfn><span class="term__en">Unicode Transformation Format, 8-bit</span><p>Запись этого номера байтами — от 1 до 4.</p></div>
</div>
<figure class="figure">${k.svg('0 0 600 640', 'Схема: буква П — номер U+041F в Unicode — байты D0 9F в UTF-8', body)}</figure>
</div>`
    });
  })();

  // ---------- s05 (35): схема-герой, таблица размеров ----------
  (function () {
    var k = kit('t4-s05');
    var rows = [
      ['A', 'U+0041', '1 байт', ['41']],
      ['Я', 'U+042F', '2 байта', ['D0', 'AF']],
      ['中', 'U+4E2D', '3 байта', ['E4', 'B8', 'AD']],
      ['😀', 'U+1F600', '4 байта', ['F0', '9F', '98', '80']]
    ];
    var body = '';
    rows.forEach(function (r, i) {
      var y = 20 + i * 140;
      body += k.L(90, y + 84, r[0], '', '', 88) + k.L(190, y + 52, r[1], '', '', 32, 'start') + k.L(190, y + 92, r[2], '', 'label--muted', 30, 'start');
      r[3].forEach(function (b, j) { body += k.B(NA, 500 + j * 172, y, 160, 110, [b], '', 46); });
    });
    slides.push({
      id: 't4-s05',
      title: 'Сколько байтов на символ в UTF-8',
      source: 'Раскадровка 35; Глава §1.5.2, табл. 1.8, рис. 1.16',
      html: `<figure class="figure figure--hero">${k.svg('0 0 1200 570', 'Схема: размер символов A, Я, 中 и эмодзи в UTF-8 — от 1 до 4 байтов', body)}<figcaption>Байты — в шестнадцатеричной записи.</figcaption></figure>
<details class="more"><summary>Подробнее</summary><p>UTF-8 совместим с ASCII: первые 128 символов (U+0000 – U+007F) занимают один байт и совпадают с ASCII. U+0080 – U+07FF — 2 байта; U+0800 – U+FFFF — 3; U+10000 – U+10FFFF — 4.</p></details>`
    });
  })();

  // ---------- s06 (36): крупный расчёт + тренажёр UTF-8 ----------
  slides.push({
    id: 't4-s06',
    title: '«Привет» в UTF-8',
    source: 'Раскадровка 36; Глава §1.5.2, табл. 1.9',
    html: `<div class="hero-num"><b>6 × 2 = 12 байт</b><span>6 букв кириллицы по 2 байта = 96 бит</span></div>
<p class="lead">Теперь сами: сколько байтов в строке «Сеть 5G»?</p>
<div data-widget="utf8" data-text="Сеть 5G"></div>
<details class="more"><summary>Подробнее</summary><p>П = D0 9F, р = D1 80, и = D0 B8, в = D0 B2, е = D0 B5, т = D1 82. Это объём только текста: при передаче по сети добавятся заголовки протоколов (шаг 6).</p></details>`
  });

  // ---------- s07 (37): термин + схема ----------
  (function () {
    var k = kit('t4-s07');
    function flower(x, y) {
      var dx = x - 280, dy = y - 280;
      if (dx * dx + dy * dy < 55 * 55) { return '#f4c430'; }
      for (var a = 0; a < 8; a++) {
        var px = 280 + 90 * Math.cos(a * Math.PI / 4), py = 280 + 90 * Math.sin(a * Math.PI / 4);
        if ((x - px) * (x - px) + (y - py) * (y - py) < 65 * 65) { return '#ef8fb0'; }
      }
      return '#9ad28b';
    }
    var body = '<rect x="40" y="40" width="480" height="480" rx="20" style="fill:#9ad28b"/>';
    for (var a = 0; a < 8; a++) {
      body += '<circle cx="' + (280 + 90 * Math.cos(a * Math.PI / 4)) + '" cy="' + (280 + 90 * Math.sin(a * Math.PI / 4)) + '" r="65" style="fill:#ef8fb0"/>';
    }
    body += '<circle cx="280" cy="280" r="55" style="fill:#f4c430"/>';
    body += '<rect class="link link--accent" x="380" y="190" width="80" height="64" fill="none" style="stroke-width:5"/>' +
      k.K('link--dashed', 380, 190, 620, 70) + k.K('link--dashed', 460, 254, 620, 486);
    for (var j = 0; j < 8; j++) {
      for (var i = 0; i < 10; i++) {
        body += '<rect x="' + (620 + i * 52) + '" y="' + (70 + j * 52) + '" width="52" height="52" stroke="#ffffff55" stroke-width="1.5" style="fill:' + flower(380 + i * 8 + 4, 190 + j * 8 + 4) + '"/>';
      }
    }
    body += k.L(880, 570, 'каждый квадрат — пиксель', '', 'label--muted', 40);
    slides.push({
      id: 't4-s07',
      title: 'Картинка — это сетка пикселей',
      source: 'Раскадровка 37; Глава §1.6, рис. 1.18',
      html: `<!-- ВРЕМЕННАЯ схема вместо фото. Заменить после решения пользователя. Промпт для ChatGPT: «Иллюстрация: фрагмент цветной фотографии цветка, правая часть увеличена через лупу, видна сетка квадратных пикселей. Плоский стиль, белый фон, без текста, 16:9.» -->
<div class="split">
<div class="term"><dfn>Пиксель</dfn><span class="term__en">Pixel — Picture Element, элемент изображения</span><p>Один квадрат растрового изображения со своим цветом. Full HD — более 2 миллионов пикселей.</p></div>
<figure class="figure">${k.svg('0 0 1180 600', 'Схема: цветок и его увеличенный фрагмент, разбитый на квадратные пиксели', body)}</figure>
</div>`
    });
  })();

  // ---------- s08 (38): схема-герой, матрица 8 × 8 ----------
  (function () {
    var k = kit('t4-s08');
    var m = ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100'];
    var body = '';
    var c = 62;
    for (var j = 0; j < 8; j++) {
      for (var i = 0; i < 8; i++) {
        var one = m[j].charAt(i) === '1';
        body += '<rect x="' + (20 + i * c) + '" y="' + (20 + j * c) + '" width="' + c + '" height="' + c + '" style="fill:' + (one ? '#0b1020' : '#ffffff') + '"/>';
        body += k.B(one ? NA : NM, 684 + i * c, 20 + j * c, c, c, [one ? '1' : '0'], '', 36).replace('rx="14"', 'rx="2"');
      }
    }
    body += k.K('link--accent', 530, 268, 664, 268, 'style="stroke-width:7"', true) +
      k.L(258, 570, 'Картинка 8 × 8', '', '', 34) + k.L(930, 570, 'Двоичные данные', '', '', 34);
    slides.push({
      id: 't4-s08',
      title: 'Чёрно-белая картинка: 1 бит на пиксель',
      source: 'Раскадровка 38; Глава §1.6.1, рис. 1.19',
      html: `<figure class="figure figure--hero">${k.svg('0 0 1200 600', 'Схема: чёрно-белое изображение 8 × 8 и его запись двоичными данными', body)}</figure>
<p class="lead">8 × 8 пикселей = 64 бита = 8 байт.</p>
<details class="more"><summary>Подробнее</summary><p><dfn>Монохромное изображение</dfn>: 0 — белый, 1 — чёрный. Если на пиксель отвести 8 бит, получится 2⁸ = 256 оттенков серого (0 — чёрный, 255 — белый).</p></details>`
    });
  })();

  // ---------- s09 (39): крупное число + схема + тренажёр RGB ----------
  (function () {
    var k = kit('t4-s09');
    var body = '<rect x="0" y="0" width="600" height="480" rx="24" style="fill:#10131c"/>' +
      '<circle cx="215" cy="190" r="130" style="fill:#ff0000;mix-blend-mode:screen"/>' +
      '<circle cx="385" cy="190" r="130" style="fill:#00ff00;mix-blend-mode:screen"/>' +
      '<circle cx="300" cy="320" r="130" style="fill:#0000ff;mix-blend-mode:screen"/>' +
      '<text x="150" y="160" font-size="52" font-weight="700" text-anchor="middle" style="fill:#fff">R</text>' +
      '<text x="450" y="160" font-size="52" font-weight="700" text-anchor="middle" style="fill:#fff">G</text>' +
      '<text x="300" y="400" font-size="52" font-weight="700" text-anchor="middle" style="fill:#fff">B</text>';
    slides.push({
      id: 't4-s09',
      title: 'Цвет пикселя складывается из трёх каналов',
      source: 'Раскадровка 39; Глава §1.6.3, рис. 1.21',
      html: `<div class="split split--rev">
<figure class="figure">${k.svg('0 0 600 480', 'Схема: красный, зелёный и синий круги при сложении дают жёлтый, пурпурный, голубой и белый', body)}</figure>
<div class="hero-num"><b>24 бита</b><span><dfn>RGB</dfn> (Red, Green, Blue — красный, зелёный, синий): по 8 бит на канал, 16,7 млн цветов</span></div>
</div>
<p class="lead">Двигайте ползунки: цвет #4191E6 — это R = 65, G = 145, B = 230.</p>
<div data-widget="rgb" data-rgb="65,145,230"></div>`
    });
  })();

  // ---------- s10 (40): формула + тренажёр объёма ----------
  slides.push({
    id: 't4-s10',
    title: 'Фото Full HD без сжатия ≈ 6,2 МБ',
    source: 'Раскадровка 40; Глава §1.6.4, формула 1.4',
    html: `<div class="hero-num"><b>V = W · H · D</b><span>ширина × высота × <dfn>глубина цвета</dfn> (бит на пиксель)</span></div>
<div data-widget="imgsize" data-w="1920" data-h="1080" data-bits="24"></div>
<p class="lead">Теперь введите 1280 × 720 × 24 — это кадр HD.</p>
<details class="more"><summary>Подробнее</summary><p>1920 · 1080 · 24 = 49 766 400 бит = 6 220 800 байт ≈ 6,22 МБ. Файл JPEG, PNG или WebP весит меньше благодаря <dfn>сжатию</dfn>.</p></details>`
  });

  // ---------- тесты ----------
  var tests = [
    { questions: [
      { q: 'Сколько битов использует стандарт ASCII для представления символа?', options: ['7 битов — 128 символов', '8 битов — 256 символов', '16 битов', '32 бита'], correct: 0, explain: 'ASCII использует 7 битов, что даёт 2⁷ = 128 различных символов. При хранении символ занимает один байт.', slide: 't4-s01' },
      { q: 'Сколько байтов занимает слово HELLO при хранении по одному байту на символ ASCII?', options: ['10 байт', '5 байт', '40 байт', '3 байта'], correct: 1, explain: 'В слове пять символов, каждый — один байт: 5 байт = 40 бит.', slide: 't4-s02' },
      { q: 'Байт 00110001 в кодировке ASCII — это…', options: ['число 1', 'символ «A»', 'символ «1» (код 49)', 'пробел'], correct: 2, explain: 'Как число 00110001 равно 49, а как код ASCII обозначает символ «1». Данные зависят от способа интерпретации.', slide: 't4-s03' },
      { q: 'В чём основное отличие Unicode от UTF-8?', options: ['Unicode — только для цифр, UTF-8 — для букв', 'Unicode присваивает символам номера, UTF-8 записывает эти номера байтами', 'Это два названия одного стандарта', 'UTF-8 присваивает кодовые точки, а Unicode передаёт сигналы'], correct: 1, explain: 'Unicode определяет номер (кодовую точку) символа, а UTF-8 — какими байтами этот номер записывается.', slide: 't4-s04' },
      { q: 'Сколько байтов занимает буква «Я» в UTF-8?', options: ['1 байт', '2 байта', '3 байта', '4 байта'], correct: 1, explain: 'Кириллица в UTF-8 занимает 2 байта на символ (U+042F → D0 AF).', slide: 't4-s05' },
      { q: 'Сколько битов занимает слово «Привет» в UTF-8?', options: ['48 бит', '96 бит', '12 бит', '192 бита'], correct: 1, explain: '6 символов × 2 байта = 12 байт = 96 бит.', slide: 't4-s06' }
    ] },
    { questions: [
      { q: 'Что такое пиксель?', options: ['Один символ ASCII', 'Единица скорости передачи данных', 'Элемент растрового изображения со своим цветом или яркостью', 'Заголовок сетевого пакета'], correct: 2, explain: 'Пиксель (Picture Element) — отдельный элемент растрового изображения, которому соответствует значение цвета или яркости.', slide: 't4-s07' },
      { q: 'Сколько битов достаточно для одного пикселя простейшего чёрно-белого изображения?', options: ['1 бит', '2 бита', '8 битов', '24 бита'], correct: 0, explain: 'Достаточно одного бита: 0 — белый, 1 — чёрный.', slide: 't4-s08' },
      { q: 'Сколько байтов нужно для чёрно-белого изображения 8 × 8 пикселей?', options: ['64 байта', '16 байт', '8 байт', '1 байт'], correct: 2, explain: '8 · 8 · 1 = 64 бита = 8 байт.', slide: 't4-s08' },
      { q: 'Сколько битов занимает пиксель RGB при 8 битах на каждый канал?', options: ['8 битов', '16 битов', '32 бита', '24 бита'], correct: 3, explain: 'Три канала по 8 бит: 8 + 8 + 8 = 24 бита, то есть 3 байта.', slide: 't4-s09' },
      { q: 'Сколько различных цветов даёт 24 бита на пиксель?', options: ['256', '65 536', '16 777 216', '24 000 000'], correct: 2, explain: '2²⁴ = 16 777 216 цветов.', slide: 't4-s09' },
      { q: 'Чему примерно равен объём несжатого изображения Full HD (1920 × 1080) при 24 битах на пиксель?', options: ['≈ 6,2 МБ', '≈ 2 МБ', '≈ 50 МБ', '≈ 0,6 МБ'], correct: 0, explain: '1920 · 1080 · 24 = 49 766 400 бит ≈ 6,22 МБ.', slide: 't4-s10' }
    ] },
    { questions: [
      { q: 'Почему стандарт ASCII не подходит для русского текста?', options: ['Он использует слишком много битов', 'В нём всего 128 символов, кириллицы среди них нет', 'Он работает только с цифрами', 'Он кодирует только заглавные буквы'], correct: 1, explain: 'ASCII ограничен 128 символами (латиница, цифры, знаки). Для кириллицы нужен Unicode, например в записи UTF-8.', slide: 't4-s01' },
      { q: 'Какой символ занимает в UTF-8 три байта?', options: ['Латинская буква A', 'Русская буква Я', 'Китайский иероглиф 中', 'Цифра 5'], correct: 2, explain: 'Латиница — 1 байт, кириллица — 2, иероглиф — 3, эмодзи — 4.', slide: 't4-s05' },
      { q: 'Какое утверждение о совместимости UTF-8 с ASCII верно?', options: ['Первые 128 символов кодируются одним байтом, как в ASCII', 'Каждый символ UTF-8 занимает ровно четыре байта', 'UTF-8 не совместим с ASCII', 'ASCII-символы в UTF-8 занимают два байта'], correct: 0, explain: 'UTF-8 совместим с ASCII: символы U+0000 – U+007F занимают один байт и имеют те же значения.', slide: 't4-s05' },
      { q: 'Сколько байтов занимает строка «Сеть 5G» в UTF-8?', options: ['7 байт', '8 байт', '11 байт', '14 байт'], correct: 2, explain: 'Кириллица: 4 × 2 = 8 байт; пробел, цифра и латинская буква — по 1 байту. Итого 11 байт.', slide: 't4-s06' },
      { q: 'По какой формуле считают объём несжатого изображения?', options: ['V = W + H + D', 'V = W · H · D', 'V = W · H / D', 'V = (W + H) · D'], correct: 1, explain: 'V = W · H · D: ширина × высота × бит на пиксель.', slide: 't4-s10' },
      { q: 'Чему примерно равен объём несжатого изображения 1280 × 720 при 24 битах на пиксель?', options: ['≈ 0,9 МБ', '≈ 2,76 МБ', '≈ 22 МБ', '≈ 6,2 МБ'], correct: 1, explain: '1280 · 720 · 24 = 22 118 400 бит = 2 764 800 байт ≈ 2,76 МБ.', slide: 't4-s10' }
    ] }
  ];

  var terms = [
    { term: 'Кодировка', abbr: 'Character Encoding', def: 'Правило, по которому каждому символу ставится в соответствие число (код символа).', slide: 't4-s01' },
    { term: 'ASCII', abbr: 'American Standard Code for Information Interchange — американский стандартный код для обмена информацией', def: 'Кодировка, использующая 7 битов для 128 символов: латинские буквы, цифры, знаки и управляющие символы.', slide: 't4-s01' },
    { term: 'Код символа', abbr: 'Character Code', def: 'Число, поставленное в соответствие символу в кодировке (например, «A» = 65).', slide: 't4-s01' },
    { term: 'Unicode', abbr: 'Юникод', def: 'Универсальный стандарт, присваивающий символам разных письменностей уникальные номера — кодовые точки.', slide: 't4-s04' },
    { term: 'Кодовая точка', abbr: 'Code Point, например U+041F', def: 'Уникальный номер символа в стандарте Unicode.', slide: 't4-s04' },
    { term: 'UTF-8', abbr: 'Unicode Transformation Format, 8-bit — формат преобразования Юникода, 8-битный', def: 'Способ записи кодовых точек Unicode последовательностями из одного–четырёх байтов; совместим с ASCII.', slide: 't4-s04' },
    { term: 'Пиксель', abbr: 'Pixel — Picture Element, элемент изображения', def: 'Отдельный элемент растрового изображения с определённым значением цвета или яркости.', slide: 't4-s07' },
    { term: 'Монохромное изображение', abbr: 'Monochrome Image', def: 'Изображение из двух цветов: на пиксель хватает одного бита (0 — белый, 1 — чёрный).', slide: 't4-s08' },
    { term: 'RGB', abbr: 'Red, Green, Blue — красный, зелёный, синий', def: 'Цветовая модель: цвет пикселя получается сложением трёх компонентов; при 8 битах на компонент пиксель занимает 24 бита.', slide: 't4-s09' },
    { term: 'Глубина цвета', abbr: 'Color Depth', def: 'Число битов, отводимых на один пиксель (в формуле объёма — D).', slide: 't4-s10' },
    { term: 'Сжатие', abbr: 'Compression', def: 'Уменьшение размера файла (JPEG, PNG, WebP); реальный размер файла меньше расчётного несжатого.', slide: 't4-s10' }
  ];

  COURSE.addSection({
    id: 't4',
    title: 'Как кодируют текст и картинки',
    intro: 'Компьютер хранит всё числами. Вы увидите, как буквы превращаются в коды ASCII и Unicode, как UTF-8 записывает их байтами, а картинка раскладывается на пиксели и цвета RGB, и научитесь считать объём текста и изображения.',
    slides: slides,
    tests: tests,
    terms: terms
  });
})();
