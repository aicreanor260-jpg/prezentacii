/* ==========================================================================
   Движок презентаций. Без зависимостей, работает с file://.
   API: window.COURSE = { setMeta(meta), addSection(section), start() }
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Состояние ---------- */
  var meta = { teacher: '', course: '', module: '', audience: '' };
  var sections = [];
  var slides = [];          // плоский список всех слайдов (включая сгенерированные)
  var current = -1;         // индекс показанного слайда
  var animStages = {};      // id слайда -> номер этапа (только в памяти)
  var testStates = {};      // id раздела -> { attempt, answers: {i: j}, checked }
  var els = {};             // ссылки на ключевые DOM-узлы
  var STORE_KEY = 'deck-tests:' + location.pathname;

  /* ---------- Утилиты ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function indexById(id) {
    for (var i = 0; i < slides.length; i++) if (slides[i].id === id) return i;
    return -1;
  }

  function slideTitle(id) {
    var i = indexById(id);
    return i < 0 ? '' : slides[i].title;
  }

  function hashId() {
    try { return decodeURIComponent(location.hash.replace(/^#/, '')); }
    catch (e) { return ''; }
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---------- localStorage (каждое обращение в try/catch) ---------- */
  function loadTests() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      var data = raw ? JSON.parse(raw) : null;
      if (data && typeof data === 'object') testStates = data;
    } catch (e) { /* хранилище недоступно — работаем в памяти */ }
  }

  function saveTests() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(testStates)); }
    catch (e) { /* игнорируем */ }
  }

  /* ---------- Построение списка слайдов ---------- */
  function buildSlides() {
    slides = [];
    slides.push(titleSlide());
    slides.push(programSlide());
    sections.forEach(function (sec) {
      slides.push(introSlide(sec));
      (sec.slides || []).forEach(function (s) { slides.push(authoredSlide(sec, s)); });
    });
    // Тесты — в конце курса, отдельной группой по каждому разделу; словарь — последним
    sections.forEach(function (sec) { slides.push(testSlide(sec)); });
    if (sections.some(function (sec) { return sec.remember && sec.remember.length; })) slides.push(rememberSlide());
    slides.push(glossarySlide());
    slides.push(questionsSlide());
  }

  // «Что запомнить» — главные факты по каждому разделу
  function rememberSlide() {
    return {
      id: 'remember', title: 'Что запомнить', group: 'Итоги', source: '—',
      html: function () {
        return sections.filter(function (sec) { return sec.remember && sec.remember.length; })
          .map(function (sec) {
            return '<div class="card remember"><h3>' + esc(sec.title) + '</h3><ul>' +
              sec.remember.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') +
              '</ul></div>';
          }).join('');
      }
    };
  }

  // Финальный слайд «Вопросы?»
  function questionsSlide() {
    return {
      id: 'questions', title: 'Вопросы?', group: 'Финал', source: '—', cls: 'slide--title slide--final', kind: 'cover',
      eyebrow: meta.teacher,
      html: function () {
        return '<p>' + esc(meta.course) + ' · ' + esc(meta.module) + '</p>' +
          '<p><a href="#program">К программе</a> · <a href="#glossary">Словарь терминов</a></p>';
      }
    };
  }

  function titleSlide() {
    return {
      id: 'title', title: 'Титул', group: 'Начало', source: '—', cls: 'slide--title', kind: 'cover',
      eyebrow: meta.teacher,
      heading: meta.course || 'Курс',
      html: function () {
        return '<p>' + esc(meta.module) + '</p>' +
          (meta.audience ? '<p class="lead">' + esc(meta.audience) + '</p>' : '');
      }
    };
  }

  function programSlide() {
    return {
      id: 'program', title: 'Программа', group: 'Начало', source: '—',
      html: function () {
        var items = sections.map(function (sec) {
          return '<li><a href="#' + esc(sec.id + '-intro') + '">' + esc(sec.title) +
            (sec.intro ? '<small>' + esc(sec.intro) + '</small>' : '') + '</a></li>';
        }).join('');
        return '<ol class="program">' + items + '</ol>';
      }
    };
  }

  function introSlide(sec) {
    return {
      id: sec.id + '-intro', title: sec.title, group: sec.title, source: '—',
      kind: 'chapter', num: sections.indexOf(sec) + 1, ch: sections.indexOf(sec) + 1,
      eyebrow: sec.goals && sec.goals.length ? 'Цель главы' : '',
      html: function () {
        var goals = sec.goals && sec.goals.length
          ? '<div class="card card--accent goals"><h3>После лекции вы сможете</h3><ol class="steps">' +
            sec.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol></div>'
          : '';
        return '<p class="lead">' + esc(sec.intro) + '</p>' + goals;
      }
    };
  }

  function authoredSlide(sec, s) {
    return {
      id: s.id, title: s.title, group: sec.title, source: s.source || '—', anim: s.anim,
      ch: sections.indexOf(sec) + 1,
      html: function () {
        // meta.takeaways === false — плашку вывода не показываем (главы по раскадровке: вывод уже в заголовке)
        var take = meta.takeaways !== false && sec.takeaways && sec.takeaways[s.id];
        return '<div class="slide-content">' + (s.html || '') + '</div>' +
          (s.anim ? animHtml(s) : '') +
          (take ? '<p class="takeaway"><span class="takeaway__icon" aria-hidden="true">!</span>' +
            '<span class="visually-hidden">Главный вывод: </span>' + esc(take) + '</p>' : '');
      },
      after: function (root) { if (s.anim) initAnim(root, s); }
    };
  }

  function testSlide(sec) {
    return {
      id: sec.id + '-test', title: 'Тест: ' + sec.title, group: sec.title, source: '—',
      html: function () { return testHtml(sec); }
    };
  }

  function glossarySlide() {
    return {
      id: 'glossary', title: 'Словарь терминов', group: 'Словарь', source: '—',
      html: glossaryHtml
    };
  }

  /* ---------- Словарь ---------- */
  function collectTerms() {
    var seen = {}, list = [];
    sections.forEach(function (sec) {
      (sec.terms || []).forEach(function (t) {
        var key = String(t.term).trim().toLowerCase();
        if (seen[key]) return;
        seen[key] = true;
        list.push({ t: t, section: sec.title });
      });
    });
    list.sort(function (a, b) { return a.t.term.localeCompare(b.t.term, 'ru'); });
    return list;
  }

  function glossaryHtml() {
    var terms = collectTerms();
    if (!terms.length) return '<p class="empty">Термины пока не добавлены.</p>';
    var out = terms.map(function (x) {
      var t = x.t;
      var link = t.slide && indexById(t.slide) >= 0
        ? '<a href="#' + esc(t.slide) + '">Слайд: ' + esc(slideTitle(t.slide)) + '</a> · ' : '';
      return '<dt>' + esc(t.term) + (t.abbr ? ' <small>(' + esc(t.abbr) + ')</small>' : '') + '</dt>' +
        '<dd>' + esc(t.def) + '<span class="gl-link">' + link + 'Раздел: ' + esc(x.section) + '</span></dd>';
    }).join('');
    return '<dl class="glossary">' + out + '</dl>';
  }

  /* ---------- Показ слайда ---------- */
  function show(i, userNav) {
    if (!slides.length) return;
    if (i < 0 || i >= slides.length) i = 0;
    current = i;
    renderCurrent();
    window.scrollTo(0, 0);
    if (userNav) {
      var h = els.slide.querySelector('.slide__title');
      if (h) h.focus({ preventScroll: true });
    }
  }

  // Последнее слово заголовка — в акцентный цвет темы («Работа в <span>Linux</span>»)
  function accentTitle(text) {
    var t = esc(text), i = t.lastIndexOf(' ');
    return i < 0 ? '<span class="accent">' + t + '</span>' : t.slice(0, i + 1) + '<span class="accent">' + t.slice(i + 1) + '</span>';
  }

  // Фон-иллюстрация модуля: meta.scenes = папка с cover.jpg, ch1.jpg, ch2.jpg…
  function setScene(s) {
    if (!meta.scenes || !els.scene) return;
    var name = s.ch ? 'ch' + s.ch : 'cover';
    els.scene.style.backgroundImage = 'url("' + meta.scenes + name + '.jpg")';
  }

  function renderCurrent() {
    var s = slides[current];
    if (animTimer) { clearInterval(animTimer); animTimer = null; }
    els.slide.className = 'slide' + (s.cls ? ' ' + s.cls : '');
    // Тип слайда и номер главы — для оформления темы (фон обложки, главы, контента)
    document.body.setAttribute('data-kind', s.kind || 'content');
    els.slide.setAttribute('data-num', s.num || '');
    // Номер главы — чтобы тема показала сцену этой главы на фоне
    document.body.setAttribute('data-ch', s.ch || '0');
    setScene(s);
    els.slide.innerHTML =
      (s.eyebrow ? '<p class="slide__eyebrow">' + esc(s.eyebrow) + '</p>' : '') +
      '<h1 class="slide__title" tabindex="-1">' + accentTitle(s.heading || s.title) + '</h1>' +
      '<div class="slide__body">' + s.html() + '</div>';
    if (s.after) s.after(els.slide);
    initWidgets(els.slide);
    els.chip.textContent = s.group;
    document.title = s.title + ' · ' + (meta.course || '');
    updateNav();
  }

  function goTo(i) {
    if (i < 0 || i >= slides.length) return;
    if (hashId() === slides[i].id) show(i, true);   // hashchange не сработает
    else location.hash = slides[i].id;               // покажет обработчик hashchange
  }

  function updateNav() {
    var s = slides[current];
    els.prev.disabled = current <= 0;
    els.next.disabled = current >= slides.length - 1;
    els.status.innerHTML = 'Слайд <b>' + (current + 1) + '</b> из ' + slides.length +
      ' · ' + esc(s.title);
    els.status.title = s.title;
  }

  /* ---------- Виджеты в html слайда: <div data-widget="имя"> (регистрирует widgets.js) ---------- */
  var widgets = {};
  function initWidgets(root) {
    toArray(root.querySelectorAll('[data-widget]')).forEach(function (node) {
      var fn = widgets[node.getAttribute('data-widget')];
      if (fn) fn(node);
    });
  }

  /* ---------- Анимация ---------- */
  function animHtml(slide) {
    var a = slide.anim, n = a.stages.length;
    var stageBtns = a.stages.map(function (st, i) {
      return '<button type="button" class="btn" data-act="stage" data-k="' + (i + 1) +
        '" aria-label="Этап ' + (i + 1) + ': ' + esc(st.title) + '">' + (i + 1) + '</button>';
    }).join('');
    var all = a.stages.map(function (st) {
      return '<li><strong>' + esc(st.title) + '.</strong> ' + esc(st.text) + '</li>';
    }).join('');
    // Один кадр: слева схема, справа этапы, пояснение и управление.
    // Панорамная схема (ширина ≥ 2,6 высоты) сбоку выходит мелкой,
    // поэтому для неё этапы и управление встают под схему (класс anim--wide).
    var vb = /viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(a.svg);
    var wide = vb && parseFloat(vb[1]) / parseFloat(vb[2]) >= 2.6;
    return '<div class="anim' + (wide ? ' anim--wide' : '') + '" data-n="' + n + '">' +
      '<figure class="figure anim__figure">' + a.svg + '</figure>' +
      '<div class="anim__side">' +
        '<p class="anim__counter" data-role="counter"></p>' +
        '<div class="anim__steps" role="group" aria-label="Перейти к этапу">' + stageBtns + '</div>' +
        '<div class="anim__stage" data-role="stage" aria-live="polite"></div>' +
        '<div class="anim__controls" role="group" aria-label="Управление анимацией">' +
          '<button type="button" class="btn" data-act="prev-stage" aria-label="Предыдущий этап">◀<span class="nav-long"> Назад</span></button>' +
          '<button type="button" class="btn btn--primary" data-act="next-stage" aria-label="Следующий этап"><span class="nav-long">Вперёд </span>▶</button>' +
          '<button type="button" class="btn" data-act="auto-stage" aria-pressed="false">▷ Авто</button>' +
          '<button type="button" class="btn" data-act="reset-stage">↺ Заново</button>' +
        '</div>' +
      '</div>' +
      '<details class="more anim__all"><summary>Все этапы текстом</summary><ol>' + all + '</ol></details>' +
    '</div>';
  }

  function initAnim(root, slide) {
    var k = animStages[slide.id] || 1;
    applyStage(root.querySelector('.anim'), slide.anim, k, slide.id);
  }

  // Состояние кадра — чистая функция от k
  function applyStage(box, anim, k, slideId) {
    var n = anim.stages.length;
    k = Math.max(1, Math.min(n, k));
    animStages[slideId] = k;

    toArray(box.querySelectorAll('[data-from],[data-to]')).forEach(function (node) {
      var from = parseInt(node.getAttribute('data-from'), 10);
      var to = parseInt(node.getAttribute('data-to'), 10);
      var hidden = (!isNaN(from) && k < from) || (!isNaN(to) && k > to);
      node.classList.toggle('is-hidden', hidden);
    });
    toArray(box.querySelectorAll('[data-hl]')).forEach(function (node) {
      var list = node.getAttribute('data-hl').split(/\s+/).map(Number);
      node.classList.toggle('is-hl', list.indexOf(k) >= 0);
    });

    var st = anim.stages[k - 1];
    box.querySelector('[data-role="counter"]').textContent = 'Этап ' + k + ' из ' + n;
    box.querySelector('[data-role="stage"]').innerHTML =
      '<h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p>';
    box.querySelector('[data-act="prev-stage"]').disabled = k <= 1;
    box.querySelector('[data-act="next-stage"]').disabled = k >= n;
    toArray(box.querySelectorAll('[data-act="stage"]')).forEach(function (b) {
      if (parseInt(b.getAttribute('data-k'), 10) === k) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
  }

  function toArray(list) { return Array.prototype.slice.call(list); }

  /* Автопрогон этапов внутри одной анимации (слайд не переключает) */
  var ANIM_MS = 2400;
  var animTimer = null;

  function stopAnimAuto() {
    if (!animTimer) return;
    clearInterval(animTimer);
    animTimer = null;
    var b = els.slide.querySelector('[data-act="auto-stage"]');
    if (b) { b.setAttribute('aria-pressed', 'false'); b.textContent = '▷ Авто'; }
  }

  function startAnimAuto(box, s) {
    var n = s.anim.stages.length;
    if ((animStages[s.id] || 1) >= n) applyStage(box, s.anim, 1, s.id);   // с начала, если уже в конце
    var b = box.querySelector('[data-act="auto-stage"]');
    b.setAttribute('aria-pressed', 'true'); b.textContent = '❚❚ Пауза';
    animTimer = setInterval(function () {
      var k = (animStages[s.id] || 1) + 1;
      applyStage(box, s.anim, k, s.id);
      if (k >= n) stopAnimAuto();
    }, ANIM_MS);
  }

  function onAnimAction(act, btn) {
    var s = slides[current];
    var box = btn.closest('.anim');
    if (!box) return;
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });   // вся анимация — в кадре
    if (act === 'auto-stage') { if (animTimer) stopAnimAuto(); else startAnimAuto(box, s); return; }
    if (btn.closest('.anim__steps, .anim__controls')) stopAnimAuto();
    var k = animStages[s.id] || 1;
    if (act === 'prev-stage') k -= 1;
    else if (act === 'next-stage') k += 1;
    else if (act === 'reset-stage') k = 1;
    else if (act === 'stage') k = parseInt(btn.getAttribute('data-k'), 10);
    applyStage(box, s.anim, k, s.id);
  }

  /* ---------- Тесты ---------- */
  function getTestState(sec) {
    var st = testStates[sec.id];
    if (!st || typeof st.attempt !== 'number') st = testStates[sec.id] = { attempt: 1, answers: {}, checked: false };
    if (!st.answers) st.answers = {};
    return st;
  }

  function currentVariant(sec, st) {
    var v = sec.tests || [];
    return v.length ? v[(st.attempt - 1) % v.length] : null;
  }

  function testHtml(sec) {
    var st = getTestState(sec), variant = currentVariant(sec, st);
    if (!variant || !variant.questions || !variant.questions.length) {
      return '<p class="empty">Тест для этого раздела пока не добавлен.</p>';
    }
    var qs = variant.questions, total = qs.length;
    var variantNo = ((st.attempt - 1) % sec.tests.length) + 1;
    var html = '<div class="test" data-section="' + esc(sec.id) + '">' +
      '<p class="test__meta">Попытка <b>' + st.attempt + '</b> · вариант ' + variantNo + ' из ' + sec.tests.length + '</p>';

    if (st.checked) html += scoreHtml(qs, st);
    else html += '<p class="test__progress" data-role="progress" aria-live="polite">' + progressText(st, total) + '</p>';

    html += qs.map(function (q, i) { return questionHtml(sec, q, i, st); }).join('');

    html += '<div class="test__actions">' + (st.checked
      ? '<button type="button" class="btn btn--primary" data-act="new-attempt">Новая попытка</button>'
      : '<button type="button" class="btn btn--primary" data-act="check"' +
        (answeredCount(st, total) < total ? ' disabled' : '') + '>Проверить</button>') + '</div></div>';
    return html;
  }

  function answeredCount(st, total) {
    var c = 0;
    for (var i = 0; i < total; i++) if (st.answers[i] != null) c++;
    return c;
  }

  function progressText(st, total) {
    return 'Отвечено ' + answeredCount(st, total) + ' из ' + total;
  }

  function scoreHtml(qs, st) {
    var ok = 0;
    qs.forEach(function (q, i) { if (st.answers[i] === q.correct) ok++; });
    return '<p class="test__score" role="status" tabindex="-1" data-role="score">Результат: <b>' +
      ok + ' из ' + qs.length + '</b></p>';
  }

  function questionHtml(sec, q, i, st) {
    var name = 'q-' + sec.id + '-' + i;
    var chosen = st.answers[i];
    var opts = q.options.map(function (o, j) {
      var cls = 'opt';
      if (st.checked && j === q.correct) cls += ' opt--correct';
      else if (st.checked && j === chosen) cls += ' opt--wrong';
      return '<label class="' + cls + '"><input type="radio" name="' + name + '" value="' + j + '" data-q="' + i + '"' +
        (chosen === j ? ' checked' : '') + (st.checked ? ' disabled' : '') + '><span>' + esc(o) + '</span></label>';
    }).join('');
    return '<fieldset class="q"><legend>' + (i + 1) + '. ' + esc(q.q) + '</legend>' + opts +
      (st.checked ? resultHtml(q, chosen) : '') + '</fieldset>';
  }

  function resultHtml(q, chosen) {
    var ok = chosen === q.correct;
    var title = slideTitle(q.slide);
    return '<div class="q__result q__result--' + (ok ? 'ok' : 'bad') + '">' +
      '<span class="q__verdict"><span aria-hidden="true">' + (ok ? '✔' : '✘') + '</span> ' +
      (ok ? 'Верно' : 'Неверно') + '</span>' +
      (ok ? '' : '<p>Правильный ответ: ' + esc(q.options[q.correct]) + '</p>') +
      (q.explain ? '<p>' + esc(q.explain) + '</p>' : '') +
      (title ? '<p><a href="#' + esc(q.slide) + '">Повторить: ' + esc(title) + '</a></p>' : '') +
      '</div>';
  }

  function sectionOfCurrent() {
    var id = slides[current].id.replace(/-test$/, '');
    for (var i = 0; i < sections.length; i++) if (sections[i].id === id) return sections[i];
    return null;
  }

  function onAnswer(input) {
    var sec = sectionOfCurrent();
    if (!sec) return;
    var st = getTestState(sec);
    st.answers[input.getAttribute('data-q')] = parseInt(input.value, 10);
    saveTests();
    var total = currentVariant(sec, st).questions.length;
    var prog = els.slide.querySelector('[data-role="progress"]');
    if (prog) prog.textContent = progressText(st, total);
    var btn = els.slide.querySelector('[data-act="check"]');
    if (btn) btn.disabled = answeredCount(st, total) < total;
  }

  function onCheck() {
    var sec = sectionOfCurrent();
    if (!sec) return;
    getTestState(sec).checked = true;
    saveTests();
    renderCurrent();
    var score = els.slide.querySelector('[data-role="score"]');
    if (score) { score.focus(); score.scrollIntoView({ block: 'center' }); }
  }

  function onNewAttempt() {
    var sec = sectionOfCurrent();
    if (!sec) return;
    var st = getTestState(sec);
    st.attempt += 1; st.answers = {}; st.checked = false;
    saveTests();
    renderCurrent();
    window.scrollTo(0, 0);
  }

  /* ---------- Диалоги ---------- */
  function makeDialog(title) {
    var d = el('dialog');
    d.setAttribute('aria-label', title);
    d.innerHTML = '<div class="dlg__head"><h2>' + esc(title) + '</h2>' +
      '<button type="button" class="btn" data-close>Закрыть</button></div><div class="dlg__body"></div>';
    d.addEventListener('click', function (e) {
      // клик по затемнению или по «Закрыть»
      if (e.target === d || e.target.closest('[data-close]')) d.close();
    });
    document.body.appendChild(d);
    return d;
  }

  function openDialog(d) {
    if (typeof d.showModal === 'function') d.showModal();
    else d.setAttribute('open', '');
  }

  function fillList() {
    var groups = [], map = {};
    slides.forEach(function (s, i) {
      if (!map[s.group]) { map[s.group] = { name: s.group, items: [] }; groups.push(map[s.group]); }
      map[s.group].items.push({ s: s, i: i });
    });
    els.listBody.innerHTML = groups.map(function (g) {
      return '<section class="dlg__group"><h3>' + esc(g.name) + '</h3><ul class="dlg__list">' +
        g.items.map(function (x) {
          return '<li><button type="button" class="dlg__link" data-i="' + x.i + '"' +
            (x.i === current ? ' aria-current="true"' : '') + '><span class="dlg__num">' + (x.i + 1) +
            '</span><span>' + esc(x.s.title) + '</span></button></li>';
        }).join('') + '</ul></section>';
    }).join('');
  }

  function fillSourceMap() {
    var rows = slides.map(function (s, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(s.title) + '</td><td>' + esc(s.group) +
        '</td><td>' + esc(s.source) + '</td></tr>';
    }).join('');
    els.mapBody.innerHTML = '<div class="table-wrap"><table class="srcmap"><thead><tr>' +
      '<th scope="col">№</th><th scope="col">Слайд</th><th scope="col">Раздел</th><th scope="col">Источник</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  /* ---------- Каркас страницы ---------- */
  function buildShell() {
    var body = document.body;

    var bg = el('div', 'bg', '<div class="bg__scene"></div><div class="bg__grid"></div><div class="bg__blob bg__blob--a"></div><div class="bg__blob bg__blob--b"></div>');
    bg.setAttribute('aria-hidden', 'true');
    els.scene = bg.querySelector('.bg__scene');

    var deck = el('div', 'deck');
    var top = el('header', 'deck__top');
    els.chip = el('span', 'chip');
    top.appendChild(els.chip);
    var main = el('main');
    main.id = 'main';
    els.slide = el('article', 'slide');
    main.appendChild(els.slide);
    deck.appendChild(top);
    deck.appendChild(main);

    var nav = el('nav', 'navbar',
      '<div class="navbar__inner">' +
      '<button type="button" class="btn" data-nav="prev">Назад</button>' +
      '<div class="navbar__status" aria-live="off"></div>' +
      '<button type="button" class="btn btn--primary" data-nav="next">Вперёд</button>' +
      '<button type="button" class="btn" data-nav="play" aria-pressed="false" aria-label="Прогон">▷<span class="nav-long"> Прогон</span></button>' +
      '<button type="button" class="btn" data-nav="list" aria-label="Список слайдов">Список<span class="nav-long"> слайдов</span></button>' +
      '<button type="button" class="btn" data-nav="map" aria-label="Карта источника">Карта<span class="nav-long"> источника</span></button></div>');
    nav.setAttribute('aria-label', 'Навигация по слайдам');
    els.nav = nav;
    els.prev = nav.querySelector('[data-nav="prev"]');
    els.next = nav.querySelector('[data-nav="next"]');
    els.status = nav.querySelector('.navbar__status');

    body.appendChild(bg);
    body.appendChild(deck);
    body.appendChild(nav);

    var listDlg = makeDialog('Список слайдов');
    els.listDlg = listDlg;
    els.listBody = listDlg.querySelector('.dlg__body');
    var mapDlg = makeDialog('Карта источника');
    els.mapDlg = mapDlg;
    els.mapBody = mapDlg.querySelector('.dlg__body');
  }

  // Высота нижней панели -> отступ, чтобы она не перекрывала контент
  function trackNavHeight() {
    function update() {
      document.documentElement.style.setProperty('--nav-h', els.nav.offsetHeight + 'px');
    }
    update();
    if (window.ResizeObserver) new ResizeObserver(update).observe(els.nav);
    else window.addEventListener('resize', update);
  }

  /* ---------- События ---------- */
  function bindEvents() {
    els.nav.addEventListener('click', function (e) {
      var b = e.target.closest('[data-nav]');
      if (!b) return;
      var what = b.getAttribute('data-nav');
      if (what === 'play') { togglePlay(); return; }
      stopPlay();
      if (what === 'prev') goTo(current - 1);
      else if (what === 'next') goTo(current + 1);
      else if (what === 'list') { fillList(); openDialog(els.listDlg); }
      else if (what === 'map') { fillSourceMap(); openDialog(els.mapDlg); }
    });

    els.listBody.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]');
      if (!b) return;
      els.listDlg.close();
      goTo(parseInt(b.getAttribute('data-i'), 10));
    });

    els.slide.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b || b.disabled) return;
      var act = b.getAttribute('data-act');
      if (act === 'check') onCheck();
      else if (act === 'new-attempt') onNewAttempt();
      else onAnimAction(act, b);
    });

    els.slide.addEventListener('change', function (e) {
      if (e.target.matches && e.target.matches('input[type="radio"][data-q]')) onAnswer(e.target);
    });

    window.addEventListener('hashchange', function () {
      var i = indexById(hashId());
      if (i >= 0) show(i, true);
    });

    document.addEventListener('keydown', onKey);
    // Любое действие внутри слайда останавливает прогон
    els.slide.addEventListener('pointerdown', stopPlay);
  }

  /* ---------- Прогон (автопоказ) ---------- */
  var PLAY_MS = 8000;       // пауза между шагами прогона
  var playTimer = null;

  function togglePlay() { if (playTimer) stopPlay(); else startPlay(); }

  function startPlay() {
    playTimer = setInterval(playStep, PLAY_MS);
    setPlayButton(true);
  }

  function stopPlay() {
    if (!playTimer) return;
    clearInterval(playTimer);
    playTimer = null;
    setPlayButton(false);
  }

  function setPlayButton(on) {
    var b = els.nav.querySelector('[data-nav="play"]');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = on ? '❚❚<span class="nav-long"> Пауза</span>' : '▷<span class="nav-long"> Прогон</span>';
    b.setAttribute('aria-label', on ? 'Пауза' : 'Прогон');
  }

  // Шаг прогона: сначала проходим этапы анимации слайда, потом листаем дальше
  function playStep() {
    var nextStage = els.slide.querySelector('[data-act="next-stage"]');
    if (nextStage && !nextStage.disabled) { nextStage.click(); return; }
    if (current >= slides.length - 1) { stopPlay(); return; }
    goTo(current + 1);
  }

  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (document.querySelector('dialog[open]')) return;
    var t = e.target;
    if (t && t.closest && t.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="slider"]')) return;
    e.preventDefault();
    stopPlay();
    goTo(current + (e.key === 'ArrowRight' ? 1 : -1));
  }

  /* ---------- Запуск ---------- */
  function init() {
    loadTests();
    buildSlides();
    buildShell();
    bindEvents();
    trackNavHeight();
    var i = indexById(hashId());
    show(i >= 0 ? i : 0, false);
  }

  function start() {
    if (document.body) init();
    else document.addEventListener('DOMContentLoaded', init);
  }

  window.COURSE = {
    setMeta: function (m) {
      for (var k in m) if (Object.prototype.hasOwnProperty.call(m, k)) meta[k] = m[k];
    },
    addSection: function (s) { sections.push(s); },
    widget: function (name, init) { widgets[name] = init; },
    // Дополнения раздела: goals, remember, takeaways (см. CONTRACT.md §5)
    extend: function (id, extra) {
      var sec = sections.filter(function (x) { return x.id === id; })[0];
      if (!sec) { console.warn('COURSE.extend: нет раздела ' + id); return; }
      for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) sec[k] = extra[k];
    },
    start: start
  };
})();
