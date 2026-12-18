/* Глава 5. Раздел 3 (раскадровка) */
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

  // ---- слайд 11: шесть базовых схем ----
  function figSix() {
    var k = kit('t3-s01'), b = '', i, j;
    var names = ['Полносвязная', 'Ячеистая', 'Кольцо', 'Звезда', 'Дерево', 'Шина'];
    var hex = [[0, -95], [82, -47], [82, 47], [0, 95], [-82, 47], [-82, -47]];
    var star = [[0, -95], [90, -29], [56, 77], [-56, 77], [-90, -29]];
    var tree = [[0, -95], [-70, -20], [70, -20], [-105, 70], [-35, 70], [35, 70], [105, 70]];
    function nodes(cx, cy, pts) { var s = ''; pts.forEach(function (p) { s += k.C(N, cx + p[0], cy + p[1], 20, ''); }); return s; }
    function edge(cx, cy, p, q, w) { return k.K('', cx + p[0], cy + p[1], cx + q[0], cy + q[1], w ? 'style="stroke-width:' + w + '"' : ''); }
    for (i = 0; i < 6; i++) {
      var x = 10 + (i % 3) * 400, y = 10 + Math.floor(i / 3) * 320, cx = x + 190, cy = y + 130;
      b += '<rect class="area" x="' + x + '" y="' + y + '" width="380" height="300" rx="22"/>';
      if (i === 0) {
        for (j = 0; j < 6; j++) { for (var m = j + 1; m < 6; m++) { b += edge(cx, cy, hex[j], hex[m], 3); } }
        b += nodes(cx, cy, hex);
      } else if (i === 1 || i === 2) {
        for (j = 0; j < 6; j++) { b += edge(cx, cy, hex[j], hex[(j + 1) % 6]); }
        if (i === 1) { b += edge(cx, cy, hex[0], hex[3]) + edge(cx, cy, hex[1], hex[4]); }
        b += nodes(cx, cy, hex);
      } else if (i === 3) {
        for (j = 0; j < 5; j++) { b += edge(cx, cy, [0, 0], star[j]); }
        b += nodes(cx, cy, star) + k.C(NA, cx, cy, 28, '');
      } else if (i === 4) {
        b += edge(cx, cy, tree[0], tree[1]) + edge(cx, cy, tree[0], tree[2]) + edge(cx, cy, tree[1], tree[3]) + edge(cx, cy, tree[1], tree[4]) + edge(cx, cy, tree[2], tree[5]) + edge(cx, cy, tree[2], tree[6]);
        b += nodes(cx, cy, tree.slice(3)) + k.C(NA, cx, cy - 95, 22, '') + k.C(NM, cx - 70, cy - 20, 20, '') + k.C(NM, cx + 70, cy - 20, 20, '');
      } else {
        b += k.K('', cx - 150, cy + 25, cx + 150, cy + 25, 'style="stroke-width:9"');
        [-100, 0, 100].forEach(function (dx) { b += edge(cx, cy, [dx, -60], [dx, 25]) + k.C(N, cx + dx, cy - 60, 20, ''); });
        [-50, 50].forEach(function (dx) { b += edge(cx, cy, [dx, 25], [dx, 90]) + k.C(N, cx + dx, cy + 90, 20, ''); });
      }
      b += k.L(cx, y + 278, names[i], 'font-weight="700"', '', 34);
    }
    return '<figure class="figure figure--hero">' + k.svg('0 0 1200 640', 'Шесть базовых схем соединения: полносвязная, ячеистая, кольцо, звезда, дерево, шина', b) + '</figure>';
  }

  // ---- слайд 14: Partial Mesh ----
  function figPartial() {
    var k = kit('t3-s04'), b = '';
    var P = [[600, 80], [880, 190], [880, 410], [600, 520], [320, 410], [320, 190]];
    var solid = [[0, 1], [0, 5], [5, 4], [4, 3], [3, 2], [2, 1], [0, 3], [1, 4], [1, 3]];
    var gone = [[0, 2], [0, 4], [1, 5], [2, 4], [2, 5], [3, 5]];
    function ed(p, cls, st) { return k.K(cls, P[p[0]][0], P[p[0]][1], P[p[1]][0], P[p[1]][1], 'style="' + st + '"'); }
    gone.forEach(function (p) { b += ed(p, 'link--dashed', 'stroke-width:4;opacity:.35'); });
    solid.forEach(function (p) { b += ed(p, '', 'stroke-width:6'); });
    P.forEach(function (p, i) { b += k.B(NA, p[0] - 62, p[1] - 36, 124, 72, 'R' + (i + 1), '', 36); });
    b += k.K('', 20, 270, 80, 270, 'style="stroke-width:6"') + k.L(95, 280, 'проложены', '', '', 30, 'start');
    b += k.K('link--dashed', 20, 330, 80, 330, 'style="stroke-width:4;opacity:.45"') + k.L(95, 340, 'не нужны', '', 'label--muted', 30, 'start');
    b += k.L(1175, 275, '6 узлов', '', 'label--muted', 40, 'end') + k.L(1175, 345, '9 линий', 'font-weight="700"', 'label--accent', 60, 'end') + k.L(1175, 395, 'вместо 15', '', 'label--muted', 36, 'end');
    return '<figure class="figure figure--hero">' + k.svg('0 0 1200 580', 'Ячеистая топология из шести маршрутизаторов R1–R6: 9 линий вместо 15', b) + '</figure>';
  }

  // ---- слайд 15: шина ----
  function figBus() {
    var k = kit('t3-s05'), b = '', xs = [130, 265, 400, 535, 670], i;
    for (i = 0; i < 5; i++) { b += k.K('', xs[i], 174, xs[i], 400, 'style="stroke-width:5"'); }
    b += k.K('', 60, 400, 740, 400, 'style="stroke-width:14"');
    b += '<rect class="node node--accent" x="30" y="360" width="30" height="80" rx="6"/><rect class="node node--accent" x="740" y="360" width="30" height="80" rx="6"/>';
    for (i = 0; i < 5; i++) {
      b += k.C(NA, xs[i], 400, 11, '') + k.B((i === 1 || i === 3) ? NA : N, xs[i] - 56, 110, 112, 64, 'ПК' + (i + 1), '', 30);
    }
    b += k.L(15, 490, 'терминатор', '', 'label--muted', 26, 'start') + k.L(785, 490, 'терминатор', '', 'label--muted', 26, 'end') + k.L(400, 490, 'Общий коаксиальный кабель', '', '', 30);
    b += k.L(400, 548, 'ПК2 и ПК4 передают одновременно → коллизия', 'font-weight="700"', 'label--accent', 30);
    return '<figure class="figure">' + k.svg('0 0 800 580', 'Общая шина: пять компьютеров на одном коаксиальном кабеле с терминаторами на концах', b) + '</figure>';
  }

  // ---- слайд 16: кольцо, отказы (анимация) ----
  function animRing() {
    var k = kit('t3-s06'), b = '';
    var P = [[600, 105], [850, 200], [850, 380], [600, 475], [350, 380], [350, 200]], i;
    function ed(a, c, cls, attr, hl) { return k.K(cls, P[a][0], P[a][1], P[c][0], P[c][1], 'style="stroke-width:7' + (cls ? ';opacity:.5' : '') + '" ' + (attr || ''), hl); }
    b += ed(0, 1, '', '', '2');
    b += ed(1, 2, '', 'data-to="2"', '2') + ed(1, 2, 'link--dashed', 'data-from="3"');
    b += ed(2, 3, '', '', '4') + ed(3, 4, '', '', '4');
    b += ed(4, 5, '', 'data-to="4"', '4') + ed(4, 5, 'link--dashed', 'data-from="5"');
    b += ed(5, 0, '', '', '4');
    b += k.L(850, 305, '✕', 'data-from="3" font-weight="700"', 'label--accent', 72) + k.L(350, 305, '✕', 'data-from="5" font-weight="700"', 'label--accent', 72);
    for (i = 0; i < 6; i++) {
      b += k.B(NA, P[i][0] - 62, P[i][1] - 34, 124, 68, 'ПК' + (i + 1), '', 34, (i === 0 || i === 2) ? '2 4' : '');
    }
    b += k.L(600, 285, 'L = N', 'font-weight="700"', '', 64) + k.L(600, 340, '6 узлов → 6 линий', '', 'label--muted', 30);
    return {
      svg: k.svg('0 0 1200 560', 'Кольцо из шести компьютеров: передача по кольцу, обрыв одной линии, переключение на резервный путь и обрыв двух линий', b),
      stages: [
        { title: 'Кольцо из шести узлов', text: 'Каждый компьютер соединён с двумя соседями, линий столько же, сколько узлов: L = N.' },
        { title: 'Данные идут по кольцу', text: 'ПК1 передаёт данные ПК3 через ПК2.' },
        { title: 'Обрыв одной линии', text: 'Связь ПК2–ПК3 потеряна. Второй путь в кольце есть, но сам он не включится.' },
        { title: 'Нужен механизм переключения', text: 'Оборудование обнаруживает отказ и переводит данные на путь через ПК6, ПК5 и ПК4.' },
        { title: 'Обрыв двух линий', text: 'Кольцо распадается на две изолированные части, связи между ними нет.' }
      ]
    };
  }

  // ---- слайд 17: звезда ----
  function figStar() {
    var k = kit('t3-s07'), b = '';
    var P = [[380, 80], [600, 190], [600, 390], [380, 500], [160, 390], [160, 190]], i;
    for (i = 0; i < 6; i++) {
      b += (i === 2) ? k.K('link--dashed', 380, 290, P[i][0], P[i][1], 'style="stroke-width:6;opacity:.5"') : k.K('', 380, 290, P[i][0], P[i][1], 'style="stroke-width:6"');
    }
    b += k.B(NA, 280, 250, 200, 80, 'Коммутатор', '', 30);
    for (i = 0; i < 6; i++) { b += k.B(i === 2 ? NM : N, P[i][0] - 56, P[i][1] - 32, 112, 64, 'ПК' + (i + 1), '', 30); }
    b += k.L(515, 352, '✕', 'font-weight="700"', 'label--accent', 60);
    b += k.L(380, 610, 'Обрыв кабеля — минус один ПК', '', '', 30) + k.L(380, 655, 'Отказ коммутатора — минус все', 'font-weight="700"', 'label--accent', 30);
    return '<figure class="figure">' + k.svg('0 0 760 690', 'Звезда: шесть компьютеров подключены к центральному коммутатору; обрыв кабеля ПК3 отключает только ПК3', b) + '</figure>';
  }

  // ---- слайд 18: дерево ----
  function figTree() {
    var k = kit('t3-s08'), b = '';
    var core = [730, 70], dist = [[510, 230], [950, 230]], acc = [[400, 390], [620, 390], [840, 390], [1060, 390]];
    var pcs = [345, 455, 565, 675, 785, 895, 1005, 1115], i;
    dist.forEach(function (d) { b += k.K('', core[0], core[1], d[0], d[1], 'style="stroke-width:6"'); });
    acc.forEach(function (a, j) { var d = dist[Math.floor(j / 2)]; b += k.K('', d[0], d[1], a[0], a[1], 'style="stroke-width:6"'); });
    for (i = 0; i < 8; i++) { var a = acc[Math.floor(i / 2)]; b += k.K('', a[0], a[1], pcs[i], 550, 'style="stroke-width:5"'); }
    b += k.B(NA, core[0] - 100, core[1] - 36, 200, 72, 'Ядро', '', 34);
    dist.forEach(function (d) { b += k.B(NA, d[0] - 115, d[1] - 34, 230, 68, 'Распределение', '', 30); });
    acc.forEach(function (a) { b += k.B(N, a[0] - 75, a[1] - 32, 150, 64, 'Доступ', '', 32); });
    for (i = 0; i < 8; i++) { b += k.B(NM, pcs[i] - 46, 522, 92, 56, 'ПК' + (i + 1), '', 28); }
    b += k.L(15, 78, 'Core', '', 'label--muted', 30, 'start') + k.L(15, 238, 'Distribution', '', 'label--muted', 30, 'start') + k.L(15, 398, 'Access', '', 'label--muted', 30, 'start');
    b += k.L(1180, 70, 'L = N − 1', 'font-weight="700"', 'label--accent', 46, 'end') + k.L(1180, 112, 'N — все узлы сети', '', 'label--muted', 28, 'end');
    return '<figure class="figure figure--hero">' + k.svg('0 0 1200 610', 'Дерево: ядро, два коммутатора распределения, четыре коммутатора доступа и восемь компьютеров', b) + '</figure>';
  }

  // ---- слайд 19: смешанная топология (анимация) ----
  function animMixed() {
    var k = kit('t3-s09'), b = '';
    var R = [600, 300];
    function zone(st, zx, zy, title, inner) {
      return '<g data-from="' + st + '"><rect class="area" x="' + zx + '" y="' + zy + '" width="520" height="240" rx="22" data-hl="' + st + '"/>' + k.L(zx + 260, zy + 42, title, 'font-weight="700"', '', 34) + inner + '</g>';
    }
    function ed(a, c) { return k.K('', a[0], a[1], c[0], c[1], 'style="stroke-width:4"'); }
    function dot(p, cls) { return k.C(cls || N, p[0], p[1], 18, ''); }
    // звезда
    var sc = [280, 170], sn = [[120, 105], [440, 105], [120, 235], [280, 240]], s = '';
    sn.forEach(function (p) { s += ed(sc, p); });
    sn.forEach(function (p) { s += dot(p); });
    s += k.C(NA, sc[0], sc[1], 24, '') + k.K('', sc[0], sc[1], 556, 288, 'style="stroke-width:5"');
    b += zone(2, 20, 20, 'Звезда', s);
    // кольцо
    var rc = [920, 170], rp = [[0, -70], [61, -35], [61, 35], [0, 70], [-61, 35], [-61, -35]].map(function (d) { return [rc[0] + d[0], rc[1] + d[1]]; });
    s = '';
    rp.forEach(function (p, i) { s += ed(p, rp[(i + 1) % 6]); });
    s += k.K('', rp[4][0], rp[4][1], 644, 288, 'style="stroke-width:5"');
    rp.forEach(function (p) { s += dot(p); });
    b += zone(3, 660, 20, 'Кольцо', s);
    // шина
    s = k.K('', 90, 490, 470, 490, 'style="stroke-width:8"');
    [140, 280, 420].forEach(function (x) { s += k.K('', x, 425, x, 490, 'style="stroke-width:4"') + dot([x, 425]); });
    [210, 350].forEach(function (x) { s += k.K('', x, 490, x, 545, 'style="stroke-width:4"') + dot([x, 545]); });
    s += k.K('', 470, 490, 556, 340, 'style="stroke-width:5"');
    b += zone(4, 20, 340, 'Шина', s);
    // Full Mesh
    var fp = [[850, 440], [990, 440], [850, 540], [990, 540]];
    s = '';
    [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].forEach(function (p) { s += ed(fp[p[0]], fp[p[1]]); });
    s += k.K('', fp[0][0], fp[0][1], 644, 336, 'style="stroke-width:5"');
    fp.forEach(function (p) { s += dot(p); });
    b += zone(5, 660, 340, 'Full Mesh', s);
    b += k.RT(R[0], R[1], 48, '', '1');
    return {
      svg: k.svg('0 0 1200 600', 'Смешанная сеть: центральный маршрутизатор объединяет звезду, кольцо, шину и Full Mesh', b),
      stages: [
        { title: 'Центральный маршрутизатор', text: 'Он объединяет части сети, у каждой из которых своя схема.' },
        { title: 'Звезда', text: 'Рабочие станции подключены к коммутатору.' },
        { title: 'Кольцо', text: 'Кольцо связывает несколько узлов по замкнутому контуру.' },
        { title: 'Шина', text: 'Общая среда для группы устройств.' },
        { title: 'Full Mesh', text: 'Итог — смешанная топология: у каждой части сети своя оптимальная схема.' }
      ]
    };
  }

  COURSE.addSection({
    id: 't3',
    title: 'Основные топологии и их расчёт',
    intro: 'Шесть базовых схем соединения, формулы числа линий и то, где каждая схема применяется.',
    slides: [
      {
        id: 't3-s01',
        title: 'Шесть базовых схем соединения',
        source: 'Раскадровка 11; Глава §5.6, рис. 5.11',
        html: figSix() +
          more('<p>Топологии делятся на полносвязные (каждый узел связан с каждым) и неполносвязные, где часть данных идёт через транзитные узлы.</p>')
      },
      {
        id: 't3-s02',
        title: 'Full Mesh: каждый с каждым',
        source: 'Раскадровка 12; Глава §5.7, формула (5.2), табл. 5.7',
        html: hero('L = N(N − 1) / 2', '10 узлов → 45 линий; 30 узлов → 435 линий.') +
          more('<p><dfn>Full Mesh</dfn> (полносвязная топология) — каждый узел напрямую соединён с каждым. Делим на 2, потому что линия соединяет два узла и иначе была бы посчитана дважды. На каждом узле N − 1 интерфейсов.</p>')
      },
      {
        id: 't3-s03',
        title: 'Сколько линий нужно для Full Mesh из 8 офисов?',
        source: 'Раскадровка 13; Глава §5.7, тест',
        html: quiz(1, ['16', '28', '56', '64'], 'L = 8 · 7 / 2 = 28. Число 56 — это общее число портов (у каждой линии два конца), а не линий.')
      },
      {
        id: 't3-s04',
        title: 'Partial Mesh — надёжно, но дешевле',
        source: 'Раскадровка 14; Глава §5.8, рис. 5.14',
        html: figPartial() +
          more('<p><dfn>Partial Mesh</dfn> (ячеистая топология) — неполносвязная сеть, где у части узлов несколько связей. Прямые линии есть только между важными узлами, остальные пары общаются через соседей. Это компромисс между стоимостью и отказоустойчивостью.</p>')
      },
      {
        id: 't3-s05',
        title: 'Шина: один кабель на всех',
        source: 'Раскадровка 15; Глава §5.10, рис. 5.17',
        html: '<div class="split">' + term('Общая шина', 'Bus', 'Все устройства делят один кабель. Если передают двое сразу, сигналы конфликтуют.') + figBus() + '</div>' +
          more('<p><dfn>Коллизия</dfn> (Collision) — конфликт сигналов при одновременной передаче. <dfn>Терминатор</dfn> (Terminator) — согласующий элемент на конце кабеля: не даёт сигналу отражаться. Обрыв кабеля останавливает всю сеть; сегодня шина — история.</p>')
      },
      {
        id: 't3-s06',
        title: 'Кольцо: два пути — но не автоматически',
        source: 'Раскадровка 16; Глава §5.11, рис. 5.18–5.19, формула (5.4)',
        html: more('<p><dfn>Двойное кольцо</dfn> — основное и резервное кольца, идущие в противоположных направлениях. При обрыве соседние узлы замыкают трафик на резервное. Резервные кабели прокладывают по разным трассам.</p>'),
        anim: animRing()
      },
      {
        id: 't3-s07',
        title: 'Звезда: всё сходится в центре',
        source: 'Раскадровка 17; Глава §5.12, рис. 5.21–5.22, формула (5.5)',
        html: '<div class="split">' + '<div>' + term('Звезда', 'Star', 'Все устройства подключены к одному центральному.') + '<p class="lead">L = N: 24 компьютера → 24 линии и 24 порта (+ uplink).</p></div>' + figStar() + '</div>'
      },
      {
        id: 't3-s08',
        title: 'Дерево: ядро → распределение → доступ',
        source: 'Раскадровка 18; Глава §5.14, рис. 5.24, формула (5.7)',
        html: figTree() +
          more('<p><dfn>Древовидная топология</dfn> (Tree) — иерархия звёзд: ядро (Core), распределение (Distribution), доступ (Access). Так строят сети вузов и предприятий. Между двумя узлами только один путь.</p>')
      },
      {
        id: 't3-s09',
        title: 'Реальные сети — смешанные',
        source: 'Раскадровка 19; Глава §5.15, рис. 5.26',
        html: more('<p><dfn>Смешанная топология</dfn> (Hybrid) объединяет несколько типов: звезда для рабочих станций, дерево для этажей, кольцо для зданий, ячеистая структура для магистральных маршрутизаторов.</p>'),
        anim: animMixed()
      }
    ],
    tests: [
      { questions: [
        { q: 'Сколько линий нужно для полносвязной сети из 10 узлов?', options: ['20', '45', '90', '100'], correct: 1, explain: 'L = 10 · 9 / 2 = 45. Число 90 — общее число интерфейсов.', slide: 't3-s02' },
        { q: 'Сколько соединений требуется для Full Mesh из 7 узлов?', options: ['14', '21', '42', '49'], correct: 1, explain: 'L = 7 · 6 / 2 = 21.', slide: 't3-s02' },
        { q: 'Что означает Partial Mesh?', options: ['Отсутствие соединений', 'Один общий кабель', 'Каждый связан с каждым', 'Дополнительные связи только между выбранными узлами'], correct: 3, explain: 'Ячеистая топология — компромисс: прямые линии только между важными узлами.', slide: 't3-s04' },
        { q: 'Для чего нужны терминаторы на концах коаксиальной шины?', options: ['Чтобы увеличить скорость', 'Чтобы подавать питание', 'Чтобы сигнал не отражался от концов кабеля', 'Чтобы шифровать данные'], correct: 2, explain: 'Терминатор согласует линию и предотвращает отражение сигнала.', slide: 't3-s05' },
        { q: 'Гарантирует ли наличие второго пути в кольце автоматическое восстановление связи?', options: ['Да, всегда', 'Нет, нужны механизмы обнаружения отказа и переключения', 'Да, но только в двойном кольце', 'Нет, второго пути не существует'], correct: 1, explain: 'Путь в графе есть, но переключиться на него должно оборудование.', slide: 't3-s06' },
        { q: 'Что произойдёт в звезде при отказе центрального коммутатора?', options: ['Отключится один компьютер', 'Ничего', 'Перестанут работать все подключённые устройства', 'Сеть переключится на шину'], correct: 2, explain: 'Центр — единая точка отказа; обрыв отдельного кабеля отключает лишь один узел.', slide: 't3-s07' }
      ] },
      { questions: [
        { q: 'Сколько портов нужно на каждом узле Full Mesh из 9 узлов?', options: ['8', '9', '36', '72'], correct: 0, explain: 'На каждом узле N − 1 интерфейсов: 9 − 1 = 8.', slide: 't3-s02' },
        { q: 'Сколько линий в Full Mesh из 16 офисов?', options: ['32', '120', '240', '256'], correct: 1, explain: 'L = 16 · 15 / 2 = 120.', slide: 't3-s02' },
        { q: 'Как сократить стоимость Full Mesh, сохранив связи между критичными площадками?', options: ['Заменить на одну шину', 'Убрать все резервные связи', 'Использовать Partial Mesh', 'Заменить кабель на более толстый'], correct: 2, explain: 'Partial Mesh оставляет прямые связи только между важными узлами.', slide: 't3-s04' },
        { q: 'Что такое коллизия?', options: ['Обрыв кабеля', 'Конфликт сигналов при одновременной передаче нескольких устройств', 'Ошибка адресации', 'Отказ питания'], correct: 1, explain: 'На общей шине два одновременных передатчика мешают друг другу.', slide: 't3-s05' },
        { q: 'Какой формулой выражается число линий в кольце из N узлов?', options: ['L = N − 1', 'L = N(N − 1) / 2', 'L = 2N', 'L = N'], correct: 3, explain: 'В кольце каждый узел соединён с двумя соседями, линий столько же, сколько узлов.', slide: 't3-s06' },
        { q: 'Какие три уровня у иерархической звезды?', options: ['Вход, середина, выход', 'Ядро, распределение, доступ', 'Сервер, клиент, принтер', 'Шина, кольцо, звезда'], correct: 1, explain: 'Core — ядро, Distribution — распределение, Access — доступ.', slide: 't3-s08' }
      ] },
      { questions: [
        { q: 'Какая формула даёт число линий полносвязной топологии?', options: ['L = N', 'L = N − 1', 'L = N(N − 1) / 2', 'L = 2N'], correct: 2, explain: 'Каждая из N вершин связана с N − 1 другими, делим на 2, чтобы не считать линию дважды.', slide: 't3-s02' },
        { q: 'Сколько линий в звезде из 24 компьютеров?', options: ['23', '24', '48', '276'], correct: 1, explain: 'L = N: к центральному устройству идёт по линии от каждого компьютера.', slide: 't3-s07' },
        { q: 'Сеть-дерево содержит 85 узлов. Сколько в ней линий?', options: ['85', '86', '84', '42'], correct: 2, explain: 'В строгом дереве L = N − 1 = 84.', slide: 't3-s08' },
        { q: 'В какой топологии обрыв магистрального кабеля останавливает всю сеть?', options: ['Общая шина', 'Звезда', 'Full Mesh', 'Дерево'], correct: 0, explain: 'Все устройства используют единственный общий кабель.', slide: 't3-s05' },
        { q: 'Что объединяет смешанная топология?', options: ['Только кабели одного типа', 'Несколько различных типов топологий', 'Только беспроводные сети', 'Только серверы'], correct: 1, explain: 'У каждой части сети своя оптимальная схема.', slide: 't3-s09' },
        { q: 'Сколько всего топологий показано на обзорной схеме базовых схем соединения?', options: ['Три', 'Четыре', 'Шесть', 'Девять'], correct: 2, explain: 'Полносвязная, ячеистая, кольцо, звезда, дерево и шина.', slide: 't3-s01' }
      ] }
    ],
    terms: [
      { term: 'Полносвязная топология', abbr: 'Full Mesh', def: 'Конфигурация, в которой каждый узел напрямую соединён с каждым другим; число линий L = N(N − 1) / 2.', slide: 't3-s02' },
      { term: 'Ячеистая топология', abbr: 'Partial Mesh', def: 'Неполносвязная сеть: прямые связи только между некоторыми узлами, у части узлов несколько связей.', slide: 't3-s04' },
      { term: 'Общая шина', abbr: 'Bus', def: 'Топология, в которой все устройства подключены к общей среде передачи данных.', slide: 't3-s05' },
      { term: 'Коллизия', abbr: 'Collision', def: 'Конфликт сигналов, вызванный одновременной передачей нескольких устройств.', slide: 't3-s05' },
      { term: 'Терминатор', abbr: 'Terminator', def: 'Согласующий элемент на конце коаксиальной шины, предотвращающий отражение сигнала.', slide: 't3-s05' },
      { term: 'Кольцевая топология', abbr: 'Ring', def: 'Каждый узел соединён с двумя соседями, образуя замкнутую структуру; L = N.', slide: 't3-s06' },
      { term: 'Двойное кольцо', def: 'Два кольца: основное и резервное, идущее в обратном направлении.', slide: 't3-s06' },
      { term: 'Звезда', abbr: 'Star', def: 'Все периферийные устройства подключены к одному центральному; L = N.', slide: 't3-s07' },
      { term: 'Древовидная топология', abbr: 'Tree', def: 'Иерархическая структура из нескольких уровней: ядро, распределение, доступ; L = N − 1.', slide: 't3-s08' },
      { term: 'Смешанная топология', abbr: 'Hybrid', def: 'Конфигурация, объединяющая несколько типов топологий.', slide: 't3-s09' }
    ]
  });
})();
