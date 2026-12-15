/* Живые блоки слайдов: вопрос-клик и мини-тренажёры.
   Подключается после deck.js. В html слайда: <div data-widget="имя" data-…>.
   Движок вызывает виджет при каждом показе слайда (разметка рисуется заново). */
(function () {
  'use strict';
  var W = window.COURSE.widget;

  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function num(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }   // 2 764 800
  function dec(v, d) { return String(+v.toFixed(d)).replace('.', ','); }

  /* ---- Вопрос-клик (пауза) ----
     <div class="quiz" data-widget="quiz" data-correct="1">
       <p class="quiz__q">Вопрос?</p>
       <div class="quiz__opts"><button type="button">31</button>…</div>
       <p class="quiz__why">Пояснение — откроется после верного ответа</p>
     </div> */
  W('quiz', function (box) {
    var correct = +box.getAttribute('data-correct');
    var btns = [].slice.call(box.querySelectorAll('.quiz__opts button'));
    var why = box.querySelector('.quiz__why');
    var fb = h('p', 'quiz__fb'); fb.setAttribute('aria-live', 'polite');
    box.appendChild(fb);
    if (why) why.hidden = true;
    btns.forEach(function (b, i) {
      b.type = 'button';
      b.setAttribute('data-letter', 'АБВГДЕ'.charAt(i));
      b.addEventListener('click', function () {
        if (i === correct) {
          b.classList.add('is-right');
          btns.forEach(function (o) { o.disabled = true; });
          fb.textContent = 'Верно!';
          if (why) why.hidden = false;
        } else {
          b.classList.add('is-wrong'); b.disabled = true;
          fb.textContent = 'Не то — попробуйте ещё.';
        }
      });
    });
  });

  /* ---- Байт: 8 переключателей → десятичное число и символ ASCII ----
     <div data-widget="byte" data-value="00110001"></div> */
  W('byte', function (box) {
    var bits = (box.getAttribute('data-value') || '00000000').split('').map(Number);
    box.classList.add('tool', 'byte');
    box.innerHTML = '';
    var row = h('div', 'byte__row'), out = h('p', 'tool__out');
    out.setAttribute('aria-live', 'polite');
    bits.forEach(function (bit, i) {
      var w = 128 >> i;
      var b = h('button', 'byte__bit');
      b.type = 'button';
      b.innerHTML = '<span class="byte__v"></span><small>' + w + '</small>';
      b.addEventListener('click', function () { bits[i] = 1 - bits[i]; draw(); });
      row.appendChild(b);
    });
    box.appendChild(h('p', 'tool__hint', 'Нажимайте на биты — число пересчитается'));
    box.appendChild(row); box.appendChild(out);
    function draw() {
      var sum = 0, parts = [];
      [].forEach.call(row.children, function (b, i) {
        var w = 128 >> i;
        b.querySelector('.byte__v').textContent = bits[i];
        b.setAttribute('aria-pressed', bits[i] ? 'true' : 'false');
        b.setAttribute('aria-label', 'Бит с весом ' + w + ': ' + bits[i]);
        if (bits[i]) { sum += w; parts.push(w); }
      });
      var ch = sum >= 32 && sum <= 126 ? ' · символ ASCII «' + String.fromCharCode(sum) + '»' : '';
      out.innerHTML = '<b>' + sum + '</b> = ' + (parts.join(' + ') || '0') + ch;
    }
    draw();
  });

  /* ---- Время скачивания: тариф (Мбит/с) и файл (ГБ) ----
     <div data-widget="speed" data-mbit="100" data-gb="2.5"></div> */
  W('speed', function (box) {
    box.classList.add('tool');
    box.innerHTML =
      '<div class="tool__fields">' +
      '<label>Тариф, Мбит/с <input type="number" min="1" step="1" data-k="mbit"></label>' +
      '<label>Файл, ГБ <input type="number" min="0.1" step="0.1" data-k="gb"></label></div>' +
      '<p class="tool__out" aria-live="polite"></p>';
    var mbit = box.querySelector('[data-k="mbit"]'), gb = box.querySelector('[data-k="gb"]');
    mbit.value = box.getAttribute('data-mbit') || 100;
    gb.value = box.getAttribute('data-gb') || 2.5;
    function draw() {
      var m = +mbit.value, g = +gb.value;
      if (!(m > 0) || !(g > 0)) { box.querySelector('.tool__out').textContent = 'Введите положительные числа'; return; }
      var mbps = m / 8, sec = g * 1000 / mbps;                  // ГБ → МБ (десятичные приставки)
      box.querySelector('.tool__out').innerHTML =
        m + ' Мбит/с ÷ 8 = <b>' + dec(mbps, 2) + ' МБ/с</b> → ' + dec(g, 2) + ' ГБ за <b>≈ ' +
        (sec < 120 ? dec(sec, 0) + ' с' : dec(sec / 60, 1) + ' мин') + '</b>';
    }
    mbit.addEventListener('input', draw); gb.addEventListener('input', draw); draw();
  });

  /* ---- Цвет пикселя RGB: три ползунка ----
     <div data-widget="rgb" data-rgb="65,145,230"></div> */
  W('rgb', function (box) {
    var v = (box.getAttribute('data-rgb') || '65,145,230').split(',').map(Number);
    box.classList.add('tool', 'rgb');
    box.innerHTML = '<div class="rgb__swatch" aria-hidden="true"></div><div class="rgb__sliders"></div><p class="tool__out" aria-live="polite"></p>';
    var wrap = box.querySelector('.rgb__sliders'), sw = box.querySelector('.rgb__swatch');
    ['R — красный', 'G — зелёный', 'B — синий'].forEach(function (name, i) {
      var lab = h('label', 'rgb__ch rgb__ch--' + 'rgb'.charAt(i));
      lab.textContent = name + ' ';
      var inp = h('input'); inp.type = 'range'; inp.min = 0; inp.max = 255; inp.value = v[i];
      inp.addEventListener('input', function () { v[i] = +inp.value; draw(); });
      lab.appendChild(inp); wrap.appendChild(lab);
    });
    function hex(n) { return ('0' + n.toString(16).toUpperCase()).slice(-2); }
    function draw() {
      sw.style.background = 'rgb(' + v.join(',') + ')';
      box.querySelector('.tool__out').innerHTML = 'R <b>' + v[0] + '</b> · G <b>' + v[1] + '</b> · B <b>' + v[2] +
        '</b> = <b>#' + v.map(hex).join('') + '</b> · 3 байта на пиксель';
    }
    draw();
  });

  /* ---- Сколько байтов занимает текст в UTF-8 ----
     <div data-widget="utf8" data-text="Сеть 5G"></div> */
  W('utf8', function (box) {
    box.classList.add('tool', 'utf8');
    box.innerHTML = '<label>Текст <input type="text" maxlength="40"></label><div class="utf8__chars"></div><p class="tool__out" aria-live="polite"></p>';
    var inp = box.querySelector('input'), chars = box.querySelector('.utf8__chars');
    inp.value = box.getAttribute('data-text') || 'Сеть 5G';
    var enc = window.TextEncoder ? new TextEncoder() : null;
    function size(c) {
      if (enc) return enc.encode(c).length;
      var p = c.codePointAt(0); return p < 128 ? 1 : p < 2048 ? 2 : p < 65536 ? 3 : 4;
    }
    function draw() {
      chars.innerHTML = ''; var total = 0;
      Array.from(inp.value).forEach(function (c) {
        var n = size(c); total += n;
        var d = h('span', 'utf8__c utf8__c--' + n);
        d.innerHTML = '<b>' + (c === ' ' ? '␣' : c) + '</b><small>' + n + ' Б</small>';
        chars.appendChild(d);
      });
      box.querySelector('.tool__out').innerHTML = 'Итого: <b>' + total + ' байт</b> в UTF-8';
    }
    inp.addEventListener('input', draw); draw();
  });

  /* ---- Объём растрового изображения ----
     <div data-widget="imgsize" data-w="1280" data-h="720" data-bits="24"></div> */
  W('imgsize', function (box) {
    box.classList.add('tool');
    box.innerHTML = '<div class="tool__fields">' +
      '<label>Ширина, пикс. <input type="number" min="1" data-k="w"></label>' +
      '<label>Высота, пикс. <input type="number" min="1" data-k="h"></label>' +
      '<label>Бит на пиксель <input type="number" min="1" max="48" data-k="bits"></label></div>' +
      '<p class="tool__out" aria-live="polite"></p>';
    ['w', 'h', 'bits'].forEach(function (k) {
      var i = box.querySelector('[data-k="' + k + '"]');
      i.value = box.getAttribute('data-' + k);
      i.addEventListener('input', draw);
    });
    function draw() {
      var g = function (k) { return +box.querySelector('[data-k="' + k + '"]').value; };
      var bytes = g('w') * g('h') * g('bits') / 8;
      box.querySelector('.tool__out').innerHTML = g('w') + ' × ' + g('h') + ' × ' + g('bits') + ' бит ÷ 8 = <b>' +
        num(Math.round(bytes)) + ' байт ≈ ' + dec(bytes / 1e6, 2) + ' МБ</b>';
    }
    draw();
  });
})();
