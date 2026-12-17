/* Глава 2. Раздел 5. Локальные сети и Ethernet */
(function () {
  // ---- помощники для SVG (только классы из контракта) ----
  function kit(id) {
    var k = {};
    k.svg = function (vb, title, body) {
      return '<svg viewBox="' + vb + '" role="img" aria-labelledby="' + id + '-t"><title id="' + id + '-t">' + title + '</title>' +
        '<defs><marker id="' + id + '-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="label" d="M0 0L10 5L0 10z"/></marker></defs>' +
        body + '</svg>';
    };
    // блок с текстом: класс, x, y, w, h, строки, атрибуты, размер шрифта, значение data-hl
    k.B = function (cls, x, y, w, h, lines, attr, fs, hl) {
      fs = fs || 28;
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
      return '<text class="label ' + (cls || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (fs || 28) + '" ' + (attr || '') + '>' + txt + '</text>';
    };
    // линия (со стрелкой, если arrow = true)
    k.K = function (cls, x1, y1, x2, y2, attr, arrow, hl) {
      return '<line class="link ' + (cls || '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + (arrow ? 'marker-end="url(#' + id + '-arrow)" ' : '') + (hl ? 'data-hl="' + hl + '" ' : '') + (attr || '') + '/>';
    };
    // компьютер: монитор 110×72, подпись снизу (label — на 126 ниже y)
    k.PC = function (x, y, label, attr, hl, fs) {
      var s = '<g ' + (attr || '') + '><rect class="node" x="' + x + '" y="' + y + '" width="110" height="72" rx="8"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        '<rect class="node node--muted" x="' + (x + 12) + '" y="' + (y + 10) + '" width="86" height="52" rx="4"/>' +
        '<rect class="node node--muted" x="' + (x + 47) + '" y="' + (y + 72) + '" width="16" height="14"/>' +
        '<rect class="node node--muted" x="' + (x + 25) + '" y="' + (y + 86) + '" width="60" height="8" rx="3"/>';
      if (label) { s += '<text class="label" x="' + (x + 55) + '" y="' + (y + 132) + '" text-anchor="middle" font-size="' + (fs || 28) + '">' + label + '</text>'; }
      return s + '</g>';
    };
    // сервер/мэйнфрейм (стойка с полосками) 100×130
    k.SRV = function (x, y, label, attr, hl, fs) {
      var s = '<g ' + (attr || '') + '><rect class="node" x="' + x + '" y="' + y + '" width="100" height="130" rx="10"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>';
      for (var i = 0; i < 3; i++) {
        s += '<rect class="node node--muted" x="' + (x + 12) + '" y="' + (y + 14 + i * 38) + '" width="76" height="26" rx="4"/>' +
          '<circle class="node node--accent" cx="' + (x + 76) + '" cy="' + (y + 27 + i * 38) + '" r="5"/>';
      }
      if (label) { s += '<text class="label" x="' + (x + 50) + '" y="' + (y + 172) + '" text-anchor="middle" font-size="' + (fs || 28) + '">' + label + '</text>'; }
      return s + '</g>';
    };
    // коммутатор/маршрутизатор 170×56
    k.SW = function (x, y, label, attr, hl) {
      var s = '<g ' + (attr || '') + '><rect class="node" x="' + x + '" y="' + y + '" width="170" height="56" rx="8"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>';
      for (var i = 0; i < 6; i++) {
        s += '<rect class="node node--muted" x="' + (x + 14 + i * 25) + '" y="' + (y + 28) + '" width="16" height="14" rx="2"/>';
      }
      if (label) { s += '<text class="label" x="' + (x + 85) + '" y="' + (y + 96) + '" text-anchor="middle" font-size="28">' + label + '</text>'; }
      return s + '</g>';
    };
    // облако: ширина около 200, подпись внутри
    k.CLOUD = function (x, y, label, attr, hl) {
      return '<g ' + (attr || '') + '><path class="node node--muted" transform="translate(' + x + ',' + y + ')" d="M45 130 C0 130 0 70 50 70 C50 20 125 10 145 60 C200 50 215 130 160 130 Z"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        '<text class="label" x="' + (x + 105) + '" y="' + (y + 106) + '" text-anchor="middle" font-size="28">' + label + '</text></g>';
    };
    return k;
  }
  // линейная иконка карточки: только контур, цвет задаёт тема
  function ic(d) { return '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  function icard(d, h, p) { return '<div class="icard">' + ic(d) + '<h3>' + h + '</h3>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function quiz(correct, opts, why) {
    return '<div class="quiz" data-widget="quiz" data-correct="' + correct + '"><div class="quiz__opts"><button>' + opts.join('</button><button>') + '</button></div><p class="quiz__why">' + why + '</p></div>';
  }
  function more(t, s) { return '<details class="more"><summary>' + (s || 'Подробнее') + '</summary>' + t + '</details>'; }
  function hero(s, sub) { return '<div class="hero-num"><b>' + s + '</b><span>' + sub + '</span></div>'; }
  function term(t, en, p) { return '<div class="term"><dfn>' + t + '</dfn>' + (en ? '<span class="term__en">' + en + '</span>' : '') + '<p>' + p + '</p></div>'; }
  function fig(s, cap) { return '<figure class="figure figure--hero">' + s + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>'; }
  function figS(s, cap) { return '<figure class="figure">' + s + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>'; }
  var NA = 'node node--accent', NM = 'node node--muted', N = 'node';
  var P = {
    coin: 'M24 4 A20 20 0 1 1 23.9 4 M30 17 C28 13 18 13 18 19 C18 25 30 23 30 29 C30 35 20 35 18 31 M24 9 V13 M24 35 V39',
    users: 'M16 18 A6 6 0 1 1 15.9 18 M4 40 C4 28 28 28 28 40 M34 16 A5 5 0 1 1 33.9 16 M32 27 C42 26 45 34 44 40',
    globe: 'M24 4 A20 20 0 1 1 23.9 4 M4 24 H44 M24 4 C14 14 14 34 24 44 M24 4 C34 14 34 34 24 44',
    person: 'M24 6 A9 9 0 1 1 23.9 6 M7 44 C7 28 41 28 41 44',
    road: 'M14 42 L20 6 M34 42 L28 6 M24 8 V14 M24 21 V27 M24 34 V40',
    page: 'M10 4 H30 L38 12 V44 H10 Z M30 4 V12 H38 M16 22 H32 M16 29 H32 M16 36 H26',
    queue: 'M4 14 H18 V34 H4 Z M20 14 H34 V34 H20 Z M36 14 H44 V34 H36 M10 40 H40',
    shield: 'M24 4 L40 10 V24 C40 34 32 41 24 44 C16 41 8 34 8 24 V10 Z M16 24 L22 30 L33 18',
    chip: 'M12 12 H36 V36 H12 Z M18 18 H30 V30 H18 Z M18 4 V12 M30 4 V12 M18 36 V44 M30 36 V44 M4 18 H12 M4 30 H12 M36 18 H44 M36 30 H44'
  };
  // ---- слайд 27: мини-компьютер (иллюстрация вместо фото) ----
  function figMini() {
    var k = kit('t5-s01'), b = '', i;
    b += '<rect class="node" x="120" y="50" width="640" height="420" rx="18"/><rect class="node node--muted" x="150" y="80" width="580" height="150" rx="10"/>';
    for (i = 0; i < 16; i++) {
      b += '<circle class="' + (i % 3 === 0 ? 'node node--accent' : 'node') + '" cx="' + (175 + i * 34) + '" cy="115" r="9"/><rect class="node" x="' + (166 + i * 34) + '" y="145" width="18" height="48" rx="5"/>';
    }
    b += '<rect class="node node--muted" x="150" y="255" width="580" height="90" rx="10"/><rect class="node" x="180" y="285" width="380" height="30" rx="6"/><circle class="node node--accent" cx="650" cy="300" r="22"/>';
    for (i = 0; i < 5; i++) { b += k.K('', 150, 375 + i * 16, 730, 375 + i * 16); }
    b += '<rect class="node" x="150" y="470" width="30" height="30"/><rect class="node" x="700" y="470" width="30" height="30"/>';
    b += '<rect class="node node--accent" x="825" y="170" width="130" height="130" rx="10"/><rect class="node" x="855" y="200" width="70" height="70" rx="4"/>';
    for (i = 0; i < 4; i++) { b += k.K('', 845 + i * 36, 140, 845 + i * 36, 170) + k.K('', 845 + i * 36, 300, 845 + i * 36, 330); }
    b += k.L(890, 375, 'LSI', '', '', 34) + k.L(440, 545, 'DEC PDP-11', '', '', 36);
    return figS(k.svg('0 0 1000 570', 'Иллюстрация: мини-компьютер DEC PDP-11 с панелью переключателей и большая интегральная схема LSI', b));
  }
  // ---- слайд 28: изолированные компьютеры отделов ----
  function figIsolated() {
    var k = kit('t5-s02'), b = '', i, d = [['Бухгалтерия', 40, 70], ['Склад', 620, 70], ['Производство', 40, 320], ['Отдел кадров', 620, 320]], x, y, c;
    b += '<rect class="link link--dashed" style="fill:none" x="10" y="10" width="1180" height="545" rx="24"/>' + k.L(600, 50, 'Предприятие', '', '', 34);
    for (i = 0; i < 4; i++) {
      x = d[i][1]; y = d[i][2]; c = x + 270;
      b += '<rect class="area" x="' + x + '" y="' + y + '" width="540" height="225" rx="18"/>' + k.L(c, y + 42, d[i][0], '', '', 30);
      b += k.K('', c, y + 120, c - 110, y + 160) + k.K('', c, y + 120, c + 110, y + 160);
      b += '<rect class="node" x="' + (c - 50) + '" y="' + (y + 60) + '" width="100" height="62" rx="8"/><rect class="node node--accent" x="' + (c - 140) + '" y="' + (y + 160) + '" width="60" height="42" rx="6"/><rect class="node node--accent" x="' + (c + 80) + '" y="' + (y + 160) + '" width="60" height="42" rx="6"/>';
    }
    return fig(k.svg('0 0 1200 570', 'Предприятие: у бухгалтерии, склада, производства и отдела кадров свои компьютеры, между ними нет связи', b), 'Данные между отделами переносили вручную');
  }
  // ---- слайд 29: компьютеры отделов объединены в LAN ----
  function figLan() {
    var k = kit('t5-s03'), b = '', i, d = [['Бухгалтерия', 30, 60], ['Склад', 670, 60], ['Производство', 30, 350], ['Отдел кадров', 670, 350]], x, y;
    b += '<rect class="link link--dashed" style="fill:none" x="10" y="10" width="980" height="540" rx="24"/>' + k.L(500, 42, 'Предприятие', '', 'label--muted', 30);
    b += k.K('link--accent', 330, 190, 420, 255, 'style="stroke-width:8"') + k.K('link--accent', 670, 190, 580, 255, 'style="stroke-width:8"') + k.K('link--accent', 330, 400, 420, 330, 'style="stroke-width:8"') + k.K('link--accent', 670, 400, 580, 330, 'style="stroke-width:8"');
    for (i = 0; i < 4; i++) {
      x = d[i][1]; y = d[i][2];
      b += '<rect class="area" x="' + x + '" y="' + y + '" width="300" height="160" rx="16"/><rect class="node" x="' + (x + 100) + '" y="' + (y + 20) + '" width="100" height="62" rx="8"/><rect class="node node--muted" x="' + (x + 112) + '" y="' + (y + 30) + '" width="76" height="42" rx="4"/>' + k.L(x + 150, y + 128, d[i][0], '', '', 30);
    }
    b += k.B(NA, 390, 250, 220, 90, 'Сеть LAN', '', 38);
    return figS(k.svg('0 0 1000 560', 'Четыре отдела предприятия подключены к общей локальной сети LAN', b), 'LAN — Local Area Network');
  }
  // ---- слайд 30: несовместимые сети разных производителей ----
  function figIncompat() {
    var k = kit('t5-s04'), b = '';
    b += k.K('', 340, 280, 470, 280) + k.K('', 730, 280, 860, 280) + k.K('', 600, 350, 600, 425);
    b += k.B(N, 40, 180, 300, 200, ['PDP-11', 'DEC'], '', 48) + k.B(NM, 860, 180, 300, 200, ['System/360', 'IBM'], '', 44) + k.B(NA, 470, 210, 260, 140, ['Устройство', 'сопряжения'], '', 32);
    b += k.L(600, 470, 'Специальное аппаратное', '', '', 34) + k.L(600, 515, 'и программное решение', '', '', 34);
    return fig(k.svg('0 0 1200 550', 'Компьютеры PDP-11 фирмы DEC и System/360 фирмы IBM соединены специальным устройством сопряжения', b), 'Несовместимость: для соединения нужно отдельное устройство');
  }
  // ---- слайд 31: анимация — Ethernet и Token Ring ----
  function animAccess() {
    var k = kit('t5-s05'), b = '', i, cx = [100, 230, 360, 490], nm = ['ПК1', 'ПК2', 'ПК3', 'ПК4'];
    b += k.L(290, 45, 'Ethernet: общая шина', '', '', 32) + k.L(910, 45, 'Token Ring: маркер по кольцу', '', '', 32);
    b += k.K('', 40, 300, 540, 300, 'style="stroke-width:12"');
    for (i = 0; i < 4; i++) {
      b += k.K('', cx[i], 195, cx[i], 300) + k.B(NM, cx[i] - 50, 130, 100, 65, nm[i], i === 0 ? '' : '', 30, i === 0 ? '2' : (i === 1 || i === 3 ? '3' : ''));
    }
    b += '<rect class="node node--accent" x="70" y="284" width="130" height="32" rx="6" data-from="2" data-to="2"/>' +
      k.L(290, 365, 'кадр слышат все', 'data-from="2" data-to="2"', '', 28) + k.L(290, 425, 'Линия свободна — передаю', 'data-from="2" data-to="2"', 'label--accent', 28);
    b += '<rect class="node node--accent" x="200" y="284" width="100" height="32" rx="6" data-from="3" data-to="3"/><rect class="node node--accent" x="280" y="284" width="100" height="32" rx="6" data-from="3" data-to="3"/>' +
      k.L(290, 365, 'Коллизия!', 'data-from="3" data-to="3" font-weight="700"', 'label--accent', 32) + k.L(290, 425, 'Ждём и повторяем позже', 'data-from="3" data-to="3"', '', 28);
    // кольцо
    b += '<circle class="link" cx="910" cy="300" r="120" style="fill:none;stroke-width:8"/>';
    b += k.K('', 910, 155, 910, 180) + k.K('', 1030, 300, 1070, 300) + k.K('', 910, 420, 910, 445) + k.K('', 790, 300, 750, 300);
    b += k.B(NM, 860, 95, 100, 60, 'ПК1', '', 30, '4') + k.B(NM, 1065, 270, 100, 60, 'ПК2', '', 30, '5') + k.B(NM, 860, 445, 100, 60, 'ПК3', '', 30) + k.B(NM, 650, 270, 100, 60, 'ПК4', '', 30);
    b += k.B(NA, 965, 185, 120, 42, 'маркер', 'data-to="4"', 28) + k.B(NA, 985, 365, 120, 42, 'маркер', 'data-from="5"', 28);
    b += k.L(910, 548, 'Передаёт тот, у кого маркер', 'data-from="4" data-to="4"', 'label--accent', 28) + k.L(910, 548, 'Коллизий нет', 'data-from="5"', 'label--accent', 28);
    return {
      svg: k.svg('0 0 1200 570', 'Слева общая шина Ethernet с четырьмя ПК, справа кольцо Token Ring с маркером', b),
      stages: [
        { title: 'Две схемы доступа', text: 'Одну линию делят все. Слева шина Ethernet, справа кольцо Token Ring.' },
        { title: 'Ethernet: линия свободна', text: 'ПК1 слушает линию: свободна — передаёт кадр. Кадр слышат все.' },
        { title: 'Ethernet: коллизия', text: 'ПК2 и ПК4 начали одновременно — столкнулись. Каждый ждёт и повторяет позже.' },
        { title: 'Token Ring: маркер у ПК1', text: 'Передавать может только тот, у кого маркер.' },
        { title: 'Маркер идёт дальше', text: 'Маркер переходит к следующему ПК. Столкновений быть не может.' }
      ]
    };
  }
  // ---- слайд 33: клиент и сервер ----
  function figClient() {
    var k = kit('t5-s07'), b = '', i, c;
    b += k.SRV(450, 20, 'Сервер') + k.K('', 500, 205, 500, 250) + k.K('', 500, 310, 500, 360) + k.K('', 130, 360, 870, 360);
    b += k.B(NA, 350, 250, 300, 60, 'Сетевое устройство', '', 28);
    for (i = 0; i < 4; i++) { c = 130 + i * 247; b += k.K('', c, 360, c, 420) + k.PC(c - 55, 420, 'Клиент ' + (i + 1)); }
    return figS(k.svg('0 0 1000 580', 'Сервер связан через сетевое устройство с четырьмя клиентами', b));
  }
  // ---- слайд 34: рост скорости Ethernet ----
  function figSpeed() {
    var k = kit('t5-s08'), b = '', i, x, h = [35, 100, 165, 230, 290, 320, 340], v = ['10 Мбит/с', '100 Мбит/с', '1 Гбит/с', '10 Гбит/с', '100 Гбит/с', '400 Гбит/с', '800 Гбит/с'],
      n = [['Ethernet', '1983'], ['Fast', 'Ethernet', '1995'], ['Gigabit', '1998'], ['10G', '2002'], ['40/100G', '2010'], ['400G', '2017'], ['800G', '2024']];
    b += k.L(600, 38, 'Скорость Ethernet, логарифмическая шкала: каждый шаг — примерно ×10', '', 'label--muted', 28);
    b += k.K('', 40, 430, 1170, 430);
    for (i = 0; i < 7; i++) {
      x = 62 + i * 158;
      b += '<rect class="' + (i === 6 ? 'node node--accent' : 'node') + '" x="' + x + '" y="' + (430 - h[i]) + '" width="120" height="' + h[i] + '" rx="8"/>' +
        k.L(x + 60, 430 - h[i] - 14, v[i], 'font-weight="700"', '', 26);
      for (var j = 0; j < n[i].length; j++) { b += k.L(x + 60, 466 + j * 32, n[i][j], '', j === n[i].length - 1 ? 'label--muted' : '', 28); }
    }
    return fig(k.svg('0 0 1200 560', 'Столбчатая диаграмма: скорость Ethernet растёт от 10 Мбит/с в 1983 году до 800 Гбит/с в 2024', b));
  }

  COURSE.addSection({
    id: 't5',
    title: 'Локальные сети и Ethernet',
    intro: 'Как микросхемы сделали компьютеры доступными, почему возникла потребность в локальных сетях и как Ethernet победил конкурентов.',
    slides: [
      {
        id: 't5-s01',
        title: 'Микросхемы сделали компьютеры доступными',
        source: 'Раскадровка 27; Глава §2.8.1 (иллюстрация вместо фото)',
        html: '<div class="split">' + term('Мини-компьютер', 'Minicomputer', 'Компактная машина на больших интегральных схемах (LSI), например DEC PDP-11.') + figMini() + '</div>' +
          more('<dfn>Большая интегральная схема</dfn> (LSI — Large-Scale Integration) уместила тысячи элементов на одном кристалле. Компьютер появился у каждого подразделения — и их понадобилось соединить.')
      },
      {
        id: 't5-s02',
        title: 'Компьютер в каждом отделе — но каждый сам по себе',
        source: 'Раскадровка 28; Глава §2.8.2, рис. 2.19',
        html: figIsolated() +
          more('Это <dfn>изоляция компьютеров</dfn>: общих данных нет, их приходится переносить вручную. Отсюда потребность в локальных сетях.')
      },
      {
        id: 't5-s03',
        title: 'Локальная сеть объединяет предприятие',
        source: 'Раскадровка 29; Глава §2.8.3, рис. 2.20',
        html: '<div class="split">' + term('Локальная сеть', 'LAN — Local Area Network', 'Объединяет компьютеры одного предприятия или здания.') + figLan() + '</div>' +
          more('Пример: продажи и склад работают с одной базой данных — остатки обновляются сами.')
      },
      {
        id: 't5-s04',
        title: 'Сначала у каждого производителя — своя сеть',
        source: 'Раскадровка 30; Глава §2.8.4, рис. 2.21',
        html: figIncompat() +
          more('Недостатки нестандартных сетей: несовместимость оборудования, высокая цена и зависимость от производителя. Единые стандарты сняли эти проблемы.')
      },
      {
        id: 't5-s05',
        title: 'Как поделить одну линию на всех',
        source: 'Раскадровка 31; Глава §2.9, рис. 2.22; анимация по этапам',
        html: '<p class="lead">Ethernet: слушаю линию, свободна — передаю. Token Ring: говорит тот, у кого маркер.</p>' +
          more('<dfn>CSMA/CD</dfn> — Carrier Sense Multiple Access with Collision Detection (множественный доступ с контролем несущей и обнаружением коллизий) — метод доступа Ethernet. При столкновении (<dfn>коллизии</dfn>) узлы повторяют передачу позже.'),
        anim: animAccess()
      },
      {
        id: 't5-s06',
        title: 'В какой технологии передаёт только тот, у кого маркер?',
        source: 'Раскадровка 32; пауза-вопрос',
        html: quiz(1, ['Ethernet', 'Token Ring', 'X.25', 'ARPANET'], 'Верно: Б. Token Ring — передаёт только тот, у кого маркер, поэтому коллизий нет. В Ethernet узлы слушают линию и при столкновении повторяют позже.')
      },
      {
        id: 't5-s07',
        title: 'Сервер раздаёт, клиенты пользуются',
        source: 'Раскадровка 33; Глава §2.10, рис. 2.23',
        html: '<div class="split">' + term('Модель «клиент — сервер»', 'Client-Server Model', 'Клиент обращается к службам сервера. Модель появилась с персональными компьютерами.') + figClient() + '</div>' +
          more('Пример тех лет — Novell NetWare. Сегодня так же устроены сайты: браузер — клиент, веб-сервер раздаёт страницы.')
      },
      {
        id: 't5-s08',
        title: 'Ethernet ускорялся в 10 раз за шаг',
        source: 'Раскадровка 34; Глава §2.11, табл. 2.6, рис. 2.24',
        html: figSpeed() +
          more('Ethernet победил дешевизной, простотой и совместимостью. <dfn>Fast Ethernet</dfn> — 100 Мбит/с (1995), <dfn>Gigabit Ethernet</dfn> — 1 Гбит/с (1998).')
      }
    ],
    tests: [
      { questions: [
        { q: 'Какое достижение способствовало появлению LAN?', options: ['WWW', 'DNS', 'HTTP', 'Большие интегральные схемы'], correct: 3, explain: 'Компьютеры стали компактнее и доступнее.', slide: 't5-s01' },
        { q: 'Какой недостаток был у первых нестандартных LAN?', options: ['Несовместимость оборудования разных производителей', 'Невозможность вычислений', 'Отсутствие ресурсов', 'Обязательное использование WAN'], correct: 0, explain: 'Производители использовали собственные интерфейсы и протоколы.', slide: 't5-s04' },
        { q: 'Какая технология использует маркер в логическом кольце?', options: ['Ethernet', 'Token Ring', 'X.25', 'TCP/IP'], correct: 1, explain: 'Маркер даёт узлу право передавать.', slide: 't5-s05' },
        { q: 'Кто предоставляет сетевые ресурсы в модели «клиент — сервер»?', options: ['Сервер', 'Клиент', 'Терминал', 'Модем'], correct: 0, explain: 'Клиент обращается к службам сервера.', slide: 't5-s07' },
        { q: 'Какова скорость Fast Ethernet?', options: ['10 Мбит/с', '1 Гбит/с', '100 Мбит/с', '10 Гбит/с'], correct: 2, explain: 'Это десятикратное увеличение относительно 10 Мбит/с.', slide: 't5-s08' },
        { q: 'Какая проблема возникла, когда компьютер появился в каждом отделе?', options: ['Компьютеры не включались', 'Изоляция: данные приходилось переносить вручную', 'Слишком много кабелей', 'Не хватало розеток'], correct: 1, explain: 'Отсюда потребность в локальной сети.', slide: 't5-s02' }
      ] },
      { questions: [
        { q: 'Что такое LAN?', options: ['Сеть, объединяющая компьютеры на ограниченной территории', 'Глобальная сеть между странами', 'Телефонная сеть', 'Сетевая карта'], correct: 0, explain: 'LAN — Local Area Network, локальная сеть.', slide: 't5-s03' },
        { q: 'Что происходит в Ethernet, если два узла начали передачу одновременно?', options: ['Коллизия — оба повторяют позже', 'Сеть выключается навсегда', 'Побеждает ПК1', 'Передаётся маркер'], correct: 0, explain: 'При коллизии узлы ждут и повторяют передачу.', slide: 't5-s05' },
        { q: 'Какой компьютер на слайде про мини-компьютеры дан как пример?', options: ['DEC PDP-11', 'IBM PC', 'Apple Macintosh', 'Cray-1'], correct: 0, explain: 'DEC PDP-11 — мини-компьютер на больших интегральных схемах.', slide: 't5-s01' },
        { q: 'Что необходимо для соединения несовместимых компьютеров двух производителей?', options: ['Устройство сопряжения', 'Принтер', 'Монитор', 'Игровая приставка'], correct: 0, explain: 'Требуется специальное аппаратное и программное решение.', slide: 't5-s04' },
        { q: 'Какой пример модели «клиент — сервер» тех лет назван?', options: ['Novell NetWare', 'Windows 11', 'ChatGPT', 'Telegram'], correct: 0, explain: 'Novell NetWare. Сегодня так же устроены сайты.', slide: 't5-s07' },
        { q: 'Что способствовало распространению Ethernet?', options: ['Доступная стоимость, стандартизация и рост скорости', 'Один обязательный производитель', 'Запрет других сетей', 'Только военные заказы'], correct: 0, explain: 'Совместимость, доступность и развитие технологии.', slide: 't5-s08' }
      ] },
      { questions: [
        { q: 'Для чего нужен метод доступа?', options: ['Чтобы узлы делили одну линию без путаницы', 'Чтобы шифровать данные', 'Чтобы красить кабели', 'Чтобы хранить файлы'], correct: 0, explain: 'Метод доступа определяет, кто и когда передаёт по общей среде.', slide: 't5-s05' },
        { q: 'Как называется метод доступа в Ethernet?', options: ['CSMA/CD', 'Маркерный доступ', 'Коммутация каналов', 'X.25'], correct: 0, explain: 'CSMA/CD — множественный доступ с контролем несущей и обнаружением коллизий.', slide: 't5-s05' },
        { q: 'Что показывает диаграмма скоростей Ethernet?', options: ['Рост примерно в 10 раз за шаг', 'Падение скорости', 'Постоянную скорость', 'Только цену'], correct: 0, explain: 'Каждый шаг — примерно ×10: 10 Мбит/с → 100 Мбит/с → 1 Гбит/с.', slide: 't5-s08' },
        { q: 'Какая скорость у Ethernet 2024 года на диаграмме?', options: ['800 Гбит/с', '10 Мбит/с', '100 Мбит/с', '1 Гбит/с'], correct: 0, explain: '800G (2024) — последняя ступень диаграммы.', slide: 't5-s08' },
        { q: 'Почему отделам понадобилась локальная сеть?', options: ['Чтобы работать с общими данными без ручного переноса', 'Чтобы удалить компьютеры', 'Чтобы запретить обмен', 'Чтобы уменьшить число пользователей'], correct: 0, explain: 'Общая база данных: продажи и склад видят одни остатки.', slide: 't5-s03' },
        { q: 'Что такое мини-компьютер?', options: ['Компактная машина на больших интегральных схемах', 'Карманный калькулятор', 'Новый вид кабеля', 'Название сети'], correct: 0, explain: 'Мини-компьютер появился благодаря LSI и стал доступен подразделениям.', slide: 't5-s01' }
      ] }
    ],
    terms: [
      { term: 'Мини-компьютер', abbr: 'Minicomputer', def: 'Компактная машина на больших интегральных схемах, доступная подразделениям организаций, например DEC PDP-11.', slide: 't5-s01' },
      { term: 'Большая интегральная схема', abbr: 'LSI — Large-Scale Integration', def: 'Микросхема с тысячами элементов на одном кристалле, сделавшая компьютеры компактными и дешёвыми.', slide: 't5-s01' },
      { term: 'Локальная сеть', abbr: 'LAN — Local Area Network', def: 'Сеть, объединяющая компьютеры на ограниченной территории: в здании, на предприятии.', slide: 't5-s03' },
      { term: 'Метод доступа', def: 'Правило, по которому узлы по очереди передают данные по общей линии.', slide: 't5-s05' },
      { term: 'CSMA/CD', abbr: 'Carrier Sense Multiple Access with Collision Detection', def: 'Метод доступа Ethernet: слушаю линию, если свободна — передаю, при коллизии повторяю позже.', slide: 't5-s05' },
      { term: 'Коллизия', def: 'Столкновение при одновременной передаче двух узлов по общей линии.', slide: 't5-s05' },
      { term: 'Token Ring', abbr: 'Кольцо с маркером', def: 'Технология, где передаёт только тот узел, у кого маркер; коллизий нет.', slide: 't5-s05' },
      { term: 'Модель «клиент — сервер»', abbr: 'Client-Server Model', def: 'Клиент обращается к службам сервера, который предоставляет сетевые ресурсы.', slide: 't5-s07' },
      { term: 'Ethernet', def: 'Технология локальных сетей; скорость выросла с 10 Мбит/с до 800 Гбит/с.', slide: 't5-s08' },
      { term: 'Fast Ethernet', def: 'Версия Ethernet со скоростью 100 Мбит/с (1995).', slide: 't5-s08' },
      { term: 'Gigabit Ethernet', def: 'Версия Ethernet со скоростью 1 Гбит/с (1998).', slide: 't5-s08' }
    ]
  });
})();
