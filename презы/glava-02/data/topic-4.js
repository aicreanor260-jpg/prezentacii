/* Глава 2. Раздел 4. ARPANET и X.25 */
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
  // ---- слайд 21: схема ARPANET 1969 на карте США ----
  function figMap() {
    var k = kit('t4-s01'), b = '';
    b += '<path class="area" d="M60 120 L300 100 L560 115 L760 100 L880 70 L940 130 L900 200 L940 260 L880 300 L850 400 L880 470 L820 500 L780 430 L700 420 L660 490 L600 520 L520 470 L430 480 L330 500 L250 470 L150 450 L100 420 L90 330 L60 230 Z"/>';
    b += k.K('link--accent', 140, 230, 380, 260, 'style="stroke-width:8"') + k.K('link--accent', 140, 230, 150, 380, 'style="stroke-width:8"') +
      k.K('link--accent', 140, 230, 250, 430, 'style="stroke-width:8"') + k.K('link--accent', 150, 380, 250, 430, 'style="stroke-width:8"');
    function nd(x, y) { return '<circle class="node node--accent" cx="' + x + '" cy="' + y + '" r="16"/>'; }
    b += nd(140, 230) + nd(380, 260) + nd(150, 380) + nd(250, 430);
    b += k.L(115, 215, 'SRI', '', '', 32, 'end') + k.L(405, 252, 'Utah', '', '', 32, 'start') + k.L(125, 390, 'UCSB', '', '', 32, 'end') + k.L(285, 450, 'UCLA', '', '', 32, 'start');
    b += k.L(600, 548, 'Декабрь 1969', '', 'label--muted', 30);
    return figS(k.svg('0 0 1000 570', 'Схема США: четыре узла ARPANET на западе — SRI, Университет Юты, UCSB и UCLA', b));
  }
  // ---- слайд 22: терминал с первым сообщением ----
  function figLo() {
    var k = kit('t4-s02'), b = '', M = 'style="font-family:monospace"';
    b += '<rect class="node" x="80" y="15" width="1040" height="490" rx="24"/>';
    b += k.L(130, 85, 'ARPANET — 29.10.1969', M, 'label--accent', 38, 'start');
    b += k.L(130, 165, 'UCLA → SRI', M, '', 36, 'start') + k.L(130, 235, 'SEND: LOGIN', M, '', 36, 'start') +
      k.L(130, 295, 'RECEIVED: L', M, '', 36, 'start') + k.L(130, 355, 'RECEIVED: O', M, '', 36, 'start') + k.L(130, 430, 'SYSTEM CRASH', M, 'label--muted', 36, 'start');
    b += k.L(1060, 360, 'LO_', M + ' font-weight="700"', 'label--accent', 150, 'end');
    b += k.L(600, 548, 'Условная реконструкция терминала', '', 'label--muted', 28);
    return fig(k.svg('0 0 1200 570', 'Реконструкция терминала: UCLA передаёт LOGIN, SRI получает L и O, затем сбой', b), '29 октября 1969 года, UCLA → SRI. Хотели передать LOGIN');
  }
  // ---- слайд 23: хосты и IMP ----
  function figImp() {
    var k = kit('t4-s03'), b = '';
    b += k.K('', 95, 90, 150, 240) + k.K('', 95, 470, 150, 320) + k.K('', 905, 90, 850, 240) + k.K('', 905, 470, 850, 320);
    b += k.K('', 205, 250, 445, 150) + k.K('', 205, 270, 445, 410) + k.K('', 555, 150, 795, 250) + k.K('', 555, 410, 795, 270) + k.K('', 205, 280, 795, 280);
    b += k.B(NM, 20, 20, 150, 70, 'Host', '', 32) + k.B(NM, 20, 470, 150, 70, 'Host', '', 32) + k.B(NM, 830, 20, 150, 70, 'Host', '', 32) + k.B(NM, 830, 470, 150, 70, 'Host', '', 32);
    b += k.B(NA, 95, 240, 110, 80, 'IMP', '', 34) + k.B(NA, 795, 240, 110, 80, 'IMP', '', 34) + k.B(NA, 445, 110, 110, 80, 'IMP', '', 34) + k.B(NA, 445, 370, 110, 80, 'IMP', '', 34);
    b += k.B(N, 370, 255, 260, 50, 'Пакетная сеть', '', 30);
    return figS(k.svg('0 0 1000 560', 'Четыре хоста подключены к четырём IMP, IMP связаны между собой пакетной сетью', b));
  }
  // ---- слайд 24: X.25 ----
  function figX25() {
    var k = kit('t4-s04'), b = '', i, p = [[430, 290], [600, 225], [600, 355], [770, 290]];
    b += k.K('', 270, 270, 396, 290) + k.K('', 804, 290, 930, 270);
    b += '<path class="node node--muted" transform="translate(300,45) scale(2.9)" d="M45 130 C0 130 0 70 50 70 C50 20 125 10 145 60 C200 50 215 130 160 130 Z"/>';
    b += k.K('', 430, 290, 600, 225) + k.K('', 430, 290, 600, 355) + k.K('', 600, 225, 770, 290) + k.K('', 600, 355, 770, 290);
    for (i = 0; i < 4; i++) { b += '<circle class="node" cx="' + p[i][0] + '" cy="' + p[i][1] + '" r="34"/>'; }
    b += k.L(600, 300, 'X.25', '', '', 44, 'middle').replace('<text ', '<text font-weight="700" ');
    b += k.B(N, 30, 210, 240, 120, ['DTE', 'Компьютер'], '', 34) + k.B(N, 930, 210, 240, 120, ['DTE', 'Компьютер'], '', 34);
    b += k.L(290, 205, 'DCE', '', 'label--accent', 30) + k.L(910, 205, 'DCE', '', 'label--accent', 30);
    b += k.L(600, 505, 'Глобальная сеть с коммутацией пакетов', '', '', 32);
    return fig(k.svg('0 0 1200 540', 'Два компьютера DTE подключены через оборудование DCE к сети X.25 с коммутацией пакетов', b), 'Надёжно на плохих линиях — но медленно');
  }
  // ---- слайд 25: сетевая ОС на двух компьютерах ----
  function figNos() {
    var k = kit('t4-s05'), b = '', cx = [230, 770], i, j, ly = [70, 164, 258, 352], names = ['Приложения', 'Сетевые функции ОС', 'Локальные функции ОС', 'Аппаратные ресурсы'], cl = [N, NA, NM, NM];
    for (i = 0; i < 2; i++) {
      b += '<rect class="area" x="' + (cx[i] - 200) + '" y="55" width="400" height="415" rx="18"/>' + k.L(cx[i], 40, 'Компьютер ' + (i + 1), '', '', 32);
      for (j = 0; j < 4; j++) { b += k.B(cl[j], cx[i] - 180, ly[j] + 10, 360, 80, names[j], '', 28); }
    }
    b += k.K('link--accent', 230, 470, 230, 520, 'style="stroke-width:8"') + k.K('link--accent', 230, 520, 770, 520, 'style="stroke-width:8"') + k.K('link--accent', 770, 520, 770, 470, 'style="stroke-width:8"');
    b += k.L(500, 575, 'Сетевое взаимодействие', '', 'label--accent', 32);
    return figS(k.svg('0 0 1000 600', 'Два компьютера: приложения, сетевые функции ОС, локальные функции ОС и аппаратура; между ними сетевое взаимодействие', b));
  }

  COURSE.addSection({
    id: 't4',
    title: 'ARPANET и X.25',
    intro: 'Как в 1969 году появилась первая пакетная сеть, чем занимались хосты и IMP, и почему надёжную X.25 со временем вытеснили.',
    slides: [
      {
        id: 't4-s01',
        title: '1969: ARPANET — первая пакетная сеть',
        source: 'Раскадровка 21; Глава §2.5.1 (схема вместо архивной карты)',
        html: '<div class="split">' + term('ARPANET', 'Advanced Research Projects Agency Network', '4 узла к концу 1969 года: UCLA, SRI, UCSB, Университет Юты.') + figMap() + '</div>' +
          more('Проект агентства <dfn>ARPA</dfn> Министерства обороны США. Узлы: Калифорнийский университет в Лос-Анджелесе (UCLA), Стэнфордский исследовательский институт (SRI), Калифорнийский университет в Санта-Барбаре (UCSB) и Университет Юты.')
      },
      {
        id: 't4-s02',
        title: 'Первое сообщение: «LO» — и сбой',
        source: 'Раскадровка 22; Глава §2.5.2, рис. 2.13',
        html: figLo() +
          more('Через час связь восстановили и команду передали полностью. Символично: первое слово Интернета — «Lo» («Смотри!»).')
      },
      {
        id: 't4-s03',
        title: 'Хост считает, IMP передаёт',
        source: 'Раскадровка 23; Глава §2.5.3, рис. 2.15',
        html: '<div class="split">' + term('IMP', 'Interface Message Processor', 'Предок маршрутизатора: принимает пакеты и передаёт их дальше.') + figImp() + '</div>' +
          more('<dfn>Хост</dfn> (Host) — компьютер пользователя. Разделение «вычисления — передача данных» живёт до сих пор.')
      },
      {
        id: 't4-s04',
        title: 'X.25 проверяла каждый шаг',
        source: 'Раскадровка 24; Глава §2.7, рис. 2.17',
        html: figX25() +
          more('Виртуальные соединения, подтверждения, повторы. <dfn>DTE</dfn> (Data Terminal Equipment) — оборудование пользователя, <dfn>DCE</dfn> (Data Circuit-terminating Equipment) — оборудование сети. Когда линии стали цифровыми, проверки стали лишними, и X.25 вытеснили.')
      },
      {
        id: 't4-s05',
        title: 'ОС научилась работать в сети',
        source: 'Раскадровка 25; Глава §2.6, рис. 2.16',
        html: '<div class="split">' + term('Сетевая ОС', 'NOS — Network Operating System', 'Управляет локальными ресурсами и обменом с другими компьютерами.') + figNos() + '</div>'
      }
    ],
    tests: [
      { questions: [
        { q: 'В каком году создана ARPANET?', options: ['1959', '1969', '1976', '1983'], correct: 1, explain: 'В 1969 году сеть объединила исследовательские центры.', slide: 't4-s01' },
        { q: 'Какие символы команды LOGIN удалось передать при первой попытке?', options: ['LOG', 'LOGIN', 'L', 'LO'], correct: 3, explain: 'После двух символов произошёл сбой; позднее команду передали полностью.', slide: 't4-s02' },
        { q: 'Какую функцию выполняли IMP?', options: ['Продвижение пакетов', 'Хранение файлов', 'Все пользовательские вычисления', 'Отображение информации'], correct: 0, explain: 'IMP обеспечивали пакетную коммутацию и сетевое взаимодействие.', slide: 't4-s03' },
        { q: 'Для решения какой проблемы разработана X.25?', options: ['Производительность процессоров', 'Создание веб-страниц', 'Надёжность передачи по некачественным каналам', 'Размер компьютеров'], correct: 2, explain: 'Применялись контроль ошибок, подтверждения и повторная передача.', slide: 't4-s04' },
        { q: 'Какие возможности предоставляют сетевые ОС?', options: ['Исключение любого взаимодействия', 'Удалённый доступ к файлам и совместное использование оборудования', 'Только игры', 'Только печать'], correct: 1, explain: 'Сетевые ОС управляют локальными ресурсами и обеспечивают взаимодействие компьютеров.', slide: 't4-s05' },
        { q: 'Сколько узлов имела ARPANET к концу 1969 года?', options: ['1', '2', '4', '40'], correct: 2, explain: 'UCLA, SRI, UCSB и Университет Юты.', slide: 't4-s01' }
      ] },
      { questions: [
        { q: 'Какое агентство начало проект ARPANET?', options: ['ARPA Министерства обороны США', 'NASA', 'IBM', 'CERN'], correct: 0, explain: 'ARPANET — проект агентства ARPA Минобороны США.', slide: 't4-s01' },
        { q: 'Откуда и куда шло первое сообщение?', options: ['SRI → UCLA', 'UCLA → SRI', 'UCSB → Юта', 'CERN → MIT'], correct: 1, explain: 'UCLA передавала LOGIN в SRI, 29 октября 1969 года.', slide: 't4-s02' },
        { q: 'Что такое хост?', options: ['Компьютер пользователя', 'Модем', 'Кабель', 'Протокол'], correct: 0, explain: 'Хост (Host) — компьютер пользователя; передачей занимается IMP.', slide: 't4-s03' },
        { q: 'В ARPANET пользовательский компьютер занят вычислениями. Какое устройство продвигает пакеты?', options: ['IMP', 'Принтер', 'Монитор', 'Терминал'], correct: 0, explain: 'Архитектура разделяет вычислительные и коммуникационные функции.', slide: 't4-s03' },
        { q: 'Что означают DTE и DCE в X.25?', options: ['Оборудование пользователя и оборудование сети', 'Две версии X.25', 'Два кабеля', 'Два модема'], correct: 0, explain: 'DTE — оборудование пользователя, DCE — оборудование сети.', slide: 't4-s04' },
        { q: 'Что такое NOS?', options: ['Сетевая операционная система', 'Название кабеля', 'Модель терминала', 'Протокол электронной почты'], correct: 0, explain: 'NOS — Network Operating System.', slide: 't4-s05' }
      ] },
      { questions: [
        { q: 'Каков недостаток дополнительных механизмов надёжности X.25?', options: ['Невозможность передачи пакетов', 'Накладные расходы и задержки', 'Отсутствие контроля', 'Невозможность виртуальных соединений'], correct: 1, explain: 'Служебные операции требуют времени и ресурсов.', slide: 't4-s04' },
        { q: 'Почему X.25 со временем вытеснили?', options: ['Линии стали цифровыми, проверки стали лишними', 'Запретили законом', 'Закончились кабели', 'Её никто не знал'], correct: 0, explain: 'На цифровых линиях ошибок стало меньше, и постоянные проверки только замедляли обмен.', slide: 't4-s04' },
        { q: 'Что значит первое слово «Lo» в истории Интернета?', options: ['Смотри!', 'Привет', 'Стоп', 'Старт'], correct: 0, explain: 'Это начало команды LOGIN; символично — «Смотри!».', slide: 't4-s02' },
        { q: 'IMP — предок какого устройства?', options: ['Маршрутизатора', 'Принтера', 'Монитора', 'Мыши'], correct: 0, explain: 'IMP продвигали пакеты, как современный маршрутизатор.', slide: 't4-s03' },
        { q: 'Что из этого есть в слоях сетевой ОС на схеме?', options: ['Сетевые функции ОС', 'Только игры', 'Только принтер', 'Только монитор'], correct: 0, explain: 'Слой сетевых функций добавляет обмен с другими компьютерами к локальным функциям ОС.', slide: 't4-s05' },
        { q: 'Какая сеть появилась в 1969 году как первая пакетная?', options: ['ARPANET', 'X.25', 'Ethernet', 'Token Ring'], correct: 0, explain: 'ARPANET — первая пакетная сеть.', slide: 't4-s01' }
      ] }
    ],
    terms: [
      { term: 'ARPANET', abbr: 'Advanced Research Projects Agency Network', def: 'Первая пакетная сеть (1969), созданная по проекту агентства ARPA Министерства обороны США.', slide: 't4-s01' },
      { term: 'ARPA', abbr: 'Advanced Research Projects Agency — агентство перспективных исследовательских проектов', def: 'Агентство Министерства обороны США, инициировавшее создание ARPANET.', slide: 't4-s01' },
      { term: 'IMP', abbr: 'Interface Message Processor', def: 'Устройство ARPANET, принимавшее и передававшее пакеты; предок маршрутизатора.', slide: 't4-s03' },
      { term: 'Хост', abbr: 'Host', def: 'Компьютер пользователя в сети.', slide: 't4-s03' },
      { term: 'X.25', def: 'Технология глобальных сетей с коммутацией пакетов и контролем ошибок на каждом шаге.', slide: 't4-s04' },
      { term: 'DTE', abbr: 'Data Terminal Equipment', def: 'Оборудование пользователя в сети X.25.', slide: 't4-s04' },
      { term: 'DCE', abbr: 'Data Circuit-terminating Equipment', def: 'Оборудование сети, к которому подключается DTE.', slide: 't4-s04' },
      { term: 'Сетевая операционная система', abbr: 'NOS — Network Operating System', def: 'ОС, управляющая локальными ресурсами и обеспечивающая обмен с другими компьютерами.', slide: 't4-s05' }
    ]
  });
})();
