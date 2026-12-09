/* ==========================================================================
   CONVITE DE FORMATURA — interações (o conteúdo vem de js/config.js)
   ========================================================================== */
(() => {
  'use strict';
  const C = window.CONVITE;
  if (!C) return console.error('config.js não carregou');

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const strip = (s) => String(s ?? '').replace(/<[^>]*>/g, '');
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html ?? ''; };
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const TZ = C.fusoHorario || 'America/Sao_Paulo';
  const parts = (d) => Object.fromEntries(new Intl.DateTimeFormat('pt-BR', {
    timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
  }).formatToParts(d).map((p) => [p.type, p.value]));
  const hora = (d) => { const p = parts(d); return `${+p.hour}h${p.minute === '00' ? '' : p.minute}`; };
  const dataTxt = (d) => { const p = parts(d); return `${p.day} de ${p.month} de ${p.year}`; };
  const mapa = (ev) => ev.mapa || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(strip(`${ev.local}, ${ev.endereco}`))}`;
  const agenda = (titulo, ev) => {
    const z = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const a = new Date(ev.inicio), b = ev.fim ? new Date(ev.fim) : new Date(a.getTime() + 3 * 36e5);
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
      action: 'TEMPLATE', text: `${titulo} · ${C.nome}`, dates: `${z(a)}/${z(b)}`, location: strip(`${ev.local}, ${ev.endereco}`)
    });
  };
  const ICON = {
    camera: '<svg viewBox="0 0 24 24"><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.2l1.6-2h7.4l1.6 2h2.2A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.6"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    insta: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/></svg>'
  };

  function photo(src, { label = '', zoom = false, lazy = true } = {}) {
    return `<figure class="ph${src ? '' : ' is-empty'}"${zoom ? ` data-zoom tabindex="0" role="button" aria-label="Ampliar foto: ${esc(label)}"` : ''}>` +
      (src ? `<img src="${esc(src)}" alt="${esc(label)}"${lazy ? ' loading="lazy"' : ''} decoding="async">` : '') +
      `<div class="ph__empty" aria-hidden="true">${ICON.camera}<span>${label || 'Sua foto aqui'}</span>${src ? `<code>${esc(src)}</code>` : ''}</div></figure>`;
  }

  /* ----------------------------------------------------------- 1. capa */
  const K = C.capa;
  document.title = `${C.nome} ${C.sobrenome} · Formatura ${K.turma}`;
  set('coverPhoto', photo(K.foto, { label: 'Foto da capa', lazy: false }));
  set('coverMast', K.revista);
  set('coverClassLbl', K.turmaRotulo);
  set('coverClass', K.turma);
  set('coverIssue', K.edicao);
  set('coverLines', K.chamadas.map((l) => `<li>${l}</li>`).join(''));
  /* recorte: copia o capelo para a frente do título (efeito capa de revista) */
  (() => {
    const r = K.recorte, img = $('#coverPhoto img');
    if (!r || !img) return;
    const build = () => {
      try {
        const W = img.naturalWidth; if (!W) return;
        const cv = document.createElement('canvas');
        cv.width = r.largura; cv.height = r.altura;
        const ctx = cv.getContext('2d');
        ctx.drawImage(img, r.x, r.y, r.largura, r.altura, 0, 0, r.largura, r.altura);
        const px = ctx.getImageData(0, 0, r.largura, r.altura), d = px.data, lim = r.limiar ?? 55;
        for (let i = 0; i < d.length; i += 4) {
          const lum = .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2];
          d[i + 3] = Math.round(255 * Math.min(1, Math.max(0, (lim + 25 - lum) / 25)));
        }
        ctx.putImageData(px, 0, 0);
        cv.className = 'cover__cut'; cv.setAttribute('aria-hidden', 'true');
        cv.style.left = `${r.x / W * 100}%`;
        cv.style.width = `${r.largura / W * 100}%`;
        cv.style.top = `${r.y / W * 100}cqw`;
        $('#capa').insertBefore(cv, $('.cover__name'));
      } catch (e) { /* sem permissão para ler a imagem: mantém a capa normal */ }
    };
    img.complete && img.naturalWidth ? build() : img.addEventListener('load', build, { once: true });
  })();
  set('coverFirst', `<span class="cover__script">${C.nome}</span>`);   // nome em letra caligráfica (letras ligadas)
  set('coverLast', C.sobrenome);
  set('coverInvite', K.convite);

  /* ----------------------------------------------------------- 2. cerimônia */
  const CE = C.cerimonia, dCe = new Date(CE.inicio);
  set('ceTitle', CE.titulo);
  set('ceDate', dataTxt(dCe));
  set('ceTime', hora(dCe));
  set('cePlace', CE.local);
  set('ceAddr', CE.endereco);
  set('ceLinks', `<a class="link-btn" href="${esc(mapa(CE))}" target="_blank" rel="noopener">${ICON.pin} Ver localização</a>
    <a class="link-btn" href="${esc(agenda(strip(CE.titulo), CE))}" target="_blank" rel="noopener">${ICON.cal} Agenda</a>`);

  const T = C.turma || {};
  set('turmaPhoto', photo(T.foto, { label: 'Foto da turma', zoom: true }));
  set('turmaCap', T.legenda || '');

  /* ----------------------------------------------------------- 3. contagem */
  set('cdTitle', C.contagem.titulo);
  set('cdSub', C.contagem.subtitulo || '');

  /* ----------------------------------------------------------- 4. galeria */
  const G = C.galeria;
  set('gaLabel', G.rotulo); set('gaTitle', G.titulo); set('gaCaption', G.frase);
  set('collage', G.fotos.map((f, i) => photo(f.src, { label: f.legenda, zoom: true })).join(''));
  $$('#collage .ph').forEach((p, i) => { p.setAttribute('data-reveal', ''); p.style.setProperty('--d', `${i * .1}s`); });

  /* ----------------------------------------------------------- 5. recado */
  const N = C.recado;
  set('notePhoto', photo(N.foto, { label: 'Foto do recado', lazy: false }));   // carrega já na abertura, sem esperar a rolagem
  set('noteLabel', N.rotulo); set('noteName', C.nome);
  set('noteText', N.texto); set('notePhrase', N.frase); set('noteBye', N.despedida); set('noteSign', `<span>${N.assinatura}</span>`);

  /* ----------------------------------------------------------- 6. celebração */
  const CL = C.celebracao, dCl = new Date(CL.inicio), pCl = parts(dCl);
  set('clPre', CL.rotulo); set('clTitle', CL.titulo);
  set('clPlace', CL.local); set('clAddr', CL.endereco);
  set('clWeekday', pCl.weekday); set('clDate', dataTxt(dCl));
  set('clTime', CL.fim ? `${hora(dCl)} – ${hora(new Date(CL.fim))}` : hora(dCl));
  set('clFood', CL.destaque); set('clPhrase', CL.frase);
  set('clLinks', `<a class="link-btn" href="${esc(mapa(CL))}" target="_blank" rel="noopener">${ICON.pin} Ver localização</a>
    <a class="link-btn" href="${esc(agenda(strip(CL.titulo), CL))}" target="_blank" rel="noopener">${ICON.cal} Agenda</a>`);

  /* ----------------------------------------------------------- 6b. linha do tempo (carrossel de cards) */
  (() => {
    const L = C.linhaDoTempo, track = $('#tlTrack');
    if (!L || !track) return;
    set('tlLabel', L.rotulo); set('tlTitle', L.titulo); set('tlHint', L.dica || '');
    const cards = (L.cards || []).filter((c) => c.foto);   // só mostra os cards que têm foto
    const etapas = [...new Set(cards.map((c) => c.etapa))];
    set('tlSteps', etapas.map((e, i) => {
      const ano = (cards.find((c) => c.etapa === e) || {}).ano || '';
      return `<li><button type="button" data-step="${i}"><i></i><b>${esc(e)}</b><small>${esc(ano)}</small></button></li>`;
    }).join(''));
    track.innerHTML = cards.map((c, i) => `<article class="tl-card${c.inteira ? ' tl-card--inteira' : ''}" data-i="${i}" data-step="${etapas.indexOf(c.etapa)}">
        <span class="tl-card__tag">${esc(c.etapa)} · ${esc(c.ano || '')}</span>
        ${photo(c.foto, { label: c.legenda || `Foto do ${c.etapa}`, zoom: !!c.foto })}
      </article>`).join('');
    // cards "inteira": a moldura da foto ganha o formato da própria foto
    $$('.tl-card--inteira .ph img', track).forEach((img) => {
      const fit = () => { if (img.naturalWidth) img.closest('.ph').style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`; };
      img.complete ? fit() : img.addEventListener('load', fit, { once: true });
    });
    const items = $$('.tl-card', track), steps = $$('#tlSteps button');
    const go = (i) => {
      const el = items[Math.max(0, Math.min(items.length - 1, i))]; if (!el) return;
      track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.clientWidth) / 2, behavior: 'smooth' });
    };
    let active = -1;
    const update = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bd = Infinity;
      items.forEach((el, i) => { const d = Math.abs(el.offsetLeft + el.clientWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      if (best === active) return; active = best;
      items.forEach((el, i) => el.classList.toggle('is-active', i === best));
      const st = +items[best].dataset.step;
      steps.forEach((b, i) => { b.classList.toggle('is-on', i === st); b.classList.toggle('is-past', i < st); });
      $('#tlPrev').disabled = best === 0; $('#tlNext').disabled = best === items.length - 1;
    };
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    $('#tlPrev').addEventListener('click', () => go(active - 1));
    $('#tlNext').addEventListener('click', () => go(active + 1));
    steps.forEach((b) => b.addEventListener('click', () => go(items.findIndex((el) => +el.dataset.step === +b.dataset.step))));
    // arrastar com o mouse no computador (no celular o dedo já desliza)
    let down = null;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, s: track.scrollLeft, moved: false }; track.classList.add('is-drag'); });
    window.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 4) down.moved = true; track.scrollLeft = down.s - dx; });
    window.addEventListener('pointerup', () => {
      if (!down) return; const moved = down.moved; down = null; track.classList.remove('is-drag');
      if (moved) { go(active); track.addEventListener('click', (ev) => { ev.stopPropagation(); ev.preventDefault(); }, { capture: true, once: true }); }
    });
    requestAnimationFrame(update);
  })();

  /* ----------------------------------------------------------- 7. RSVP + final */
  set('finalLegenda', C.final.legenda || '');
  set('finalPhoto', photo(C.final.foto, { label: 'Foto final', lazy: false }));   // carrega já na abertura

  /* ----------------------------------------------------------- mural de fotos (arrastar para explorar) */
  (() => {
    const M = C.mural || {}, view = $('#muView'), board = $('#muBoard');
    if (!view || !board) return;
    set('muLabel', M.rotulo || ''); set('muTitle', M.titulo || ''); set('muHint', M.dica || '');
    // cada foto: "caminho.jpg" ou { src, foco: [x, y] }
    const itens = (M.fotos || []).filter(Boolean).map((f) => (typeof f === 'string' ? { src: f, foco: [.5, .5] } : { foco: [.5, .5], ...f }));
    const fotos = itens.map((f) => f.src);
    // blocos no formato de "nuvem" (x, y, largura, altura) num quadro de 640 × 360
    const T = [[39,162,47,67],[89,119,47,39],[89,162,83,51],[89,216,40,40],[132,216,40,40],[140,77,108,81],[175,162,137,94],[132,259,82,49],[217,259,50,49],[251,28,60,73],[251,104,60,54],[270,259,93,72],[315,49,60,69],[315,121,113,83],[315,207,48,49],[377,65,98,53],[366,207,62,80],[431,121,44,44],[479,96,71,69],[433,168,88,69],[432,240,62,63],[497,240,49,49],[524,168,26,26],[554,153,48,42],[524,198,78,40]];
    // mosaico grande: divide um retângulo em blocos de tamanhos variados e mantém os que formam uma "nuvem" oval
    void T;
    let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const nFotos = (M.fotos || []).filter(Boolean).length;
    // monta a nuvem num quadro de (1100 × 620) × escala; os blocos têm sempre o mesmo tamanho,
    // então um quadro maior = mais blocos
    const montar = (esc, sd) => {
      seed = sd; const W = Math.round(1100 * esc), H = Math.round(620 * esc), t = [];
      (function split(x, y, w, h) {
        if (w * h < 15000 || (w < 110 && h < 110)) { t.push([x, y, w, h]); return; }
        const vertical = w / h > 1.25 ? true : h / w > 1.25 ? false : rnd() < .5;
        const r = .36 + rnd() * .28;
        if (vertical) { const a = Math.round(w * r); split(x, y, a, h); split(x + a, y, w - a, h); }
        else { const a = Math.round(h * r); split(x, y, w, a); split(x, y + a, w, h - a); }
      })(0, 0, W, H);
      const out = t.filter(([x, y, w, h]) => (((x + w / 2 - W / 2) / (W * .5)) ** 2 + ((y + h / 2 - H / 2) / (H * .5)) ** 2) <= .92);   // formato de nuvem
      return { W, H, t: out };
    };
    // até 49 fotos: o mural padrão. Mais que isso: cresce até ter exatamente um bloco por foto (sem espaço vazio)
    let quadro = montar(1, 11);
    if (nFotos > quadro.t.length) {
      let reserva = null;
      busca: for (let esc = 1.02; esc < 5; esc += .01) {
        for (const sd of [11, 7, 23, 5, 31, 13, 17, 19, 29, 37, 41, 43]) {
          const q = montar(esc, sd);
          if (q.t.length === nFotos) { quadro = q; reserva = null; break busca; }
          if (q.t.length > nFotos && !reserva) reserva = { q, esc };
        }
        if (reserva && esc - reserva.esc > .25) { quadro = reserva.q; break; }
      }
    }
    const BW0 = quadro.W, BH0 = quadro.H, all = quadro.t;
    const X0 = 0, Y0 = 0, BW = BW0, BH = BH0;
    // escala do mural: fotos maiores na tela (330 = tamanho; aumente para fotos ainda maiores)
    board.style.width = `${(330 * BW / 582).toFixed(2)}cqw`;
    board.style.height = `${(330 * BH / 582).toFixed(2)}cqw`;
    // sem repetir: cada foto vai para o bloco de formato mais parecido (deitado, quadrado, em pé),
    // dando preferência aos blocos do meio do mural; os blocos que sobram ficam vazios
    const n = fotos.length, pick = all.map(() => -1);
    const render = () => {
      board.innerHTML = all.map(([x, y, w, h], i) => {
        const k = pick[i], src = k >= 0 ? fotos[k] : '';
        return `<div class="mural-tile" style="left:${((x - X0) / BW * 100).toFixed(3)}%;top:${((y - Y0) / BH * 100).toFixed(3)}%;width:${(w / BW * 100).toFixed(3)}%;height:${(h / BH * 100).toFixed(3)}%" data-i="${k}">${photo(src, { label: '', lazy: false })}</div>`;
      }).join('');
      $$('.mural-tile', board).forEach((tile) => {
        const k = +tile.dataset.i, img = $('img', tile); if (!img) return;
        const [fx, fy] = itens[k].foco; img.style.objectPosition = `${fx * 100}% ${fy * 100}%`;
        const fig = img.closest('.ph'), ok = () => fig.classList.add('is-loaded');
        if (img.complete && img.naturalWidth) ok(); img.addEventListener('load', ok);
        img.addEventListener('error', () => fig.classList.add('is-empty'));
      });
    };
    render();
    // mede o formato de cada foto e faz o encaixe
    Promise.all(fotos.map((s) => new Promise((res) => {
      const im = new Image(); im.onload = () => res(im.naturalWidth / im.naturalHeight || 1); im.onerror = () => res(1); im.src = s;
    }))).then((ars) => {
      const pairs = [];
      all.forEach(([x, y, w, h], t) => {
        const cx = (x + w / 2 - BW0 / 2) / (BW0 / 2), cy = (y + h / 2 - BH0 / 2) / (BH0 / 2), dist = Math.hypot(cx, cy);
        ars.forEach((ar, k) => pairs.push([Math.abs(Math.log((w / h) / ar)) + dist * .45 - Math.min(w * h, 40000) / 40000 * .15, t, k]));
      });
      pairs.sort((a, b) => a[0] - b[0]);
      const doneT = new Set(), doneK = new Set();
      for (const [, t, k] of pairs) {
        if (doneT.has(t) || doneK.has(k)) continue;
        pick[t] = k; doneT.add(t); doneK.add(k);
        if (doneK.size === n) break;
      }
      render();
      board.dataset.vazios = all.length - n;
    });
    // arrastar com inércia
    let x = 0, y = 0, vx = 0, vy = 0, drag = false, sx = 0, sy = 0, ox = 0, oy = 0, lx = 0, ly = 0, lt = 0, moved = 0, raf = 0;
    const lim = () => ({ minX: view.clientWidth - board.offsetWidth, minY: view.clientHeight - board.offsetHeight });
    const clampXY = () => { const l = lim(); x = Math.min(0, Math.max(l.minX, x)); y = Math.min(0, Math.max(l.minY, y)); };
    const draw = () => { board.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; };
    const center = () => { const l = lim(); x = l.minX / 2; y = l.minY / 2; draw(); };
    const glide = () => {
      vx *= .93; vy *= .93; x += vx; y += vy; clampXY(); draw();
      if (Math.abs(vx) + Math.abs(vy) > .3) raf = requestAnimationFrame(glide);
    };
    view.addEventListener('pointerdown', (e) => {
      cancelAnimationFrame(raf); drag = true; moved = 0; view.setPointerCapture(e.pointerId); view.classList.add('is-dragging');
      sx = lx = e.clientX; sy = ly = e.clientY; ox = x; oy = y; lt = performance.now(); vx = vy = 0;
    });
    view.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const now = performance.now(), dt = Math.max(1, now - lt);
      vx = (e.clientX - lx) / dt * 16; vy = (e.clientY - ly) / dt * 16; lx = e.clientX; ly = e.clientY; lt = now;
      x = ox + e.clientX - sx; y = oy + e.clientY - sy; moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      clampXY(); draw();
    });
    const end = (e) => {
      if (!drag) return; drag = false; view.classList.remove('is-dragging');
      if (moved < 6) {                                         // toque: abre a foto
        const tile = document.elementFromPoint(e.clientX, e.clientY)?.closest('.mural-tile');
        const i = tile ? +tile.dataset.i : -1;
        if (i >= 0 && tile.querySelector('.ph.is-loaded')) openList(fotos.map((s, k) => ({ src: s, alt: `Foto ${k + 1}` })), i);
      } else if (performance.now() - lt < 80) raf = requestAnimationFrame(glide);
    };
    view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
    addEventListener('resize', () => { clampXY(); draw(); });
    requestAnimationFrame(center);
    new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { center(); ob.disconnect(); } }).observe(view);
  })();
  set('footMono', C.iniciais);
  set('footFollow', C.final.instagram
    ? `<a href="https://instagram.com/${esc(C.final.instagram.replace('@', ''))}" target="_blank" rel="noopener">${C.final.acompanhe}<br>${C.final.instagram} ${ICON.insta}</a>` : '');

  /* fotos: marca carregadas / ausentes */
  $$('.ph img').forEach((img) => {
    const fig = img.closest('.ph');
    const ok = () => fig.classList.add('is-loaded');
    const bad = () => { fig.classList.add('is-empty'); fig.removeAttribute('tabindex'); fig.removeAttribute('role'); };
    if (img.complete) img.naturalWidth ? ok() : bad();
    img.addEventListener('load', ok); img.addEventListener('error', bad);
  });

  /* ----------------------------------------------------------- revelação + números */
  function countUp(el) {
    const end = +el.dataset.count, t0 = performance.now(), dur = reduce ? 0 : 1400;
    const step = (t) => {
      const k = dur ? Math.min(1, (t - t0) / dur) : 1;
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-visible');
    $$('[data-count]', e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  /* ----------------------------------------------------------- contagem regressiva */
  (() => {
    const cd = $('#cd'), u = Object.fromEntries($$('b', cd).map((b) => [b.dataset.u, b]));
    let timer;
    const put = (k, v) => { if (u[k].textContent === v) return; u[k].textContent = v; if (!reduce) { u[k].classList.remove('tick'); void u[k].offsetWidth; u[k].classList.add('tick'); } };
    const tick = () => {
      const diff = dCe.getTime() - Date.now();
      if (diff <= 0) {                 // chegou o dia: zera tudo e fica assim para sempre
        clearInterval(timer);
        ['d', 'h', 'm', 's'].forEach((k) => put(k, '00'));
        return;
      }
      put('d', pad(Math.floor(diff / 864e5))); put('h', pad(Math.floor(diff / 36e5) % 24));
      put('m', pad(Math.floor(diff / 6e4) % 60)); put('s', pad(Math.floor(diff / 1e3) % 60));
    };
    tick(); timer = setInterval(tick, 1000);
  })();

  /* ----------------------------------------------------------- foto ampliada */
  const lb = $('#lb'), lbImg = $('#lbImg');
  let list = [], cur = 0, back = null;          // list = [{ src, alt }]
  const show = (i) => { cur = (i + list.length) % list.length; lbImg.src = list[cur].src; lbImg.alt = list[cur].alt || ''; };
  function openList(items, i) {
    if (!items.length) return;
    list = items; back = document.activeElement;
    lb.classList.toggle('is-single', list.length < 2);
    show(Math.max(0, i)); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; $('#lbX').focus();
  }
  function open(fig) {
    if (!fig.classList.contains('is-loaded')) return;
    const group = fig.closest('#collage, #turmaPhoto, #tlTrack') || document;
    const figs = $$('[data-zoom].is-loaded', group);
    openList(figs.map((f) => ({ src: $('img', f).src, alt: $('img', f).alt })), figs.indexOf(fig));
  }

  /* ----------------------------------------------------------- roleta de fotos */
  (() => {
    const W = C.roleta, svg = $('#wheel');
    if (!W || !svg) return;
    set('whHint', W.dica); set('whTitle', W.titulo); set('whSub', W.subtitulo);
    // cada foto pode ser "caminho.jpg" ou { src, foco: [x, y] } (foco = onde estão as pessoas, de 0 a 1)
    const itens = (W.fotos || []).map((f) => (typeof f === 'string' ? { src: f, foco: [.5, .5] } : { foco: [.5, .5], ...f }));
    const fotos = itens.map((f) => f.src);
    const n = Math.max(8, fotos.length), step = 360 / n, span = step - 2.4;
    const cx = 2, cy = 65, R1 = 44.5, R2 = 88;
    const rad = (d) => d * Math.PI / 180, h = rad(span / 2);
    const P = (r, a) => `${(cx + r * Math.cos(a)).toFixed(3)} ${(cy + r * Math.sin(a)).toFixed(3)}`;
    const sector = `M${P(R1, -h)}A${R1} ${R1} 0 0 1 ${P(R1, h)}L${P(R2, h)}A${R2} ${R2} 0 0 0 ${P(R2, -h)}Z`;
    const bx = cx + R1 * Math.cos(h), by = cy - R2 * Math.sin(h), bw = cx + R2 - bx, bh = 2 * R2 * Math.sin(h);
    const loaded = new Set();
    svg.innerHTML = `<defs><clipPath id="wcp"><path d="${sector}"/></clipPath>
        <filter id="wgray"><feColorMatrix type="saturate" values="0"/></filter>
        <filter id="wblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/><feComponentTransfer><feFuncR type="linear" slope=".8"/><feFuncG type="linear" slope=".8"/><feFuncB type="linear" slope=".8"/></feComponentTransfer></filter></defs>
      <g id="wheelRot">${Array.from({ length: n }, (_, i) => {
        const src = fotos[i] || '';            // sem repetir: espaços sem foto ficam reservados
        return `<g transform="rotate(${(i * step).toFixed(3)} ${cx} ${cy})" data-i="${i}">
          <path class="wheel__ph" d="${sector}"/>
          <text class="wheel__lbl" x="${(cx + (R1 + R2) / 2).toFixed(2)}" y="${cy + 1}">FOTO ${i + 1}</text>
          ${src ? `<image href="${esc(src)}" x="${bx.toFixed(3)}" y="${by.toFixed(3)}" width="${bw.toFixed(3)}" height="${bh.toFixed(3)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#wcp)"${W.pretoEBranco ? ' filter="url(#wgray)"' : ''}/>` : ''}
        </g>`;
      }).join('')}</g>`;
    // fotos que não existem: some a imagem e fica o espaço "FOTO n"
    // enquadramento: a foto cobre a fatia e o "foco" fica no centro da parte visível da fatia
    const vx = .56, vy = .5;                          // centro visual da fatia (mais para fora, onde ela é larga)
    fotos.forEach((src, i) => {
      const t = new Image();
      t.onload = () => {
        loaded.add(i);
        // a foto cobre a fatia inteira; o "foco" (rostos) vai para o centro da parte visível
        const [fx, fy] = itens[i].foco;
        // rostos muito na borda da foto: um zoom leve (até 35%) dá folga para trazê-los ao centro
        const z = Math.min(1.35, Math.max(1, .5 / Math.min(fy, 1 - fy, fx, 1 - fx) * .7));
        const s = Math.max(bw / t.naturalWidth, bh / t.naturalHeight) * z, dw = t.naturalWidth * s, dh = t.naturalHeight * s;
        let x = bx + vx * bw - fx * dw, y = by + vy * bh - fy * dh;
        x = Math.min(bx, Math.max(bx + bw - dw, x)); y = Math.min(by, Math.max(by + bh - dh, y));
        $$(`#wheelRot g[data-i="${i}"] image`).forEach((el) => {
          el.setAttribute('x', x.toFixed(3)); el.setAttribute('y', y.toFixed(3));
          el.setAttribute('width', dw.toFixed(3)); el.setAttribute('height', dh.toFixed(3));
          el.setAttribute('preserveAspectRatio', 'none');
        });
      };
      t.onerror = () => $$(`#wheelRot g[data-i="${i}"] image`).forEach((el) => el.remove());
      t.src = src;
    });

    const rotG = $('#wheelRot');
    let rot = -step / 2, vel = 0, dragging = false, lastT = 0, idleSince = 0, visible = false;
    const draw = () => rotG.setAttribute('transform', `rotate(${rot.toFixed(3)} ${cx} ${cy})`);
    const center = () => { const r = svg.getBoundingClientRect(), k = r.width / 100; return [r.left + cx * k, r.top + cy * k]; };
    const angleOf = (e) => { const [x, y] = center(); return Math.atan2(e.clientY - y, e.clientX - x) * 180 / Math.PI; };
    let a0 = 0, r0 = 0, moved = 0, sx = 0, sy = 0, lastA = 0, lastMoveT = 0, target = null;

    svg.addEventListener('pointerdown', (e) => {
      dragging = true; svg.setPointerCapture(e.pointerId); svg.classList.add('is-dragging');
      a0 = lastA = angleOf(e); r0 = rot; vel = 0; moved = 0; sx = e.clientX; sy = e.clientY; lastMoveT = performance.now();
      target = e.target.closest('g[data-i]');
    });
    svg.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const a = angleOf(e), now = performance.now();
      let d = a - lastA; if (d > 180) d -= 360; if (d < -180) d += 360;
      rot += d; lastA = a;
      vel = d / Math.max(1, now - lastMoveT); lastMoveT = now;
      moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      draw();
    });
    const end = () => {
      if (!dragging) return;
      dragging = false; svg.classList.remove('is-dragging'); idleSince = performance.now();
      if (performance.now() - lastMoveT > 80) vel = 0;
      if (moved < 6 && target) {           // toque simples: abre a foto
        const i = +target.dataset.i, items = [...loaded].sort((a, b) => a - b);
        if (loaded.has(i)) openList(items.map((k) => ({ src: fotos[k], alt: `Foto ${k + 1}` })), items.indexOf(i));
      }
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);

    // laço de animação: inércia + giro automático lento
    const loop = (t) => {
      const dt = Math.min(50, t - (lastT || t)); lastT = t;
      if (!dragging) {
        if (Math.abs(vel) > .0005) { rot += vel * dt; vel *= Math.pow(.94, dt / 16); draw(); }
        else if (W.giroAutomatico && !reduce && t - idleSince > 2500) { rot -= .006 * dt; draw(); }
      }
      if (visible) requestAnimationFrame(loop); else lastT = 0;
    };
    new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(loop); }).observe(svg);
    draw();
  })();
  function close() { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; back && back.focus({ preventScroll: true }); }
  document.addEventListener('click', (e) => { const f = e.target.closest('[data-zoom]'); if (f) open(f); });
  $('#lbX').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => show(cur - 1));
  $('#lbNext').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  let tx = 0;
  lb.addEventListener('touchstart', (e) => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  document.addEventListener('keydown', (e) => {
    if (lb.classList.contains('is-open')) { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-zoom]')) { e.preventDefault(); open(e.target); }
  });

  /* ----------------------------------------------------------- música opcional */
  if (C.musica) {
    const b = $('#music'), a = new Audio();
    a.preload = 'none'; a.src = C.musica;      // só baixa a música ao abrir o envelope (não disputa com as fotos)
    a.loop = true; a.volume = .5; b.hidden = false;
    a.addEventListener('error', () => (b.hidden = true));
    document.addEventListener('convite:selo', () => { if (a.paused) b.click(); }, { once: true });
    b.addEventListener('click', () => {
      if (a.paused) a.play().then(() => { b.classList.add('is-on'); b.setAttribute('aria-pressed', 'true'); }).catch(() => {});
      else { a.pause(); b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); }
    });
  }
})();
