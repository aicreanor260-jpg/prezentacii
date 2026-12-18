/* Глава 5. Раздел 5 (раскадровка) */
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
    // круглый узел с подписью
    k.C = function (cls, cx, cy, r, txt, fs, attr, hl) {
      fs = fs || 32;
      var tc = cls.indexOf('accent') >= 0 ? 'label label--on-accent' : 'label';
      return '<g ' + (attr || '') + '><circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        (txt !== '' && txt != null ? '<text class="' + tc + '" x="' + cx + '" y="' + (cy + fs * 0.35) + '" text-anchor="middle" font-size="' + fs + '">' + txt + '</text>' : '') + '</g>';
    };
    // подпись: x, y, текст, атрибуты, класс-модификатор, размер, anchor
    k.L = function (x, y, txt, attr, cls, fs, anchor) {
      return '<text class="label ' + (cls || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (fs || 28) + '" ' + (attr || '') + '>' + txt + '</text>';
    };
    // линия
    k.K = function (cls, x1, y1, x2, y2, attr, hl) {
      return '<line class="link ' + (cls || '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + (hl ? 'data-hl="' + hl + '" ' : '') + (attr || '') + '/>';
    };
    // маршрутизатор: квадрат с двумя стрелками, s — половина стороны
    k.RT = function (cx, cy, s, attr, hl) {
      var u = s / 50;
      return '<g ' + (attr || '') + '><rect class="node node--accent" x="' + (cx - s) + '" y="' + (cy - s) + '" width="' + (2 * s) + '" height="' + (2 * s) + '" rx="' + (14 * u) + '"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        '<path class="link" style="stroke:#fff;stroke-width:' + (5 * u) + ';fill:none" d="M' + (cx - 30 * u) + ' ' + (cy - 12 * u) + ' H' + (cx + 30 * u) + ' M' + (cx + 18 * u) + ' ' + (cy - 24 * u) + ' L' + (cx + 30 * u) + ' ' + (cy - 12 * u) + ' L' + (cx + 18 * u) + ' ' + cy +
        ' M' + (cx + 30 * u) + ' ' + (cy + 16 * u) + ' H' + (cx - 30 * u) + ' M' + (cx - 18 * u) + ' ' + (cy + 4 * u) + ' L' + (cx - 30 * u) + ' ' + (cy + 16 * u) + ' L' + (cx - 18 * u) + ' ' + (cy + 28 * u) + '"/></g>';
    };
    // компьютер: монитор + стойка, масштаб sc; (x, y) — левый верхний угол, размер 110x94 * sc
    k.PC = function (x, y, sc, attr, hl) {
      return '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')" ' + (attr || '') + '><rect class="node" x="0" y="0" width="110" height="72" rx="8"' + (hl ? ' data-hl="' + hl + '"' : '') + '/>' +
        '<rect class="node node--muted" x="12" y="10" width="86" height="52" rx="4"/><rect class="node node--muted" x="47" y="72" width="16" height="14"/>' +
        '<rect class="node node--muted" x="25" y="86" width="60" height="8" rx="3"/></g>';
    };
    return k;
  }
  function ic(d) { return '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  function icard(d, h, p) { return '<div class="icard">' + ic(d) + '<h3>' + h + '</h3><p>' + p + '</p></div>'; }
  function quiz(correct, opts, why) {
    return '<div class="quiz" data-widget="quiz" data-correct="' + correct + '"><div class="quiz__opts"><button>' + opts.join('</button><button>') + '</button></div><p class="quiz__why">' + why + '</p></div>';
  }
  function more(t, s) { return '<details class="more"><summary>' + (s || 'Подробнее') + '</summary>' + t + '</details>'; }
  function hero(s, sub) { return '<div class="hero-num"><b>' + s + '</b><span>' + sub + '</span></div>'; }
  function term(t, en, p) { return '<div class="term"><dfn>' + t + '</dfn>' + (en ? '<span class="term__en">' + en + '</span>' : '') + '<p>' + p + '</p></div>'; }
  var N = 'node', NA = 'node node--accent', NM = 'node node--muted';

  // ---- слайд 24: адрес принадлежит интерфейсу ----
  function figIface() {
    var k = kit('t5-s01'), b = '';
    b += k.K('', 230, 150, 520, 240, 'style="stroke-width:6"') + k.K('', 970, 150, 680, 240, 'style="stroke-width:6"') + k.K('', 600, 450, 600, 350, 'style="stroke-width:6"');
    b += k.PC(501, 185, 1.8);
    b += k.L(600, 72, 'Компьютер', 'font-weight="700"', '', 44) + k.L(600, 122, '3 интерфейса', '', 'label--muted', 34);
    b += k.B(NA, 60, 30, 340, 120, ['Ethernet 1', '192.168.1.10'], '', 32);
    b += k.B(NA, 800, 30, 340, 120, ['Ethernet 2', '10.0.0.10'], '', 32);
    b += k.B(NA, 430, 450, 340, 110, ['Wi-Fi', '192.168.2.10'], '', 32);
    return '<figure class="figure figure--hero">' + k.svg('0 0 1200 580', 'Компьютер с тремя интерфейсами: Ethernet 1 — 192.168.1.10, Ethernet 2 — 10.0.0.10, Wi-Fi — 192.168.2.10', b) + '</figure>';
  }

  // ---- слайд 25: виды адресации (анимация) ----
  function animCast() {
    var k = kit('t5-s02'), b = '';
    var S = [190, 280], ys = [70, 210, 350, 490], X = 900, i;
    var lit = ['2 3', '1 2', '2 3 4', '2'];   // этапы подсветки получателей 1..4
    var lineHl = ['2 3', '1 2', '2 3 4', '2'];
    // Unicast — этап 1, Broadcast — 2, Multicast — 3, Anycast — 4; приёмники: 1, 2, 3, 4
    var hl = [['2', '3'], ['1', '2'], ['2', '3', '4'], ['2']];
    for (i = 0; i < 4; i++) { b += k.K('', S[0], S[1], X, ys[i], 'style="stroke-width:6"', hl[i].join(' ')); }
    b += k.C(NA, S[0], S[1], 64, 'S', 48);
    for (i = 0; i < 4; i++) { b += k.C(N, X, ys[i], 46, String(i + 1), 40, '', hl[i].join(' ')); }
    var titles = ['Unicast — одному', 'Broadcast — всем в области рассылки', 'Multicast — группе', 'Anycast — ближайшему из группы'];
    for (i = 0; i < 4; i++) { b += k.L(40, 545, titles[i], 'data-from="' + (i + 1) + '" data-to="' + (i + 1) + '" font-weight="700"', '', 38, 'start'); }
    b += k.L(965, 78, 'один адрес', 'data-from="4" data-to="4"', 'label--muted', 28, 'start') + k.L(965, 358, 'один адрес', 'data-from="4" data-to="4"', 'label--muted', 28, 'start');
    return {
      svg: k.svg('0 0 1200 570', 'Отправитель S и четыре получателя: unicast — одному, broadcast — всем, multicast — группе, anycast — ближайшему', b),
      stages: [
        { title: 'Unicast', text: 'Данные предназначены одному конкретному получателю.' },
        { title: 'Broadcast', text: 'Данные получают все устройства в области рассылки, а не весь Интернет.' },
        { title: 'Multicast', text: 'Данные получает определённая группа получателей.' },
        { title: 'Anycast', text: 'Один адрес у нескольких узлов; данные идут одному — обычно ближайшему.' }
      ]
    };
  }

  COURSE.addSection({
    id: 't5',
    title: 'Адресация узлов',
    intro: 'Кому предназначены данные: адрес интерфейса и четыре способа адресации.',
    slides: [
      {
        id: 't5-s01',
        title: 'Адрес принадлежит интерфейсу, а не компьютеру',
        source: 'Раскадровка 24; Глава §5.20, рис. 5.31',
        html: figIface() +
          more('<p><dfn>Сетевой адрес</dfn> (Network Address) — идентификатор объекта назначения. Он закреплён за <dfn>сетевым интерфейсом</dfn>; у каждого интерфейса свои MAC- и IP-адреса, а одному интерфейсу можно назначить несколько IP-адресов.</p>')
      },
      {
        id: 't5-s02',
        title: 'Одному, всем, группе или ближайшему',
        source: 'Раскадровка 25; Глава §5.21, рис. 5.32',
        html: more('<p><dfn>Unicast</dfn> — индивидуальная рассылка. <dfn>Broadcast</dfn> — широковещательная: всем в своём сегменте, а не всему Интернету. <dfn>Multicast</dfn> — групповая, например <dfn>IPTV</dfn> (Internet Protocol Television, телевидение по IP). <dfn>Anycast</dfn> — один адрес у нескольких узлов, как у DNS-серверов (<dfn>DNS</dfn> — Domain Name System, система доменных имён).</p>'),
        anim: animCast()
      },
      {
        id: 't5-s03',
        title: 'IPTV-трансляция для группы абонентов — это…',
        source: 'Раскадровка 26; Глава §5.21.3',
        html: quiz(2, ['Unicast', 'Broadcast', 'Multicast', 'Anycast'], 'Multicast — рассылка определённой группе получателей. Unicast — одному, broadcast — всем в сегменте, anycast — одному ближайшему.')
      },
      {
        id: 't5-s04',
        title: 'Что мы узнали',
        source: 'Раскадровка 27; Глава, итоги',
        html: '<ol class="steps"><li>Сеть описывается графом G = (V, E)</li><li>Физическая и логическая топологии могут различаться</li><li>Full Mesh — N(N−1)/2 линий, звезда — N, дерево — N − 1</li><li>Надёжность = резерв + переключение</li><li>Адрес — у интерфейса; 4 вида адресации</li></ol>' +
          more('<p>Для 30 компьютеров в аудитории при полносвязном соединении нужно 30 · 29 / 2 = 435 кабелей.</p>')
      }
    ],
    tests: [
      { questions: [
        { q: 'Кому принадлежит сетевой адрес (MAC и IP)?', options: ['Всегда компьютеру целиком', 'Сетевому интерфейсу', 'Кабелю', 'Только маршрутизатору'], correct: 1, explain: 'Адреса назначаются интерфейсам; у компьютера их может быть несколько.', slide: 't5-s01' },
        { q: 'IPTV-трансляция для группы абонентов — это…', options: ['Unicast', 'Broadcast', 'Multicast', 'Anycast'], correct: 2, explain: 'Multicast — групповая рассылка.', slide: 't5-s03' },
        { q: 'Что означает broadcast?', options: ['Данные всем устройствам в области рассылки сети', 'Данные одному получателю', 'Данные всему Интернету', 'Данные ближайшему серверу'], correct: 0, explain: 'Broadcast ограничен широковещательной областью, а не всем Интернетом.', slide: 't5-s02' },
        { q: 'Сколько IP-адресов можно назначить одному интерфейсу?', options: ['Только один', 'Только два', 'Несколько', 'Ни одного'], correct: 2, explain: 'Одному интерфейсу можно назначить несколько IP-адресов.', slide: 't5-s01' },
        { q: 'Что описывает топология, а что — адресация?', options: ['Топология — «как соединить», адресация — «кому отправить»', 'Оба описывают скорость', 'Топология — «кому», адресация — «как»', 'Они описывают одно и то же'], correct: 0, explain: 'Топология решает проблему соединений, адресация — определение получателя.', slide: 't5-s04' },
        { q: 'Сколько кабелей нужно, чтобы напрямую соединить каждый с каждым 30 компьютеров?', options: ['30', '60', '435', '870'], correct: 2, explain: '30 · 29 / 2 = 435.', slide: 't5-s04' }
      ] },
      { questions: [
        { q: 'Как называется индивидуальная рассылка — данные одному получателю?', options: ['Multicast', 'Unicast', 'Anycast', 'Broadcast'], correct: 1, explain: 'Unicast — один отправитель и один конкретный получатель.', slide: 't5-s02' },
        { q: 'Какой вид адресации используется для распределённой инфраструктуры DNS-серверов?', options: ['Unicast', 'Broadcast', 'Anycast', 'Multicast'], correct: 2, explain: 'Один адрес у нескольких серверов, данные идут ближайшему.', slide: 't5-s02' },
        { q: 'У компьютера три интерфейса: два Ethernet и Wi-Fi. Сколько у него может быть адресов?', options: ['Один на весь компьютер', 'Минимум по одному на каждый интерфейс', 'Только два', 'Ни одного'], correct: 1, explain: 'Каждый интерфейс получает собственные адреса.', slide: 't5-s01' },
        { q: 'Какой вид адресации определяется механизмами маршрутизации — «ближайший из группы»?', options: ['Anycast', 'Unicast', 'Broadcast', 'Multicast'], correct: 0, explain: 'При anycast выбор получателя зависит от маршрутизации и метрик.', slide: 't5-s02' },
        { q: 'Что утверждает итог по надёжности?', options: ['Надёжность — это только резерв', 'Надёжность = резерв + переключение', 'Надёжность — только цвет кабеля', 'Надёжность зависит только от адреса'], correct: 1, explain: 'Резерв должен подключаться к работе механизмом переключения.', slide: 't5-s04' },
        { q: 'Чему равно число линий в звезде из N узлов (без центра)?', options: ['N', 'N − 1', 'N(N − 1) / 2', '2N'], correct: 0, explain: 'К центру идёт по линии от каждого узла.', slide: 't5-s04' }
      ] },
      { questions: [
        { q: 'Какая рассылка достигает всех устройств в сегменте?', options: ['Unicast', 'Multicast', 'Broadcast', 'Anycast'], correct: 2, explain: 'Это широковещательная рассылка.', slide: 't5-s02' },
        { q: 'Какой из вариантов относится к multicast?', options: ['Загрузка веб-страницы', 'Групповая трансляция IPTV', 'Передача файла на один сервер', 'Удалённое подключение к компьютеру'], correct: 1, explain: 'Мультимедийные трансляции для группы — типичный multicast.', slide: 't5-s02' },
        { q: 'Какая запись относится к адресу интерфейса Wi-Fi на схеме?', options: ['192.168.2.10', 'Ethernet 1', 'G = (V, E)', 'N − 1'], correct: 0, explain: 'На схеме Wi-Fi имел адрес 192.168.2.10.', slide: 't5-s01' },
        { q: 'Какая формула даёт число линий в дереве из N узлов?', options: ['N', 'N + 1', 'N − 1', 'N(N − 1) / 2'], correct: 2, explain: 'В строгом дереве линий на одну меньше, чем узлов.', slide: 't5-s04' },
        { q: 'Что верно про физическую и логическую топологии?', options: ['Всегда совпадают', 'Могут различаться', 'Не связаны с сетью', 'Логическая — это кабель'], correct: 1, explain: 'Пример: hub — физически звезда, логически шина.', slide: 't5-s04' },
        { q: 'Чем broadcast отличается от multicast?', options: ['Broadcast — всем в области рассылки, multicast — только группе', 'Это одно и то же', 'Multicast — всем, broadcast — одному', 'Broadcast — только в Интернете'], correct: 0, explain: 'Группа получателей при multicast задаётся заранее.', slide: 't5-s02' }
      ] }
    ],
    terms: [
      { term: 'Сетевой адрес', abbr: 'Network Address', def: 'Идентификатор, используемый для определения объекта назначения в схеме адресации.', slide: 't5-s01' },
      { term: 'Сетевой интерфейс', def: 'Точка подключения устройства к сети; у интерфейса свои MAC- и IP-адреса.', slide: 't5-s01' },
      { term: 'Unicast', def: 'Индивидуальная рассылка: данные одному конкретному получателю.', slide: 't5-s02' },
      { term: 'Broadcast', def: 'Широковещательная рассылка: данные всем устройствам в области рассылки сети (не всему Интернету).', slide: 't5-s02' },
      { term: 'Multicast', def: 'Групповая рассылка: данные определённой группе получателей.', slide: 't5-s02' },
      { term: 'Anycast', def: 'Произвольная рассылка: один адрес у нескольких узлов, данные доставляются одному из них.', slide: 't5-s02' },
      { term: 'IPTV', abbr: 'Internet Protocol Television — телевидение по IP', def: 'Передача телевизионных каналов по IP-сети; пример multicast.', slide: 't5-s02' },
      { term: 'DNS', abbr: 'Domain Name System — система доменных имён', def: 'Распределённая система, сопоставляющая символьные имена и числовые адреса.', slide: 't5-s02' }
    ]
  });
})();
