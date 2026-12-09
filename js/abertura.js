/* ==========================================================================
   ABERTURA — envelope com ramos prateados em relevo → carta → convite
   Os textos ficam em js/config.js (bloco "abertura").
   ========================================================================== */
(() => {
  'use strict';
  const C = window.CONVITE, A = (C && C.abertura) || {};
  const gate = document.getElementById('gate');
  if (!gate) return;
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const f2 = (n) => n.toFixed(2);
  const rng = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  /* ---------------------------------------------- ramo de folhas (caule curvo + folhas pontudas + botões) */
  function sprig(x0, y0, x1, y1, size, curve, r) {
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len;                       // perpendicular
    const cx = (x0 + x1) / 2 + nx * len * curve, cy = (y0 + y1) / 2 + ny * len * curve;
    const pt = (t) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1];
    const tan = (t) => Math.atan2(2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy), 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx));
    let leaves = '', ribs = '', buds = '';
    const n = Math.max(6, Math.round(len / (size * .55)));
    for (let i = 1; i < n; i++) {
      const t = i / n, [px, py] = pt(t), a = tan(t), side = i % 2 ? 1 : -1;
      if (r() < .18 && t > .2) {                                // botãozinho com haste
        const ba = a + side * .9, bl = size * .55, bx = px + Math.cos(ba) * bl, by = py + Math.sin(ba) * bl;
        buds += `<path d="M${f2(px)} ${f2(py)}L${f2(bx)} ${f2(by)}" fill="none" stroke="url(#ag)" stroke-width="${f2(size * .05)}"/><ellipse cx="${f2(bx)}" cy="${f2(by)}" rx="${f2(size * .13)}" ry="${f2(size * .2)}" transform="rotate(${f2(ba * 57.3 + 90)} ${f2(bx)} ${f2(by)})"/>`;
        continue;
      }
      const L = size * (1.05 - t * .45), w = L * .2, la = (a + side * .62) * 57.3;
      leaves += `<path transform="translate(${f2(px)} ${f2(py)}) rotate(${f2(la)})" d="M0 0C${f2(L * .3)} ${f2(-w * 1.25)} ${f2(L * .72)} ${f2(-w)} ${f2(L)} 0C${f2(L * .72)} ${f2(w)} ${f2(L * .3)} ${f2(w * 1.25)} 0 0Z"/>`;
      ribs += `<path transform="translate(${f2(px)} ${f2(py)}) rotate(${f2(la)})" d="M${f2(L * .05)} 0L${f2(L * .88)} 0"/>`;
    }
    const a = tan(1), L = size * .7;                           // folha da ponta
    leaves += `<path transform="translate(${f2(x1)} ${f2(y1)}) rotate(${f2(a * 57.3)})" d="M0 0C${f2(L * .3)} ${f2(-L * .25)} ${f2(L * .72)} ${f2(-L * .2)} ${f2(L)} 0C${f2(L * .72)} ${f2(L * .2)} ${f2(L * .3)} ${f2(L * .25)} 0 0Z"/>`;
    const stem = `<path d="M${f2(x0)} ${f2(y0)}Q${f2(cx)} ${f2(cy)} ${f2(x1)} ${f2(y1)}" fill="none" stroke-width="${f2(size * .07)}" stroke-linecap="round"/>`;
    return { stem, leaves, ribs, buds };
  }
  /* relevo prateado: sombra escura + metal + nervuras */
  function emboss(parts, sw) {
    const all = (p) => p.stem + p.leaves + p.buds;
    const shadow = parts.map(all).join('').replace(/stroke="url\(#ag\)"/g, '');
    return `<g transform="translate(${sw} ${sw * 1.3})" fill="rgba(0,8,26,.55)" stroke="rgba(0,8,26,.55)">${shadow}</g>
      <g fill="url(#ag)" stroke="url(#ag)">${parts.map(all).join('')}</g>
      <g fill="none" stroke="rgba(40,62,95,.55)" stroke-width="${sw * .45}">${parts.map((p) => p.ribs).join('')}</g>`;
  }
  const silverDefs = `<linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6ecf4"/><stop offset=".35" stop-color="#9fb1c9"/><stop offset=".55" stop-color="#d3dce8"/><stop offset=".8" stop-color="#6f86a6"/><stop offset="1" stop-color="#b9c7d8"/></linearGradient>`;

  function topArt() {
    const w = innerWidth, h = innerHeight, s = Math.min(w, h * .62) / 100, r = rng(9);
    const parts = [
      sprig(-2 * s, h * .13, w * .27, h * .36, 8.5 * s, -.12, r),     // esquerda, acompanha a borda da aba
      sprig(w * .02, h * .05, w * .15, h * .24, 5.5 * s, .18, r),
      sprig(w * .97, h * .03, w * .75, h * .36, 8.5 * s, .14, r),     // direita
      sprig(w * 1.01, h * .15, w * .88, h * .27, 5.5 * s, -.2, r)
    ];
    return `<svg class="branches" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs>${silverDefs}</defs>${emboss(parts, s * .45)}</svg>`;
  }

  /* ---------------------------------------------- selo de cera dourado com capelo (+ "CLIQUE PARA ABRIR" em arco) */
  function seal(id, texto = '') {
    let edge = '';
    for (let i = 0; i <= 160; i++) {
      const a = i / 160 * Math.PI * 2, rr = 88 + 4.2 * Math.sin(a * 9 + .4) + 1.4 * Math.sin(a * 19 + 1.3) + .8 * Math.sin(a * 31);
      edge += `${i ? 'L' : 'M'}${f2(100 + rr * Math.cos(a))} ${f2(100 + rr * Math.sin(a))}`;
    }
    // capelo: tábua, copa, botão, cordão e borla
    const board = 'M100 60L150 80 100 100 50 80Z';
    const crown = 'M70 89v21c0 8 13.5 13 30 13s30-5 30-13V89l-30 11z';
    const cord = 'M100 80C112 82 128 85 136 89L136 110';
    const tassel = 'M131.5 108h9l2.5 18c-4 2-10 2-14 0z';
    const shapes = `<path d="${crown}"/><path d="${board}"/><path d="${tassel}"/><circle cx="100" cy="80" r="3.6"/>`;
    const arc = texto ? `<path id="${id}arc" d="M${f2(100 + 110 * Math.cos(3.55))} ${f2(100 + 110 * Math.sin(3.55))}A110 110 0 0 1 ${f2(100 + 110 * Math.cos(5.87))} ${f2(100 + 110 * Math.sin(5.87))}" fill="none"/>
      <text font-family="'Playfair Display', Georgia, serif" font-size="19" letter-spacing="1.6" fill="#f4f6fa" style="text-transform:uppercase" filter="url(#${id}ts)"><textPath href="#${id}arc" startOffset="50%" text-anchor="middle">${texto}</textPath></text>` : '';
    return `<svg viewBox="${texto ? '-30 -30 260 260' : '0 0 200 200'}" aria-hidden="true"><defs>
        <radialGradient id="${id}w" cx="38%" cy="30%" r="82%"><stop offset="0" stop-color="#fbe6a2"/><stop offset=".3" stop-color="#ecc25c"/><stop offset=".65" stop-color="#c8902b"/><stop offset="1" stop-color="#8f5c16"/></radialGradient>
        <radialGradient id="${id}i" cx="40%" cy="32%" r="78%"><stop offset="0" stop-color="#f6d77e"/><stop offset=".55" stop-color="#d8a640"/><stop offset="1" stop-color="#b07a22"/></radialGradient>
        <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffeaa8"/><stop offset=".5" stop-color="#e0ad45"/><stop offset="1" stop-color="#a97420"/></linearGradient>
        <filter id="${id}ts" x="-10%" y="-30%" width="120%" height="160%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".75"/></filter>
      </defs>
      ${arc}
      <path d="${edge}Z" fill="url(#${id}w)" stroke="#7a4d10" stroke-opacity=".45"/>
      <circle cx="100" cy="100" r="72" fill="none" stroke="#fff0c4" stroke-opacity=".55" stroke-width="1.4"/>
      <circle cx="100" cy="100" r="69" fill="url(#${id}i)" stroke="#8a5a14" stroke-width="2.6"/>
      <circle cx="100" cy="100" r="65.5" fill="none" stroke="#ffe7a6" stroke-opacity=".75" stroke-width="1.2"/>
      <g transform="translate(1.6 2.2)" fill="#6c430d" stroke="#6c430d" opacity=".55">${shapes}<path d="${cord}" fill="none" stroke-width="2.4"/></g>
      <g transform="translate(-.9 -1)" fill="#fff1c6" stroke="#fff1c6" opacity=".55">${shapes}<path d="${cord}" fill="none" stroke-width="2.4"/></g>
      <g fill="url(#${id}g)" stroke="#8a5a14" stroke-width=".9" stroke-linejoin="round">${shapes}</g>
      <path d="${cord}" fill="none" stroke="#9a6618" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M70 89l30 11 30-11" fill="none" stroke="#8a5a14" stroke-width="1" opacity=".6"/>
    </svg>`;
  }

  /* ---------------------------------------------- borda de renda da carta (border-image) */
  const lace = (() => {
    let s = "<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><g fill='#f2f5f9'>";
    for (let k = 0; k < 6; k++) { const p = 6 + k * 12; s += `<circle cx='${p}' cy='6' r='6.2'/><circle cx='${p}' cy='66' r='6.2'/><circle cx='6' cy='${p}' r='6.2'/><circle cx='66' cy='${p}' r='6.2'/>`; }
    s += "<rect x='5' y='5' width='62' height='62'/></g><g fill='#0b2d5a'>";
    for (let k = 0; k < 6; k++) {
      const p = 6 + k * 12, q = 12 + k * 12;
      s += `<circle cx='${p}' cy='6.5' r='2.3'/><circle cx='${p}' cy='65.5' r='2.3'/><circle cx='6.5' cy='${p}' r='2.3'/><circle cx='65.5' cy='${p}' r='2.3'/>`;
      if (q < 66) s += `<circle cx='${q}' cy='13' r='1.4'/><circle cx='${q}' cy='59' r='1.4'/><circle cx='13' cy='${q}' r='1.4'/><circle cx='59' cy='${q}' r='1.4'/>`;
      s += `<circle cx='${p}' cy='18' r='.8'/><circle cx='${p}' cy='54' r='.8'/><circle cx='18' cy='${p}' r='.8'/><circle cx='54' cy='${p}' r='.8'/>`;
    }
    s += "</g><rect x='21.5' y='21.5' width='29' height='29' fill='none' stroke='#0b2d5a' stroke-opacity='.25' stroke-width='.6'/></svg>";
    return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  })();

  /* ---------------------------------------------- monta as duas etapas */
  const drawTop = () => {
    const t = $('#envTop'); if (!t) return;
    const old = t.querySelector('svg.branches'); if (old) old.remove();
    t.insertAdjacentHTML('beforeend', topArt());
  };
  drawTop();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => $('#envTop') && drawTop(), 200); });
  // selo recortado da foto (assets/selo.png). Se a imagem faltar, desenha um selo parecido.
  $('#mailSeal').innerHTML = `<img src="assets/selo.png" alt="" draggable="false">`;
  $('#mailSeal img').addEventListener('error', () => ($('#mailSeal').innerHTML = seal('s1', A.dica || 'Clique para abrir')), { once: true });
  /* fundo: azul-marinho com luz dourada, moldura dupla dourada com cantos geométricos e ondas de linhas finas */
  function luxBg(W, H) {
    const g = '#c9a25a', m = Math.min(W, H), i1 = Math.max(12, m * .035), i2 = i1 + 5, c = Math.max(14, m * .045);
    const corner = (x, y, sx, sy) => {
      const p = (dx, dy) => `${(x + sx * dx).toFixed(1)} ${(y + sy * dy).toFixed(1)}`;
      return `<path d="M${p(0, c * 1.6)}V${(y + 0).toFixed(1)}H${(x + sx * c * 1.6).toFixed(1)}M${p(c * .5, c * 1.6)}V${(y + sy * c * .5).toFixed(1)}H${(x + sx * c * 1.6).toFixed(1)}M${p(c, c * .5)}V${(y + sy * c).toFixed(1)}H${(x + sx * c * .5).toFixed(1)}"/>`;
    };
    let waves = '';
    for (let k = 0; k < 16; k++) {
      const o = k * m * .012;
      waves += `<path d="M${(-10).toFixed(1)} ${(H * .5 + o).toFixed(1)}C${(W * .18).toFixed(1)} ${(H * .6 + o).toFixed(1)} ${(W * .3 + o * .3).toFixed(1)} ${(H * .72).toFixed(1)} ${(W * .3 + o).toFixed(1)} ${(H + 10).toFixed(1)}"/>`;
      waves += `<path d="M${(W + 10).toFixed(1)} ${(H * .24 + o).toFixed(1)}C${(W * .9).toFixed(1)} ${(H * .34 + o).toFixed(1)} ${(W * .74).toFixed(1)} ${(H * .4 + o).toFixed(1)} ${(W * .74 + o * .4).toFixed(1)} ${(H * .5 + o).toFixed(1)}S${(W * .9).toFixed(1)} ${(H * .6 + o).toFixed(1)} ${(W + 10).toFixed(1)} ${(H * .58 + o).toFixed(1)}"/>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14254a"/><stop offset=".45" stop-color="#0d1b3c"/><stop offset="1" stop-color="#081430"/></linearGradient>
        <radialGradient id="lt" cx="50%" cy="0%" r="60%" fx="50%" fy="0%"><stop offset="0" stop-color="#f0cf88" stop-opacity=".75"/><stop offset=".35" stop-color="#b48a45" stop-opacity=".25"/><stop offset="1" stop-color="#b48a45" stop-opacity="0"/></radialGradient>
        <radialGradient id="lb" cx="50%" cy="100%" r="45%" fx="50%" fy="100%"><stop offset="0" stop-color="#e8c47a" stop-opacity=".4"/><stop offset=".4" stop-color="#b48a45" stop-opacity=".1"/><stop offset="1" stop-color="#b48a45" stop-opacity="0"/></radialGradient>
        <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe7a8" stop-opacity="0"/><stop offset=".5" stop-color="#fff1c8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>
        <filter id="gw" x="-20%" y="-400%" width="140%" height="900%"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="nz"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .05 0"/></filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <ellipse cx="${W / 2}" cy="0" rx="${W * .55}" ry="${H * .42}" fill="url(#lt)"/>
      <ellipse cx="${W / 2}" cy="${H}" rx="${W * .45}" ry="${H * .2}" fill="url(#lb)"/>
      <rect width="100%" height="100%" filter="url(#nz)"/>
      <g fill="none" stroke="${g}" stroke-width=".6" opacity=".14">${waves}</g>
      <g fill="none" stroke="${g}" stroke-width="1" opacity=".85">
        <rect x="${i1}" y="${i1}" width="${W - 2 * i1}" height="${H - 2 * i1}"/>
        <rect x="${i2}" y="${i2}" width="${W - 2 * i2}" height="${H - 2 * i2}" stroke-width=".6" opacity=".7"/>
        ${corner(i1 - 6, i1 - 6, 1, 1)}${corner(W - i1 + 6, i1 - 6, -1, 1)}${corner(i1 - 6, H - i1 + 6, 1, -1)}${corner(W - i1 + 6, H - i1 + 6, -1, -1)}
      </g>
      <g>
        <rect x="${W * .3}" y="${i1 - 1.5}" width="${W * .4}" height="3" fill="url(#ln)" filter="url(#gw)"/><rect x="${W * .33}" y="${i1 - .6}" width="${W * .34}" height="1.2" fill="url(#ln)"/>
        <rect x="${W * .3}" y="${H - i1 - 1.5}" width="${W * .4}" height="3" fill="url(#ln)" filter="url(#gw)"/><rect x="${W * .33}" y="${H - i1 - .6}" width="${W * .34}" height="1.2" fill="url(#ln)"/>
      </g>
    </svg>`;
    return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  }
  {
    const W = innerWidth, H = innerHeight, ltr = $('#ltr');
    const apply = (url) => {
      $('#envSky').style.backgroundImage = `url("${url}")`;
      ltr.classList.add('has-sky');
      ltr.style.backgroundImage = `url("${url}")`;
    };
    // fundo de linho claro (trama cruzada + granulado). Para usar uma foto, troque por: apply('assets/sua-imagem.jpg')
    const noise = (o) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${o.f}' numOctaves='3' seed='${o.s}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${o.a} 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`;
    const linho = [
      noise({ f: '.85 .25', s: 3, a: '.10' }),             // fios horizontais irregulares
      noise({ f: '.25 .85', s: 8, a: '.08' }),             // fios verticais irregulares
      'repeating-linear-gradient(0deg, rgba(60,60,60,.06) 0 1px, transparent 1px 3px)',
      'repeating-linear-gradient(90deg, rgba(60,60,60,.05) 0 1px, transparent 1px 3px)',
      'linear-gradient(180deg, #f2f2f0, #ebebe8)'
    ].join(',');
    // fundo atual: papel texturizado (assets/fundo-inicial.jpg). Para voltar ao linho, use a variável "linho" acima.
    [$('#envSky'), ltr].forEach((el) => { el.style.backgroundImage = 'url("assets/fundo-inicial.jpg")'; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; el.style.backgroundRepeat = 'no-repeat'; });
    void linho;
    ltr.classList.add('has-sky');
  }
  $('#ltrSeal').innerHTML = `<img src="assets/selo-carta.png" alt="" draggable="false">`;
  $('#ltrSeal img').addEventListener('error', () => ($('#ltrSeal').innerHTML = seal('s2')), { once: true });
  $('#ltrGo').textContent = A.botao || 'Clique para continuar';

  const ce = C.cerimonia || {}, nome = `${C.nome || ''} ${C.sobrenome || ''}`.trim();
  const d = ce.inicio ? new Date(ce.inicio) : null;
  const partes = (dt) => Object.fromEntries(new Intl.DateTimeFormat('pt-BR', { timeZone: C.fusoHorario || 'America/Sao_Paulo', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(dt).map((p) => [p.type, p.value]));
  const P = d ? partes(d) : null;
  const card = $('#ltrCard');
  card.innerHTML = `
    <p class="lc-script">${A.convite || 'Você está convidado'}</p>
    <p class="lc-small">${A.linha || ''}</p>
    <p class="lc-big">${A.evento || 'Formatura'}</p>
    <p class="lc-of">${A.de || 'de'}</p>
    <p class="lc-name">${nome}</p>
    <svg class="lc-flourish" viewBox="0 0 200 12" aria-hidden="true"><path d="M2 6H198" stroke="currentColor" stroke-width=".7"/></svg>
    ${A.eventos && A.eventos.length ? `<ol class="lc-prog">${A.eventos.map((ev) => {
      const q = ev.inicio ? partes(new Date(ev.inicio)) : null;
      return `<li>
        <div class="lc-prog__date">${q ? `<b>${q.day}</b><span>${q.month.slice(0, 3)}</span>` : '<b>—</b>'}</div>
        <div class="lc-prog__txt">
          <strong>${ev.nome || ''}</strong>
          <span>${q ? `${q.weekday.split('-')[0]} · ${ev.hora === false ? 'horário a definir' : `${+q.hour}h${q.minute === '00' ? '' : q.minute}`}` : 'Data a definir'}</span>
          <small>${ev.local || 'Local a definir'}</small>
        </div>
      </li>`;
    }).join('')}</ol>` : P ? `<div class="lc-when" aria-label="${P.weekday}, ${P.day} de ${P.month} de ${P.year}">
      <span class="lc-when__side">${P.weekday.split('-')[0]}</span>
      <span class="lc-when__day">${P.day}</span>
      <span class="lc-when__side">${P.month}</span>
    </div>
    <p class="lc-year">${P.year} <i>·</i> às ${+P.hour}h${P.minute === '00' ? '' : P.minute}</p>
    <p class="lc-place"><strong>${ce.local || ''}</strong><small>${ce.endereco || ''}</small></p>` : ''}
    <p class="lc-phrase">${A.frase || ''}</p>`;

  /* ---------------------------------------------- interação */
  const env = $('#env');
  let step = 0;
  $('#envSeal').addEventListener('click', () => {
    if (step) return; step = 1;
    env.classList.add('is-open');
    document.dispatchEvent(new CustomEvent('convite:selo'));   // música (se houver) começa aqui
    setTimeout(() => gate.classList.add('is-stage2'), reduce ? 0 : 650);
    setTimeout(() => { env.classList.add('is-gone'); $('#ltrGo').focus({ preventScroll: true }); }, reduce ? 0 : 1600);
  });
  function finish() {
    if (step !== 1) return; step = 2;
    window.scrollTo(0, 0);
    document.body.classList.remove('is-gated');      // o convite já fica pronto por baixo
    gate.classList.add('is-leaving');                 // e a carta se desfaz por cima dele
    setTimeout(() => gate.remove(), reduce ? 50 : 1000);
  }
  $('#ltrGo').addEventListener('click', finish);
  $('#ltrSeal').addEventListener('click', finish);
})();
