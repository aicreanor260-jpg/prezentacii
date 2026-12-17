/* Глава 2. Раздел 6. TCP/IP, Интернет и Web */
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
  // ---- слайд 36: TCP/IP связывает разные сети ----
  function figTcpip() {
    var k = kit('t6-s01'), b = '', i, nets = [['Сеть Ethernet', 60, 20, N], ['Сеть Token Ring', 800, 20, NM], ['Глобальная сеть', 60, 365, NM], ['Другая сеть', 800, 365, N]], x, y, j;
    b += k.K('link--accent', 400, 190, 500, 215, 'style="stroke-width:8"') + k.K('link--accent', 800, 190, 700, 215, 'style="stroke-width:8"') + k.K('link--accent', 400, 365, 500, 345, 'style="stroke-width:8"') + k.K('link--accent', 800, 365, 700, 345, 'style="stroke-width:8"');
    for (i = 0; i < 4; i++) {
      x = nets[i][1]; y = nets[i][2];
      b += '<rect class="' + nets[i][3] + '" x="' + x + '" y="' + y + '" width="340" height="170" rx="18"/>';
      for (j = 0; j < 3; j++) { b += '<rect class="node node--accent" x="' + (x + 30 + j * 100) + '" y="' + (y + 25) + '" width="80" height="54" rx="8"/><rect class="node" x="' + (x + 44 + j * 100) + '" y="' + (y + 35) + '" width="52" height="30" rx="4"/>'; }
      b += k.L(x + 170, y + 135, nets[i][0], '', '', 30);
    }
    b += k.B(NA, 460, 215, 280, 130, ['TCP/IP', 'Межсетевой обмен'], '', 36);
    return fig(k.svg('0 0 1200 555', 'Сети Ethernet, Token Ring, глобальная и другая соединены общим стеком TCP/IP', b), 'IP доставляет пакеты между сетями, TCP — надёжно передаёт данные');
  }
  // ---- слайд 38: первая веб-страница (макет браузера) ----
  function figWeb() {
    var k = kit('t6-s03'), b = '', i, w = [560, 600, 420, 580, 360, 540];
    b += '<rect class="node" x="110" y="10" width="980" height="530" rx="22"/><rect class="area" x="140" y="35" width="920" height="56" rx="14"/>' + k.L(180, 73, 'http://info.cern.ch', '', '', 30, 'start');
    b += k.L(170, 175, 'World Wide Web', '', '', 56, 'start').replace('<text ', '<text font-weight="700" ');
    for (i = 0; i < 6; i++) { b += '<rect class="' + (i % 2 === 0 ? 'node node--accent' : 'node node--muted') + '" x="170" y="' + (220 + i * 48) + '" width="' + w[i] * 0.85 + '" height="20" rx="6"/>'; }
    b += k.B(NA, 810, 220, 220, 70, 'HTML', '', 36) + k.B(NA, 810, 315, 220, 70, 'HTTP', '', 36) + k.B(NA, 810, 410, 220, 70, 'URL', '', 36);
    return fig(k.svg('0 0 1200 550', 'Макет первой веб-страницы в окне браузера и три технологии Web: HTML, HTTP, URL', b), 'Тим Бернерс-Ли, CERN: HTML + HTTP + URL');
  }
  // ---- слайд 40: лента времени (4 этапа) ----
  function animTimeline() {
    var k = kit('t6-s05'), b = '', i, r, c, cx, ly, st, cl = [N, NA, NM],
      ev = [['1950-е', ['Мэйнфреймы']], ['1960-е', ['Терминалы', 'и модемы']], ['1969', ['ARPANET:', 'первое', 'сообщение']], ['1971', ['Электронная', 'почта, @']], ['1973', ['Ethernet', '(Xerox PARC)']], ['1976', ['Стандарт', 'X.25']],
        ['1983', ['ARPANET', 'на TCP/IP']], ['1984', ['Система', 'имён DNS']], ['1989–1991', ['Web (WWW)']], ['1994', ['Домен .ru']], ['1995', ['Fast', 'Ethernet', '100 Мбит/с']], ['1997–1998', ['Wi-Fi', 'Gigabit', 'Ethernet']]];
    b += k.K('', 40, 150, 1160, 150, 'style="stroke-width:8"') + k.K('', 40, 380, 1160, 380, 'style="stroke-width:8"');
    for (i = 0; i < 12; i++) {
      r = i < 6 ? 0 : 1; c = i % 6; cx = 110 + c * 195; ly = r ? 380 : 150; st = Math.floor(i / 3) + 1;
      b += '<circle class="' + cl[i % 3] + '" cx="' + cx + '" cy="' + ly + '" r="18" data-from="' + st + '" data-hl="' + st + '"/>';
      b += k.L(cx, ly - 38, ev[i][0], 'data-from="' + st + '" font-weight="700"', 'label--accent', 32);
      for (var j = 0; j < ev[i][1].length; j++) { b += k.L(cx, ly + 60 + j * 34, ev[i][1][j], 'data-from="' + st + '"', '', 28); }
    }
    return {
      svg: k.svg('0 0 1200 560', 'Лента времени: двенадцать вех от мэйнфреймов 1950-х до Wi-Fi и Gigabit Ethernet 1997–1998', b),
      stages: [
        { title: '1950-е — 1969', text: 'Мэйнфреймы, терминалы и модемы, затем ARPANET и первое сообщение.' },
        { title: '1971 — 1976', text: 'Электронная почта, Ethernet в Xerox PARC и стандарт X.25.' },
        { title: '1983 — 1991', text: 'ARPANET переходит на TCP/IP, появляются DNS и Web.' },
        { title: '1994 — 1998', text: 'Домен .ru, Fast Ethernet, Wi-Fi и Gigabit Ethernet.' }
      ]
    };
  }

  COURSE.addSection({
    id: 't6',
    title: 'TCP/IP, Интернет и Web',
    intro: 'Как общий язык TCP/IP объединил разные сети, когда родился Интернет и чем он отличается от Web.',
    slides: [
      {
        id: 't6-s01',
        title: 'TCP/IP — общий язык разных сетей',
        source: 'Раскадровка 36; Глава §2.12, рис. 2.25',
        html: figTcpip() +
          more('<dfn>TCP</dfn> (Transmission Control Protocol) надёжно передаёт данные, <dfn>IP</dfn> (Internet Protocol) адресует и доставляет пакеты между сетями.')
      },
      {
        id: 't6-s02',
        title: 'День рождения Интернета',
        source: 'Раскадровка 37; Глава §2.12',
        html: hero('1 января 1983', 'ARPANET полностью перешла на TCP/IP') +
          more('Дальше: NSFNET (1986) и коммерческие магистрали (1995) превратили сеть исследователей во всемирный <dfn>Интернет</dfn>.')
      },
      {
        id: 't6-s03',
        title: '1991: первая веб-страница',
        source: 'Раскадровка 38; Глава §2.13, рис. 2.41 (макет вместо скриншота)',
        html: figWeb() +
          more('<dfn>HTML</dfn> (HyperText Markup Language) описывает структуру документа, <dfn>HTTP</dfn> (HyperText Transfer Protocol) обеспечивает обмен, <dfn>URL</dfn> (Uniform Resource Locator) указывает адрес ресурса. Живую копию можно открыть: info.cern.ch.')
      },
      {
        id: 't6-s04',
        title: 'Интернет ≠ Web',
        source: 'Раскадровка 39; Глава §2.13',
        html: '<div class="icards">' +
          icard(P.road, 'Интернет', 'дороги: сети, кабели, маршрутизаторы') +
          icard(P.page, 'Web', 'одна из служб: страницы по ссылкам') + '</div>' +
          more('Почта и мессенджеры тоже работают через Интернет, но это не Web. Отказ одного сайта не означает, что Интернет отключён.')
      },
      {
        id: 't6-s05',
        title: '40 лет — от мэйнфрейма до Wi-Fi',
        source: 'Раскадровка 40; Глава §2.14, табл. 2.8, рис. 2.27; анимация по этапам',
        html: more('Российские события: АСУ «Экспресс» (1972), домен .su (1990), домен .ru (1994). <dfn>DNS</dfn> (Domain Name System) — система доменных имён, превращающая имена сайтов в адреса.', 'Что ещё было'),
        anim: animTimeline()
      },
      {
        id: 't6-s06',
        title: 'Что мы узнали',
        source: 'Раскадровка 41; итоги главы',
        html: '<ol class="steps"><li>Сети появились, чтобы делить дорогие компьютеры</li><li>Сеть — это компьютеры, которые общаются сами</li><li>Пакеты эффективнее каналов для компьютерных данных</li><li>ARPANET (1969) → TCP/IP (1983) → Интернет</li><li>Web (1991) — служба Интернета, а не сам Интернет</li></ol>'
      },
      {
        id: 't6-s07',
        title: 'Почему глобальные сети появились раньше локальных?',
        source: 'Раскадровка 42; финальная проверка',
        html: quiz(1, ['Их было проще построить', 'Компьютеров в одном здании было мало, а центры в разных городах уже были', 'Не было кабелей', 'Так решило правительство'], 'Верно: Б. Дорогие компьютеры стояли в разных городах, и связать их нужно было раньше, чем объединять машины внутри одного здания.')
      }
    ],
    tests: [
      { questions: [
        { q: 'Какую задачу решает TCP/IP?', options: ['Управление принтерами', 'Взаимодействие разных сетей', 'Структура веб-документов', 'Преобразование аналоговых сигналов'], correct: 1, explain: 'Стек позволяет объединять сети с различными технологиями.', slide: 't6-s01' },
        { q: 'Какую функцию выполняет IP?', options: ['Структура веб-страниц', 'Управление файлами', 'Надёжная передача потока', 'Адресация и доставка пакетов между сетями'], correct: 3, explain: 'IP отвечает за адресацию и доставку, а TCP — за надёжную передачу.', slide: 't6-s01' },
        { q: 'Что произошло 1 января 1983 года?', options: ['Переход ARPANET на TCP/IP', 'Создание WWW', 'Первое сообщение ARPANET', 'Начало разработки Ethernet'], correct: 0, explain: 'Это ключевая веха формирования Интернета.', slide: 't6-s02' },
        { q: 'Какое утверждение верно?', options: ['Интернет и Web — одно и то же', 'Интернет — часть Web', 'Web — служба на основе Интернета', 'Web — коммутация каналов'], correct: 2, explain: 'Интернет — инфраструктура сетей, Web — служба доступа к связанным ресурсам.', slide: 't6-s04' },
        { q: 'Что описывает структуру веб-документа?', options: ['HTTP', 'HTML', 'URL', 'IP'], correct: 1, explain: 'HTML описывает структуру, HTTP обеспечивает обмен, URL указывает ресурс.', slide: 't6-s03' },
        { q: 'Какая последовательность верна?', options: ['Web → ARPANET → TCP/IP', 'TCP/IP → Web → ARPANET', 'ARPANET → переход на TCP/IP → Web', 'Web → TCP/IP → ARPANET'], correct: 2, explain: 'ARPANET — 1969, переход — 1983, Web — 1989–1991.', slide: 't6-s05' }
      ] },
      { questions: [
        { q: 'Две сети используют разные технологии. Как обеспечить их взаимодействие?', options: ['Использовать стек TCP/IP', 'Отключить одну', 'Заменить кабели', 'Заменить мониторы'], correct: 0, explain: 'Общие протоколы дают межсетевую адресацию и обмен.', slide: 't6-s01' },
        { q: 'Веб-сайт недоступен, но почта работает. Что это означает?', options: ['Интернет отключён', 'Web — одна из служб, а Интернет работает', 'Почта и есть Web', 'Все сети разрушены'], correct: 1, explain: 'Отказ отдельной службы не означает отказ всей инфраструктуры.', slide: 't6-s04' },
        { q: 'Кто предложил Web в CERN?', options: ['Пол Бэран', 'Тим Бернерс-Ли', 'Дональд Дэвис', 'Леонард Клейнрок'], correct: 1, explain: 'Web создал Тим Бернерс-Ли в CERN: HTML + HTTP + URL.', slide: 't6-s03' },
        { q: 'Что указывает адрес ресурса в Web?', options: ['URL', 'HTML', 'TCP', 'DNS-кабель'], correct: 0, explain: 'URL — Uniform Resource Locator.', slide: 't6-s03' },
        { q: 'Какое событие произошло в 1971 году?', options: ['Электронная почта, символ @', 'Wi-Fi', 'Домен .ru', 'Web'], correct: 0, explain: 'Электронная почта появилась в 1971 году.', slide: 't6-s05' },
        { q: 'Что в аналогии «дороги и службы» означают дороги?', options: ['Интернет: сети, кабели, маршрутизаторы', 'Web', 'Почту', 'Сайты'], correct: 0, explain: 'Интернет — инфраструктура, Web — одна из служб.', slide: 't6-s04' }
      ] },
      { questions: [
        { q: 'Какая технология доставляет пакеты между сетями, а какая — надёжно передаёт данные?', options: ['IP доставляет, TCP — надёжно передаёт', 'TCP доставляет, IP — надёжно передаёт', 'Обе только шифруют', 'Обе только хранят'], correct: 0, explain: 'IP — адресация и доставка пакетов между сетями; TCP — надёжность.', slide: 't6-s01' },
        { q: 'Каково соответствие технологий Web их назначению?', options: ['HTML — структура, HTTP — обмен, URL — адрес', 'HTML — адрес, HTTP — структура, URL — обмен', 'HTML — обмен, HTTP — адрес, URL — структура', 'Все описывают структуру'], correct: 0, explain: 'HTML — структура документа, HTTP — обмен, URL — адрес ресурса.', slide: 't6-s03' },
        { q: 'В каком году появилась первая веб-страница?', options: ['1969', '1983', '1991', '1998'], correct: 2, explain: 'Web появился в 1989–1991 годах в CERN.', slide: 't6-s03' },
        { q: 'Что на ленте времени происходит в 1983 году?', options: ['ARPANET переходит на TCP/IP', 'Появляется Wi-Fi', 'Рождается Web', 'Появляется Fast Ethernet'], correct: 0, explain: '1983 — переход ARPANET на TCP/IP.', slide: 't6-s05' },
        { q: 'Что такое DNS?', options: ['Система доменных имён', 'Язык разметки', 'Кабель', 'Метод доступа'], correct: 0, explain: 'DNS (1984) превращает имена сайтов в адреса.', slide: 't6-s05' },
        { q: 'Почему глобальные сети появились раньше локальных?', options: ['Центры в разных городах уже были, а в одном здании компьютеров было мало', 'WAN дешевле всегда', 'Был запрет на LAN', 'Не было кабелей'], correct: 0, explain: 'Потребность связать удалённые центры возникла раньше.', slide: 't6-s07' }
      ] }
    ],
    terms: [
      { term: 'TCP/IP', abbr: 'Transmission Control Protocol / Internet Protocol', def: 'Набор протоколов для объединения разных сетей: IP доставляет пакеты, TCP надёжно передаёт данные.', slide: 't6-s01' },
      { term: 'TCP', abbr: 'Transmission Control Protocol — протокол управления передачей', def: 'Протокол надёжной передачи данных.', slide: 't6-s01' },
      { term: 'IP', abbr: 'Internet Protocol — протокол Интернета', def: 'Протокол адресации и доставки пакетов между сетями.', slide: 't6-s01' },
      { term: 'Интернет', def: 'Всемирная инфраструктура объединённых сетей: сети, кабели, маршрутизаторы.', slide: 't6-s02' },
      { term: 'Web', abbr: 'WWW — World Wide Web, Всемирная паутина', def: 'Служба Интернета: связанные ссылками страницы и ресурсы.', slide: 't6-s03' },
      { term: 'HTML', abbr: 'HyperText Markup Language — язык гипертекстовой разметки', def: 'Язык, описывающий структуру веб-документа.', slide: 't6-s03' },
      { term: 'HTTP', abbr: 'HyperText Transfer Protocol — протокол передачи гипертекста', def: 'Протокол обмена между браузером и веб-сервером.', slide: 't6-s03' },
      { term: 'URL', abbr: 'Uniform Resource Locator — единый указатель ресурса', def: 'Адрес ресурса в Web.', slide: 't6-s03' },
      { term: 'DNS', abbr: 'Domain Name System — система доменных имён', def: 'Система, сопоставляющая имена сайтов и IP-адреса.', slide: 't6-s05' }
    ]
  });
})();
