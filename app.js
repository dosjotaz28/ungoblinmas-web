/* Un Goblin Más · landing de comisiones. Sin librerías. */
(() => {
  const WA = '573118569761';
  const waLink = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = i => String(i).padStart(2, '0');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- Secret Troll: aparece desde el 23 dic 2026 ---------- */
  const secretOpen = Date.now() >= Date.parse('2026-12-23T00:00:00-05:00');
  if (secretOpen) {
    const art = document.createElement('article');
    art.className = 'mini f-t';
    art.id = 'secret-troll';
    art.innerHTML = `
      <div class="mini__txt">
                <h3>Secret Troll</h3>
        <p class="mini__d">El troll azul del Secret Santa.</p>
        <a class="btn" href="#contacto" data-wa="Hola, quiero una mini pintada como el Secret Troll.">Quiero una así</a>
      </div>
      <div class="vwrap">
        <figure class="viewer" data-fx=".47" data-fy=".45" data-z="1.8" data-start="6" data-dir="img/troll-360" data-n="6" aria-label="Secret Troll en 360 grados">
          <img src="img/troll-360/06.jpg" alt="Secret Troll, troll de piel azul con un garrote, visto de frente" width="1200" height="2132" loading="lazy">
        </figure>
        <div class="vctl"></div>
      </div>`;
    $('.gal__track').insertBefore(art, $('.gal__more'));
  }

  const minis = $$('.mini');

  /* Nombre en grande detrás de la foto (decorativo) */
  minis.forEach(m => {
    const b = document.createElement('p');
    b.className = 'mini__big';
    b.setAttribute('aria-hidden', 'true');
    const h3 = $('h3', m);
    h3.style.setProperty('--ch', Math.max(5, ...h3.textContent.split(/[ \n\t]+/).map(w => w.length)));
    b.innerHTML = `<span>${m.dataset.big || h3.textContent}</span>`;
    m.prepend(b);
  });
  const fitBig = () => $$('.mini__big').forEach(b => {
    if (!b.offsetParent) return;
    const sp = b.firstChild;
    b.style.fontSize = '100px';
    b.style.fontSize = Math.min(320, b.parentElement.clientHeight * .3, 100 * b.clientWidth / sp.offsetWidth).toFixed(1) + 'px';
  });

  // nombres de fondo del hero y de cada sección: ocupan el ancho disponible
  const fitWide = () => $$('.hero__big, .sec__big').forEach(b => {
    const sp = b.firstElementChild;
    b.style.fontSize = '100px';
    const k = b.classList.contains('hero__big') ? .96 : .98;
    b.style.fontSize = Math.min(b.classList.contains('hero__big') ? 300 : 260, 100 * b.clientWidth * k / sp.offsetWidth).toFixed(1) + 'px';
  });
  fitWide();
  addEventListener('resize', fitWide, { passive: true });
  if (document.fonts) document.fonts.ready.then(fitWide);

  /* ---------- Cortes de línea: ninguna línea termina en conector ni queda una palabra sola ---------- */
  const CON = /(?<=^|\s)(a|al|con|de|del|el|en|la|las|lo|los|mi|o|para|por|que|se|su|te|tu|un|una|y)\s+/gi;
  $$('h1 span, h2, h3, p, summary, .tile span, .tile b, .legend, legend, .btn, .net__d').forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      let t = n.nodeValue.replace(CON, (m, w) => w + '\u00a0').replace(/(\d) %/g, '$1\u00a0%');
      n.nodeValue = t;
    }
  });
  // en textos de párrafo la última palabra corta nunca queda sola
  $$('p, summary, .tile span, .net__d').forEach(el => {
    const n = [...el.childNodes].reverse().find(x => x.nodeType === 3 && x.nodeValue.trim());
    if (!n || n.nodeValue.trim().split(/\s+/).length < 3) return;
    n.nodeValue = n.nodeValue.replace(/\s+(\S{1,10}\s*)$/, '\u00a0$1');
  });

  /* ---------- WhatsApp directo en "Quiero una así" ---------- */
  $$('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Títulos que suben desde una máscara (mismo movimiento que la portada) ---------- */
  const masked = [...$$('.mini h3'), ...$$('.h2')];
  masked.forEach(h => {
    h.innerHTML = `<span class="mk"><span>${h.innerHTML}</span></span>`;
  });
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const t = en.target;
      (t.classList.contains('mini') ? $('.mk', t) : t).classList.add('in');
      t.classList.add('in');
      revealIO.unobserve(t);
    });
  }, { threshold: .25 });
  minis.forEach(m => revealIO.observe(m));
  $$('.h2 .mk').forEach(m => revealIO.observe(m));

  /* ---------- Visor 360: se gira arrastrando o con las flechas, nunca solo ---------- */
  const ARC = (d) => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d > 0 ? 'M25 19.5c-1.6 3.3-5 5.5-9 5.5-5.5 0-10-4.5-10-10S10.5 5 16 5c3.4 0 6.4 1.7 8.2 4.3' : 'M7 19.5c1.6 3.3 5 5.5 9 5.5 5.5 0 10-4.5 10-10S21.5 5 16 5c-3.4 0-6.4 1.7-8.2 4.3'}"/><path d="${d > 0 ? 'M25.5 3.5v6.2h-6.2' : 'M6.5 3.5v6.2h6.2'}"/></svg>`;
  const ORBIT = '<svg class="vorb" viewBox="0 0 48 24" aria-hidden="true"><path d="M33 19.2c7.3-1.4 12-4 12-7.2 0-4.4-9.4-8-21-8S3 7.6 3 12c0 4 7.8 7.3 18 7.9"/><path d="M17.5 16.4l4.2 3.6-4.2 3.4"/></svg>';
  class Viewer {
    constructor(fig) {
      this.fig = fig;
      this.frames = Array.from({ length: +fig.dataset.n }, (_, i) => `${fig.dataset.dir}/${pad(i + 1)}.jpg`);
      if (fig.dataset.start) { const k = +fig.dataset.start - 1; this.frames = [...this.frames.slice(k), ...this.frames.slice(0, k)]; } // vista de portada distinta de la 01
      if (fig.dataset.rev !== undefined) this.frames = [this.frames[0], ...this.frames.slice(1).reverse()]; // fotos tomadas girando al otro lado
      this.poster = $('img', fig);
      // la escena: todas las vistas viven en un contenedor que puede acercarse y alejarse
      this.stage = document.createElement('div');
      this.stage.className = 'vstage';
      fig.appendChild(this.stage);
      this.stage.appendChild(this.poster);
      this.card = fig.closest('.mini');
      const card = fig.closest('.mini');
      if (card) {
        card.style.setProperty('--ar', (this.poster.getAttribute('width') / this.poster.getAttribute('height')).toFixed(4));
        // la tarjeta toma el color liso del borde de la foto, para que la foto se funda sin manchas
        const edge = () => {
          try {
            const c = document.createElement('canvas'), W = 40, H = 50;
            c.width = W; c.height = H;
            const x = c.getContext('2d', { willReadFrequently: true });
            x.drawImage(this.poster, 0, 0, W, H);
            const d = x.getImageData(0, 0, W, H).data;
            let r = 0, g = 0, b = 0, n = 0;
            for (let y = 0; y < H; y++) for (const xx of [5, 6, W - 7, W - 6]) {
              const k = (y * W + xx) * 4; r += d[k]; g += d[k + 1]; b += d[k + 2]; n++;
            }
            card.style.setProperty('--edge', `rgb(${r / n | 0} ${g / n | 0} ${b / n | 0})`);
          } catch (e) { /* si no se puede leer la foto, queda el fondo tinta */ }
        };
        if (this.poster.complete && this.poster.naturalWidth) edge(); else this.poster.addEventListener('load', edge, { once: true });
      }
      this.i = 0;
      this.imgs = null;
      const ctl = $('.vctl', fig.closest('.vwrap'));
      if (ctl) {
        ctl.innerHTML = `<button type="button" class="vbtn" data-d="-1" aria-label="Girar a la izquierda">${ARC(-1)}</button>
          <div class="vmid"><span class="vlab">${ORBIT}<b>360°</b></span><span class="vdots" aria-hidden="true">${this.frames.map(() => '<i></i>').join('')}</span></div>
          <button type="button" class="vbtn" data-d="1" aria-label="Girar a la derecha">${ARC(1)}</button>`;
        this.dots = $$('.vdots i', ctl);
        $$('.vbtn', ctl).forEach(b => this.hold(b, +b.dataset.d));
      }
      this.paint();
      this.bind();
    }
    // primer plano de la cara: la mini arranca cerca y la cámara se aleja sola al llegar la tarjeta
    zoomVars() {
      const c = this.card, f = this.fig, st = this.stage;
      if (!c || reduce) return;
      const W = st.offsetWidth, H = st.offsetHeight, vw = f.clientWidth, vh = f.clientHeight;
      if (!W || !vh) return;
      const Z = +f.dataset.z || 2.4, fx = +f.dataset.fx || .5, fy = +f.dataset.fy || .4;
      let tx = vw / 2 - st.offsetLeft - Z * fx * W, ty = vh / 2 - st.offsetTop - Z * fy * H;
      if (Z * W >= vw) tx = clamp(tx, vw - st.offsetLeft - Z * W, -st.offsetLeft);
      if (Z * H >= vh) ty = clamp(ty, vh - st.offsetTop - Z * H, -st.offsetTop);
      c.style.setProperty('--zt', `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${Z})`);
      c.classList.add('zm');
    }
    arrive() { if (this.card) this.card.classList.add('arrived'); } // quien toca la mini no espera al acercamiento
    load() {
      if (this.imgs) return;
      this.imgs = this.frames.map((src, i) => {
        if (i === 0) return this.poster;
        const im = new Image();
        im.decoding = 'async'; im.src = src; im.alt = '';
        im.setAttribute('aria-hidden', 'true');
        this.stage.appendChild(im);
        return im;
      });
    }
    paint() {
      const imgs = this.imgs || [this.poster];
      $$('img', this.fig).forEach(im => im.classList.remove('on'));
      (imgs[this.i] || imgs[0]).classList.add('on');
      (this.dots || []).forEach((d, k) => d.classList.toggle('on', k === this.i));
    }
    set(i) {
      const n = this.frames.length;
      i = ((i % n) + n) % n;
      if (i === this.i) return;
      this.i = i;
      this.paint();
      const w = this.fig.closest('.vwrap'); if (w) w.classList.add('used'); // ya giró: se quita la pista
    }
    hold(btn, d) {
      // un toque gira un paso; si se deja apretado, sigue girando
      let t1 = 0, t2 = 0;
      const stop = () => { clearTimeout(t1); clearInterval(t2); };
      const go = () => {
        this.arrive(); this.load(); this.set(this.i + d);
        btn.classList.remove('kick'); void btn.offsetWidth; btn.classList.add('kick');
      };
      btn.addEventListener('pointerdown', e => {
        e.preventDefault(); go();
        t1 = setTimeout(() => { t2 = setInterval(go, 160); }, 380);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, stop));
      btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    }
    bind() {
      const fig = this.fig;
      let x0 = 0, i0 = 0, down = false;
      fig.tabIndex = 0;
      fig.addEventListener('pointerdown', e => {
        this.arrive(); this.load();
        down = true; x0 = e.clientX; i0 = this.i;
        fig.setPointerCapture(e.pointerId);
        fig.classList.add('is-drag');
      });
      fig.addEventListener('pointermove', e => {
        if (!down) return;
        const stepPx = Math.max(24, fig.clientWidth / (this.frames.length * 1.1));
        this.set(i0 - Math.round((e.clientX - x0) / stepPx));
      });
      const up = () => { down = false; fig.classList.remove('is-drag'); };
      fig.addEventListener('pointerup', up);
      fig.addEventListener('pointercancel', up);
      fig.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        this.arrive(); this.load(); this.set(this.i + d); e.preventDefault();
      });
    }
  }
  const viewers = new Map();
  $$('.viewer').forEach(f => viewers.set(f, new Viewer(f)));

  /* Precarga las vistas cuando la mini se acerca (no gira sola) */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const v = viewers.get($('.viewer', en.target));
      if (v && en.isIntersecting) v.load();
    });
  }, { rootMargin: '50% 0px' });
  minis.forEach(m => io.observe(m));

  /* Al llegar la tarjeta (la mini a la vista), la cámara se aleja y salen los controles */
  const zoomAll = () => viewers.forEach(v => v.zoomVars());
  const arrivalIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const card = en.target.closest('.mini');
      card.classList.add('arrived');
      arrivalIO.unobserve(en.target);
    });
  }, { threshold: .7 });
  if (!reduce) $$('.vwrap').forEach(w => arrivalIO.observe(w));

  /* ---------- Galería en computador: al bajar, las tarjetas corren de lado a lado ---------- */
  const gal = $('#galeria'), pin = $('.gal__pin'), track = $('.gal__track'), barFill = $('.gal__bar i');
  const wide = matchMedia('(min-width:1024px)');
  const idx = $('.gal__idx');
  idx.innerHTML = minis.map(m => `<button type="button" data-go="${m.id}">${$('h3', m).textContent.replace(/\s+/g, ' ').trim()}</button>`).join('');
  const idxBtns = $$('button', idx);
  let maxX = 0, curX = 0, len = 1; // len: cuánto se baja para recorrer la galería (nunca más de ~1 pantalla por mini)
  const startX = m => clamp(m.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), 0, maxX);
  function sizeGal() {
    if (!wide.matches) { gal.style.height = ''; track.style.transform = ''; maxX = 0; fitBig(); zoomAll(); return; }
    track.style.transform = '';
    maxX = Math.max(0, track.scrollWidth - innerWidth);
    len = Math.max(1, Math.min(maxX, innerHeight * minis.length * 1.05));
    gal.style.height = (pin.offsetHeight + len) + 'px';
    fitBig();
    zoomAll();
  }
  function goTo(m, smooth) {
    const top = wide.matches ? gal.offsetTop + startX(m) * len / Math.max(1, maxX) : m.getBoundingClientRect().top + scrollY - 12;
    scrollTo({ top, behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }
  idxBtns.forEach((b, k) => b.addEventListener('click', () => goTo(minis[k], true)));
  // con teclado: si el foco entra a una tarjeta que está fuera de vista, la trae
  track.addEventListener('focusin', e => {
    const m = e.target.closest('.mini');
    if (m && wide.matches) { const x = startX(m); if (x < curX - 2 || x > curX + innerWidth * .5) goTo(m, false); }
  });

  /* ---------- Scroll: galería y nav que se esconde al bajar ---------- */
  let ticking = false, lastY = scrollY;
  const nav = $('#nav');
  /* Menú principal: marca la sección visible y, en celular, abre y cierra con el botón */
  const menuBtn = $('#menuBtn'), enlaces = [...document.querySelectorAll('#menu a')];
  const cerrarMenu = () => { nav.classList.remove('abierto'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => { const ab = nav.classList.toggle('abierto'); menuBtn.setAttribute('aria-expanded', ab); });
  enlaces.forEach(a => a.addEventListener('click', cerrarMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });
  const marcar = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-45% 0px -55% 0px'});
  enlaces.forEach(a => { const sec = document.querySelector(a.getAttribute('href')); if (sec) marcar.observe(sec); });
  const onScroll = () => {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    let inGal = false;
    if (maxX) {
      const r = gal.getBoundingClientRect();
      const p = clamp(-r.top / len, 0, 1);
      curX = p * maxX;
      track.style.transform = `translate3d(${(-curX).toFixed(1)}px,0,0)`;
      barFill.style.transform = `scaleX(${p.toFixed(4)})`;
      const c = curX + innerWidth / 2;
      let best = 0, d = Infinity;
      minis.forEach((m, k) => { const dd = Math.abs(m.offsetLeft + m.offsetWidth / 2 - c); if (dd < d) { d = dd; best = k; } });
      idxBtns.forEach((b, k) => b.setAttribute('aria-current', k === best ? 'true' : 'false'));
      inGal = r.top <= 1 && r.bottom >= vh - 1;
    }
    if (inGal) nav.classList.add('hide');
    else if (Math.abs(y - lastY) > 6) nav.classList.toggle('hide', y > lastY && y > vh * .6);
    lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { sizeGal(); onScroll(); });
  wide.addEventListener('change', () => { sizeGal(); onScroll(); });
  sizeGal(); onScroll();
  document.fonts && document.fonts.ready.then(() => { sizeGal(); onScroll(); });

  /* ---------- Proceso: los pasos entran en orden, una vez ---------- */
  const steps = $('.steps');
  new IntersectionObserver((en, o) => {
    if (en[0].isIntersecting) { steps.classList.add('in'); o.disconnect(); }
  }, { threshold: .3 }).observe(steps);

  /* ---------- Servicios: al elegir uno queda marcado en el formulario ---------- */
  $$('[data-pick]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const r = $$('#form input').find(x => x.value === a.dataset.pick);
    if (r) { r.checked = true; syncLvl(); renderMsg(); }
    $('#contacto').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- Preguntas: una abierta a la vez ---------- */
  const acc = $$('.acc details');
  acc.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) acc.forEach(o => { if (o !== d) o.open = false; });
  }));

  /* ---------- Formulario guiado: el mensaje se arma en vivo ---------- */
  const form = $('#form');
  const bubble = $('#bubble');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // el nivel de pintura es uno solo (o ninguno: un segundo toque lo quita); lo de 3D se suma
  const lvls = $$('input[name="lvl"]');
  function syncLvl() { lvls.forEach(o => { o.dataset.was = o.checked ? '1' : ''; }); }
  lvls.forEach(r => r.addEventListener('click', () => {
    if (r.dataset.was === '1') { r.checked = false; }
    syncLvl(); renderMsg();
  }));
  const joinY = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  function parts() {
    const list = [form.lvl.value, ...$$('input[name="extra"]:checked').map(x => x.value)].filter(Boolean);
    return { svc: joinY(list), mini: form.mini.value.trim(), cuando: form.cuando.value.trim() };
  }
  function msgText() {
    const p = parts();
    let t = `Hola, Jhon. Quiero cotizar ${p.svc || 'una mini'}.`;
    if (p.mini) t += ` La mini es ${p.mini}.`;
    if (p.cuando) t += ` La necesito para ${p.cuando}.`;
    return t;
  }
  function renderMsg() {
    const p = parts();
    const hole = s => `<span class="hole">${s}</span>`;
    bubble.innerHTML = `Hola, Jhon. Quiero cotizar&nbsp;${p.svc ? `<em>${esc(p.svc).replace(/ (y|en|con) /g, ' $1&nbsp;')}</em>` : hole('(elige qué necesitas)')}. `
      + `La&nbsp;mini es&nbsp;${p.mini ? `<em>${esc(p.mini)}</em>` : hole('(cuál)')}. `
      + `La&nbsp;necesito para&nbsp;${p.cuando ? `<em>${esc(p.cuando)}</em>` : hole('(cuándo)')}.`;
    $('#send').href = waLink(msgText());
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
  }
  form.addEventListener('input', renderMsg);
  form.addEventListener('change', renderMsg);
  form.addEventListener('submit', e => {
    e.preventDefault();
    $('#send').click();
  });
  renderMsg();

  /* ================================================================
     GOBLIN DE LA PORTADA
     Piezas del logo animado (orejas, cabeza, ojo con "+", ceja, colmillos, nariz).
     Principios: soporte primero, caída con estiramiento, aterrizaje que hunde el piso
     y suelta polvo, orejas con arrastre y resorte, el ojo mira antes que la cabeza,
     respiración, parpadeo y tic de oreja en reposo.
     ================================================================ */
  const svg = $('#goblin');
  const el = id => document.getElementById(id);
  const P = {
    mov: el('cabezaMov'), rot: el('cabezaRot'),
    oI: el('orejaI'), oD: el('orejaD'), oIdet: el('orejaIdet'), oDdet: el('orejaDdet'),
    ojo: el('ojoD'), mas: el('mas'), ceja: el('ceja'), piso: el('piso'), polvo: el('polvo')
  };
  function tf(node, o) {
    const { x = 0, y = 0, r = 0, sx = 1, sy = 1, px = 0, py = 0 } = o;
    node.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) translate(${px} ${py}) rotate(${r.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${-px} ${-py})`);
  }
  const CX = 109.42, FLOOR = 181;
  const S = {
    t: 0, floor: 0,                 // piso: 0 a 1 mientras entra
    air: -340, airV: 0, falling: false, landed: false, shown: false,
    sq: 0, sqV: 0,                  // aplastar y estirar (resorte)
    dip: 0, dipV: 0,                // hundimiento del piso (resorte)
    hx: 0, hy: 0, hr: 0, hrPrev: 0, // cabeza
    tx: 0, ty: 0, tr: 0,            // hacia dónde mira
    ex: 0, ey: 0, tex: 0, tey: 0,   // ojo
    aI: 0, vI: 0, aD: 0, vD: 0,     // orejas
    mas: 0, masV: 0, masSpin: 0,    // "+" del ojo
    blink: 1, nextBlink: 2.6, blinkT: -1,
    nextTic: 5, nextWander: 0, pointer: false,
    hop: 0                          // fase de anticipación del salto
  };
  const dust = [];

  function land(impact) {
    S.landed = true;
    S.sqV = -6.5 * impact;
    S.dipV = 80 * impact;
    for (let i = 0; i < 14; i++) {
      const side = i % 2 ? 1 : -1;
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const r0 = 1.4 + Math.random() * 2.2;
      c.setAttribute('r', r0);
      P.polvo.appendChild(c);
      dust.push({ c, r0, x: CX + side * (38 + Math.random() * 18), y: FLOOR - 1,
        vx: side * (40 + Math.random() * 110) * impact, vy: -(70 + Math.random() * 150) * impact, life: 0, max: .55 + Math.random() * .35 });
    }
  }
  function spinPlus() { S.masSpin += 360; }
  function hop() {
    if (!S.landed || S.air < -1 || S.hop > 0) return;
    S.hop = .13; // anticipación: se agacha antes de saltar
  }

  function frame(dt) {
    S.t += dt;
    const t = S.t;

    // 1) el piso entra primero
    S.floor = Math.min(1, S.floor + dt / .35);

    // 2) caída con gravedad cuando el piso ya está
    if (!S.falling && S.floor >= 1 && !S.landed) { S.falling = true; S.shown = true; }
    if (S.hop > 0) {
      S.hop -= dt;
      S.sq += (-.13 - S.sq) * Math.min(1, dt * 30); // se agacha
      if (S.hop <= 0) { S.airV = -560; S.air = -0.1; S.falling = true; S.sqV = 3; }
    }
    if (S.falling) {
      S.airV += 2600 * dt;
      S.air += S.airV * dt;
      if (S.air >= 0) {
        const impact = clamp(S.airV / 1250, .35, 1);
        S.air = 0; S.falling = false;
        const first = !S.landed;
        land(impact);
        spinPlus();
        if (first) document.documentElement.style.setProperty('--d', '0s');
      }
    }

    // 3) resortes: aplastar/estirar y piso
    const air = S.falling && S.air < 0;
    if (air) {
      const st = clamp(Math.abs(S.airV) / 7000, 0, .16);
      S.sq += (st - S.sq) * Math.min(1, dt * 18);
    } else if (S.hop <= 0) {
      S.sqV += (-300 * S.sq - 13 * S.sqV) * dt;
      S.sq += S.sqV * dt;
    }
    S.dipV += (-420 * S.dip - 16 * S.dipV) * dt;
    S.dip += S.dipV * dt;

    // 4) mirada: el ojo va primero, la cabeza después
    if (!S.pointer && t > S.nextWander) {
      S.tx = (Math.random() * 2 - 1) * 6; S.ty = (Math.random() * 2 - 1) * 3;
      S.tex = S.tx / 3; S.tey = S.ty / 2;
      S.nextWander = t + 2 + Math.random() * 2.5;
    }
    S.tr = S.tx * 1.1;
    const kEye = Math.min(1, dt * 18), kHead = Math.min(1, dt * 4.2);
    S.ex += (S.tex - S.ex) * kEye; S.ey += (S.tey - S.ey) * kEye;
    S.hx += (S.tx - S.hx) * kHead; S.hy += (S.ty - S.hy) * kHead; S.hr += (S.tr - S.hr) * kHead;
    const vr = (S.hr - S.hrPrev) / Math.max(dt, 1e-3); S.hrPrev = S.hr;

    // 5) orejas: arrastre por la velocidad vertical y por el giro, con resorte
    const vy = S.falling ? S.airV : 0;
    const base = clamp(vy * .018, -16, 16);
    const tI = clamp(base - vr * .9, -16, 16), tD = clamp(base + vr * .9, -16, 16);
    S.vI += (190 * (tI - S.aI) - 9 * S.vI) * dt; S.aI += S.vI * dt;
    S.vD += (165 * (tD - S.aD) - 8 * S.vD) * dt; S.aD += S.vD * dt;
    S.aI = clamp(S.aI, -16, 16); S.aD = clamp(S.aD, -16, 16);
    if (S.landed && t > S.nextTic) { // tic de oreja
      if (Math.random() < .5) S.vI += 260; else S.vD += 260;
      S.nextTic = t + 5 + Math.random() * 5;
    }

    // 6) parpadeo (nunca más de una vez cada 2 s)
    if (S.landed && t > S.nextBlink && S.blinkT < 0) S.blinkT = 0;
    if (S.blinkT >= 0) {
      S.blinkT += dt;
      const b = S.blinkT;
      S.blink = b < .06 ? 1 - b / .06 * .9 : b < .15 ? .1 + (b - .06) / .09 * .9 : 1;
      if (b >= .15) { S.blinkT = -1; S.blink = 1; S.nextBlink = t + 2.4 + Math.random() * 3.2; }
    }

    // 7) "+": da una vuelta al aterrizar y gira con el scroll
    S.masV += ((S.masSpin + scrollY * .35) - S.mas) * 60 * dt - S.masV * 11 * dt;
    S.mas += S.masV * dt;

    // 8) respiración
    const breath = S.landed && !S.falling ? Math.sin(t * 2 * Math.PI / 3.2) * .012 : 0;

    // ---- pintar ----
    tf(P.piso, { sx: Math.max(.001, 1 - Math.pow(1 - S.floor, 3)), px: CX, py: FLOOR });
    P.piso.setAttribute('d', `M30,${FLOOR} Q${CX},${(FLOOR + S.dip * 2).toFixed(2)} 189,${FLOOR}`);
    const sy = 1 + S.sq + breath, sx = 1 - S.sq * .8 - breath * .6;
    P.mov.style.opacity = S.shown ? 1 : 0;
    tf(P.mov, { x: S.hx, y: S.air + S.dip + S.hy * .4, sx, sy, px: CX, py: 174.5 });
    tf(P.rot, { r: S.hr, px: CX, py: 150 });
    tf(P.oI, { r: S.aI, px: 64, py: 120 }); tf(P.oIdet, { r: S.aI, px: 64, py: 120 });
    tf(P.oD, { r: -S.aD, px: 154.84, py: 120 }); tf(P.oDdet, { r: -S.aD, px: 154.84, py: 120 });
    tf(P.ojo, { x: S.ex, y: S.ey, sy: S.blink, px: 133.43, py: 136.33 });
    tf(P.ceja, { x: S.ex, y: S.ey, sy: S.blink, px: 85.67, py: 137.5 });
    tf(P.mas, { r: S.mas, px: 133.43, py: 136.33 });

    // polvo con gravedad, que gira y se encoge antes de irse
    for (let i = dust.length - 1; i >= 0; i--) {
      const d = dust[i];
      d.life += dt;
      d.vy += 520 * dt; d.vx *= 1 - 1.8 * dt;
      d.x += d.vx * dt; d.y += d.vy * dt;
      const k = 1 - d.life / d.max;
      if (k <= 0 || d.y > FLOOR + 30) { d.c.remove(); dust.splice(i, 1); continue; }
      d.c.setAttribute('cx', d.x.toFixed(2)); d.c.setAttribute('cy', d.y.toFixed(2));
      d.c.setAttribute('r', (d.r0 * k).toFixed(2));
    }
  }

  function pose() { // reposo estático (movimiento reducido)
    S.floor = 1; S.air = 0; S.landed = true; S.shown = true;
    frame(0);
  }

  if (svg) {
    if (reduce) {
      pose();
    } else {
      let last = performance.now(), running = true, raf = 0;
      const loop = now => {
        const dt = Math.min(.033, (now - last) / 1000);
        last = now;
        frame(dt);
        raf = running ? requestAnimationFrame(loop) : 0;
      };
      frame(0);
      setTimeout(() => { last = performance.now(); raf = requestAnimationFrame(loop); }, 250);
      new IntersectionObserver(en => {
        running = en[0].isIntersecting;
        if (running && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      }).observe(svg);
      addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = svg.getBoundingClientRect();
        if (r.bottom < 0) return;
        const nx = clamp((e.clientX - (r.left + r.width / 2)) / (innerWidth * .5), -1, 1);
        const ny = clamp((e.clientY - (r.top + r.height * .55)) / (innerHeight * .5), -1, 1);
        S.pointer = true;
        S.tx = nx * 8; S.ty = ny * 4;
        S.tex = nx * 2.6; S.tey = ny * 1.8;
      }, { passive: true });
      document.addEventListener('mouseleave', () => { S.pointer = false; });
      svg.addEventListener('mousedown', e => e.preventDefault()); // con el mouse no queda el recuadro de foco; con teclado sí
      svg.addEventListener('click', hop);
      svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hop(); } });
    }
  }

  /* ---------- Entrada de la portada: el texto sube cuando el goblin aterriza ---------- */
  document.documentElement.style.setProperty('--d', reduce ? '0s' : '.85s');
  requestAnimationFrame(() => document.body.classList.add('ready'));
})();


/* Reseña de Santa Katherine: ventana emergente */
(() => {
  const dlg = document.getElementById('resena');
  if (!dlg || !dlg.showModal) return;
  let abrio = null;
  document.querySelectorAll('[data-resena]').forEach(b => b.addEventListener('click', () => {
    abrio = b; dlg.showModal(); document.documentElement.classList.add('resena-on');
  }));
  dlg.querySelector('[data-cerrar]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { document.documentElement.classList.remove('resena-on'); if (abrio) abrio.focus({preventScroll:true}); });
})();
