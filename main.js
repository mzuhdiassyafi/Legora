{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX'];

/* ---------- content ---------- */
const icon = d => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const agents = [
  ['Intake Agent', 'Helps intake prospective clients', 'Summarises answers, flags missing fields, prepares follow-up questions', 'Accept or decline a client, or give legal advice', '<path d="M9 4h6v3H9zM7 5H5v15h14V5h-2"/><path d="M9 12h6M9 16h4"/>'],
  ['Document Agent', 'Understands every incoming document', 'OCR, suggested classification, metadata extraction, duplicate detection', 'Alter original files or vouch for authenticity', '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>'],
  ['Medical Records Agent', 'Organises medical records', 'Lists providers, dates and record types with source-based summaries', 'Diagnose, give a prognosis or offer a medical opinion', '<path d="M12 6v12M6 12h12"/><circle cx="12" cy="12" r="9"/>'],
  ['Chronology Agent', 'Builds the factual timeline', 'Proposes events and links each one to its source', 'Erase conflicting facts or settle disputed ones', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
  ['Task Orchestrator', 'Keeps the work moving', 'Creates administrative tasks from templates and monitors status', 'Set legal deadlines without a validated rule and review', '<path d="M4 12l4 4 8-9"/><path d="M14 17h6M17 14v6"/>'],
  ['Research Assistant', 'Supports internal research', 'Searches permitted sources and drafts early memos with citations', 'Invent authority or reach final legal conclusions', '<path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z"/>'],
  ['Drafting Assistant', 'Prepares internal drafts', 'Drafts from approved templates and matter sources, every claim cited', 'Send, sign or file anything without approval', '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'],
  ['Client Support Agent', 'Handles routine client questions', 'Answers non-legal status questions from data cleared for sharing', 'Answer substantive legal questions or promise outcomes', '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>'],
];

const levels = [
  ['L0', 'Read-only assist', 'Search documents, summarise a matter', 'y', 'n', 'n'],
  ['L1', 'Prepare', 'Draft an email, task or chronology', 'n', 'y', 'If legal content'],
  ['L2', 'Execute low-risk', 'Tag documents, create tasks from templates', 'Pre-approved policy', 'Audited, reversible', 'n'],
  ['L3', 'External action', 'Send a message, share a file', 'n', 'Preview recipients', 'If sensitive or advice'],
  ['L4', 'Legal decision', 'Legal advice, filing, settlement, signature', 'n', 'n', 'Attorney-led only'],
];

const sec = [
  ['Encryption', 'TLS 1.2+ in transit and encryption at rest with controlled keys.'],
  ['MFA and SSO', 'MFA required for attorneys, admins and privileged access.'],
  ['Matter-level access', 'RBAC, matter membership and least privilege on every request.'],
  ['Append-only audit', 'Views, downloads, shares, agent runs, approvals and exports logged.'],
  ['No-training default', 'Matter data is not used to train models without approved basis.'],
  ['Prompt-injection safe', 'Text inside documents and emails is untrusted content, never policy.'],
];

const ca = [
  ['Rules of Professional Conduct', 'AI policy, meaningful attorney review, verification and supervision'],
  ['State Bar AI guidance', 'Limited agent tools; no autonomous legal determinations'],
  ['CCPA / CPRA', 'Data inventory, notices, request handling and retention'],
  ['CMIA', 'Mapped roles, data flows and authorisations for medical information'],
  ['HIPAA', 'Business-associate relationships validated, BAAs where needed'],
  ['Court rules', 'Filing stays out of scope; deadlines verified by counsel'],
];

const wallItems = [
  {img:'img/athena.svg'},
  {card:['Document Agent','Classified “ER discharge summary”','confidence 0.97','Cedars_ER.pdf · p.3']},
  {img:'img/ionic.svg'},
  {card:['Chronology','03/14 · Emergency department visit','proposed','Source: intake call notes']},
  {img:'img/cover.svg'},
  {card:['Approval needed','Client update · treatment records','L3 external','Assigned attorney', 'hl']},
  {img:'img/themis.svg'},
  {card:['Task Orchestrator','Request itemised billing','due in 3 days','Template: records follow-up']},
  {img:'img/corinth.svg'},
  {card:['Medical Records','4 providers indexed','suggested','Provider list · v2']},
  {img:'img/columns.svg'},
  {card:['Not found in available records','Wage loss statement','flagged','Asked case manager']},
  {img:'img/colosseum.svg'},
  {card:['Discrepancy','Two different dates for the collision','needs review','Police report vs. intake form']},
  {img:'img/garden.svg'},
  {card:['Drafting Assistant','Internal memo draft','unreviewed','12 claims · 12 sources']},
  {card:['Audit','Approved by assigned attorney','logged','Payload hash 9f3c…a21']},
  {card:['Intake Agent','6 missing fields detected','summary ready','Lead L-2291']},
];

const quotes = [
  ['Every fact in the chronology points back to a page. Our attorneys stopped re-checking summaries line by line.', 'Managing attorney', 'Personal injury practice · New York', [40.71,-74.01]],
  ['The approval queue is the first thing I open. I see what needs me, why, and what the agent used to get there.', 'Case attorney', 'Litigation firm · Los Angeles', [34.05,-118.24]],
  ['Records requests used to live in a spreadsheet. Now missing documents surface on their own, with an owner.', 'Head of legal operations', 'Claims practice · London', [51.51,-0.13]],
  ['What won our partners over was the audit trail. Every agent run shows its sources, its limits and who signed off.', 'Partner', 'Insurance law firm · Shanghai', [31.23,121.47]],
  ['Our paralegals spend their time on the client again, not on chasing paperwork between five different tools.', 'Practice manager', 'Compensation law firm · Sydney', [-33.87,151.21]],
];

/* ---------- hero dome (procedural line drawing) ---------- */
const svgNS = 'http://www.w3.org/2000/svg';
const rnd = (() => { let x = 7; return () => (x = (x * 16807) % 2147483647) / 2147483647; })();
const wob = (v, a = 1.2) => v + (rnd() - .5) * a;
const P = (cx, cy, r, t) => [cx + Math.cos(t) * r, cy + Math.sin(t) * r];
function drawDome() {
  const cx = 800, cy = 500, N = 28, R0 = 250, q = 1.3, rings = 7;
  const radii = Array.from({length: rings + 1}, (_, k) => R0 * Math.pow(q, k));
  let d = '', h = '';
  const quad = (pts) => 'M' + pts.map(p => wob(p[0]).toFixed(1) + ' ' + wob(p[1]).toFixed(1)).join('L') + 'Z';
  for (let k = 0; k < rings; k++) {
    const r1 = radii[k], r2 = radii[k + 1];
    for (let i = 0; i < N; i++) {
      const t1 = i / N * Math.PI * 2, t2 = (i + 1) / N * Math.PI * 2;
      for (let s = 0; s < 3; s++) {
        const f = .1 + s * .11, rr1 = r1 + (r2 - r1) * f, rr2 = r2 - (r2 - r1) * f * .8, dt = (t2 - t1) * f;
        d += quad([P(cx, cy, rr1, t1 + dt), P(cx, cy, rr1, t2 - dt), P(cx, cy, rr2, t2 - dt), P(cx, cy, rr2, t1 + dt)]);
        if (s === 0) {
          // shading hatch on one side of the recess
          for (let j = 1; j < 6; j++) {
            const u = j / 6, ra = rr1 + (rr2 - rr1) * u;
            const a = P(cx, cy, ra, t1 + dt), b = P(cx, cy, ra + (r2 - r1) * .05, t1 + dt + (t2 - t1) * .1);
            h += `M${wob(a[0],.8).toFixed(1)} ${wob(a[1],.8).toFixed(1)}L${wob(b[0],.8).toFixed(1)} ${wob(b[1],.8).toFixed(1)}`;
          }
        }
      }
    }
  }
  let rings2 = '';
  [R0 * .97, R0 * .9, R0 * .86].forEach(r => { rings2 += `<circle cx="${cx}" cy="${cy}" r="${r}"/>`; });
  $('#dome').innerHTML = `<g fill="none" stroke="currentColor" stroke-linecap="round"><path d="${d}" stroke-width="1.1"/><path d="${h}" stroke-width=".9" opacity=".8"/><g stroke-width="1.4">${rings2}</g></g>`;
}
function drawClouds() {
  const clusters = [
    [180, 140, 1.25, 0], [1430, 120, 1.15, 1], [130, 860, 1.2, 2], [1470, 880, 1.3, 3],
    [520, 70, .7, 4], [1080, 950, .8, 5], [40, 480, .9, 6], [1560, 470, .85, 7],
  ];
  let out = '';
  clusters.forEach(([x, y, s, seed], ci) => {
    const n = 7 + (seed % 3);
    const bubbles = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + seed;
      const r = (52 + rnd() * 60) * s;
      bubbles.push([x + Math.cos(a) * 120 * s * (.6 + rnd() * .6), y + Math.sin(a) * 70 * s * (.6 + rnd() * .6), r]);
    }
    bubbles.push([x, y, 92 * s]);
    const st = bubbles.map(b => `<circle cx="${b[0].toFixed(0)}" cy="${b[1].toFixed(0)}" r="${b[2].toFixed(0)}"/>`).join('');
    let hatch = '';
    bubbles.forEach(b => {
      for (let j = 0; j < 4; j++) {
        const rr = b[2] * (.92 - j * .1), a1 = .35 + j * .08, a2 = 2.6 - j * .1;
        const p1 = [b[0] + Math.cos(a1) * rr, b[1] + Math.sin(a1) * rr], p2 = [b[0] + Math.cos(a2) * rr, b[1] + Math.sin(a2) * rr];
        hatch += `M${p1[0].toFixed(0)} ${p1[1].toFixed(0)}A${rr.toFixed(0)} ${rr.toFixed(0)} 0 0 1 ${p2[0].toFixed(0)} ${p2[1].toFixed(0)}`;
      }
    });
    out += `<g class="cl" data-i="${ci}"><g stroke="#9AA5AE" stroke-width="2.6" fill="none">${st}</g><g fill="#FBFAF7">${st}</g><path d="${hatch}" fill="none" stroke="#B4BEC6" stroke-width="1"/></g>`;
  });
  $('#clouds').innerHTML = out;
}
drawDome(); drawClouds();


/* ---------- render ---------- */
$('#track').innerHTML = agents.map((a, i) => `
<article class="ag">
  <div class="ag-top"><span class="ag-n">${ROMAN[i]}</span><span class="ag-ico">${icon(a[4])}</span></div>
  <h3>${a[0]}</h3>
  <p class="ag-role">${a[1]}</p>
  <dl>
    <div><dt class="yes">✓ May</dt><dd>${a[2]}</dd></div>
    <div><dt class="no">✕ May not</dt><dd>${a[3]}</dd></div>
  </dl>
</article>`).join('');

const YES = '<svg class="ic-y" viewBox="0 0 20 20" role="img" aria-label="Yes"><circle cx="10" cy="10" r="10"/><path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NO = '<svg class="ic-n" viewBox="0 0 20 20" role="img" aria-label="No"><path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const cell = (v, l) => `<span role="cell" data-l="${l}">${v === 'y' ? YES : v === 'n' ? NO : `<em>${v}</em>`}</span>`;
$('#tbBody').innerHTML = levels.map((l, i) => `
<div class="tr${i === 4 ? ' stop' : ''}" role="row">
  <span role="rowheader" class="lvl"><b>${l[0]}</b><span><strong>${l[1]}</strong><small>${l[2]}</small></span></span>
  ${cell(l[3], 'Agent acts alone')}${cell(l[4], 'Staff review')}${cell(l[5], 'Attorney approval')}
</div>`).join('');

$('#secList').innerHTML = sec.map(s => `<li><b>${s[0]}</b>${s[1]}</li>`).join('');
$('#caRows').innerHTML = ca.map(c => `<div class="ca-row"><b>${c[0]}</b><span>${c[1]}</span></div>`).join('');

$('#quotes').innerHTML = quotes.map((q, i) => `<figure class="q${i ? '' : ' on'}"><blockquote>${q[0]}</blockquote><figcaption><span class="q-pin"></span><div><b>${q[1]}</b><span>${q[2]}</span></div></figcaption></figure>`).join('');
$('#qDots').innerHTML = quotes.map((q, i) => `<button type="button" aria-label="Show quote ${i + 1}" aria-current="${i ? 'false' : 'true'}"></button>`).join('');

const tileHTML = it => it.img
  ? `<div class="tile${it.blue ? ' blue' : ''}"><img src="${it.img}" alt="" loading="lazy"></div>`
  : `<div class="tile card ${it.card[4] || ''}"><b>${esc(it.card[0])}</b><span>${esc(it.card[1])}</span><span class="chip${/review|flag/.test(it.card[2]) ? ' g' : ''}">${esc(it.card[2])}</span><span class="src">${esc(it.card[3])}</span></div>`;
const COLS = 6;
let wallHTML = '';
for (let c = 0; c < COLS; c++) {
  let col = '';
  for (let r = 0; r < 7; r++) col += tileHTML(wallItems[(c * 3 + r * 5) % wallItems.length]);
  wallHTML += `<div class="col">${col}</div>`;
}
$('#wall').innerHTML = wallHTML;

/* form */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target; let bad = null;
  for (const el of f.querySelectorAll('[required]')) {
    const ok = el.value.trim() && (el.type !== 'email' || /.+@.+\..+/.test(el.value));
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok && !bad) bad = el;
  }
  const msg = $('#formMsg');
  if (bad) { msg.textContent = 'Please complete the highlighted fields.'; bad.focus(); return; }
  msg.textContent = 'Thank you. This page is a preview, so nothing was sent yet.';
  f.reset();
});
$$('#form input').forEach(el => el.addEventListener('input', () => el.removeAttribute('aria-invalid')));

/* agents buttons (native scroller) */
const tw = $('#trackWrap');
const stepBy = dir => tw.scrollBy({left: dir * ($('.ag').offsetWidth + 22), behavior: 'smooth'});
$('#agPrev').addEventListener('click', () => stepBy(-1));
$('#agNext').addEventListener('click', () => stepBy(1));
tw.addEventListener('keydown', e => { if (e.key === 'ArrowRight') stepBy(1); if (e.key === 'ArrowLeft') stepBy(-1); });
tw.tabIndex = 0;

/* nav state */
const nav = $('#nav'); let lastY = 0;
const onScroll = y => {
  nav.classList.toggle('solid', y > 30);
  nav.classList.toggle('hide', y > 400 && y > lastY + 2);
  if (y < lastY - 2) nav.classList.remove('hide');
  lastY = y;
};
window.addEventListener('scroll', () => onScroll(window.scrollY), {passive: true});

/* ---------- globe ---------- */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = {lon: reduce ? -118 : 40, lat: 22, tLon: null, zoom: 1, tZoom: 1, active: 0, t: 0, run: false};
const land = [];
for (let i = 0; i < (window.LAND || []).length; i += 2) land.push([window.LAND[i] * Math.PI / 180, window.LAND[i + 1] * Math.PI / 180]);
const cv = $('#globe'), cx2 = cv.getContext('2d');
let GW = 0, DPR = 1;
const sizeGlobe = () => { DPR = Math.min(2, window.devicePixelRatio || 1); GW = cv.clientWidth; cv.width = GW * DPR; cv.height = GW * DPR; };
const proj = (phi, lam, l0, p0) => {
  const dl = lam - l0, cp = Math.cos(phi);
  return [cp * Math.sin(dl), Math.cos(p0) * Math.sin(phi) - Math.sin(p0) * cp * Math.cos(dl), Math.sin(p0) * Math.sin(phi) + Math.cos(p0) * cp * Math.cos(dl)];
};
function drawGlobe() {
  if (!GW) sizeGlobe();
  const c = cx2, W = GW, R = W * .42 * G.zoom, ox = W / 2, oy = W / 2;
  c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, W, W);
  const l0 = G.lon * Math.PI / 180, p0 = G.lat * Math.PI / 180;
  c.save(); c.beginPath(); c.arc(ox, oy, W * .42, 0, Math.PI * 2); c.clip();
  // sphere
  const gr = c.createRadialGradient(ox - R * .3, oy - R * .35, R * .1, ox, oy, R);
  gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#EFEDE7');
  c.fillStyle = gr; c.beginPath(); c.arc(ox, oy, R, 0, Math.PI * 2); c.fill();
  c.strokeStyle = 'rgba(41,41,41,.18)'; c.lineWidth = 1; c.stroke();
  // graticule (meridians)
  c.strokeStyle = 'rgba(137,155,160,.22)'; c.lineWidth = .7;
  for (let m = -180; m < 180; m += 30) {
    c.beginPath(); let pen = false;
    for (let la = -80; la <= 80; la += 4) {
      const p = proj(la * Math.PI / 180, m * Math.PI / 180, l0, p0);
      if (p[2] > 0) { const x = ox + p[0] * R, y = oy - p[1] * R; pen ? c.lineTo(x, y) : c.moveTo(x, y); pen = true; } else pen = false;
    }
    c.stroke();
  }
  // land dots
  const ds = Math.max(.9, W / 560) * G.zoom;
  for (const [phi, lam] of land) {
    const p = proj(phi, lam, l0, p0);
    if (p[2] <= 0) continue;
    c.fillStyle = `rgba(41,41,41,${(.12 + .62 * p[2]).toFixed(2)})`;
    c.beginPath(); c.arc(ox + p[0] * R, oy - p[1] * R, ds * (.55 + .5 * p[2]), 0, Math.PI * 2); c.fill();
  }
  // pins + arcs
  const pts = quotes.map(q => proj(q[3][0] * Math.PI / 180, q[3][1] * Math.PI / 180, l0, p0));
  const a = pts[G.active];
  pts.forEach((p, i) => {
    if (p[2] <= 0 || i === G.active || a[2] <= 0) return;
    const x1 = ox + a[0] * R, y1 = oy - a[1] * R, x2 = ox + p[0] * R, y2 = oy - p[1] * R;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * .45;
    c.strokeStyle = 'rgba(60,79,234,.75)'; c.lineWidth = 1.4; c.setLineDash([4, 4]); c.lineDashOffset = -G.t * 20;
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke(); c.setLineDash([]);
  });
  pts.forEach((p, i) => {
    if (p[2] <= 0) return;
    const x = ox + p[0] * R, y = oy - p[1] * R, on = i === G.active;
    if (on) {
      const pr = (G.t % 1.6) / 1.6;
      c.strokeStyle = `rgba(60,79,234,${(1 - pr).toFixed(2)})`; c.lineWidth = 1.5;
      c.beginPath(); c.arc(x, y, 6 + pr * 26, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = on ? '#3C4FEA' : '#172C42';
    c.beginPath(); c.arc(x, y, on ? 6 : 4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
  });
  c.restore();
}
const angDiff = (a, b) => ((b - a + 540) % 360) - 180;
let lastT = 0;
function tickGlobe(now) {
  if (!G.run) return;
  const dt = Math.min(.05, (now - (lastT || now)) / 1000); lastT = now; G.t += dt;
  if (G.tLon === null) G.lon -= dt * 6; else G.lon += angDiff(G.lon, G.tLon) * Math.min(1, dt * 3);
  G.zoom += (G.tZoom - G.zoom) * Math.min(1, dt * 3);
  if (G.tLat !== undefined) G.lat += (G.tLat - G.lat) * Math.min(1, dt * 2.5);
  drawGlobe(); requestAnimationFrame(tickGlobe);
}
const setQuote = i => {
  if (i === G.active && $('.q.on')) return;
  G.active = i;
  $$('.q').forEach((q, k) => q.classList.toggle('on', k === i));
  $$('#qDots button').forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
  if (reduce) drawGlobe();
};
new ResizeObserver(() => { sizeGlobe(); drawGlobe(); }).observe(cv);
if (!reduce) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    G.run = e.isIntersecting; if (G.run) { lastT = 0; requestAnimationFrame(tickGlobe); }
  }));
  io.observe(cv);
} else { G.tLon = -118; }

/* ---------- motion ---------- */
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
let scrubbed = false;

if (!reduce && hasGsap) {
  const {gsap, ScrollTrigger} = window;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize: true});

  /* smooth scroll */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({lerp: .075, wheelMultiplier: .9, smoothWheel: true, syncTouch: false});
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = $(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, {offset: id === '#top' ? 0 : -70, duration: 1.8});
    }));
  }

  const ease = 'expo.out';
  const splitWords = (el, cls) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => cls === 'line' ? `<span class="line"><span>${esc(w)}</span></span>` : `<span class="w">${esc(w)}</span>`).join(' ');
  };

  /* hero intro */
  $$('.hero .split .hl').forEach(el => splitWords(el, 'line'));
  const intro = gsap.timeline({defaults: {ease}});
  intro.from('#dome', {scale: 1.25, rotate: -8, autoAlpha: 0, duration: 2.6}, 0)
       .from('#clouds .cl', {scale: .6, autoAlpha: 0, duration: 2.2, stagger: .06, transformOrigin: '50% 50%'}, .1)
       .from('.hero .line > span', {yPercent: 110, duration: 1.4, stagger: .07}, .35)
       .from('.hero .reveal', {y: 24, autoAlpha: 0, duration: 1.2, stagger: .1}, .75);

  /* hero pinned ascent: dome turns and opens, clouds part */
  const heroTl = gsap.timeline({scrollTrigger: {trigger: '.hero', start: 'top top', end: '+=90%', scrub: 1.2, pin: '.hero-stage', anticipatePin: 1}});
  heroTl.to('#dome', {scale: 1.45, rotate: 14, ease: 'none'}, 0)
        .to('#clouds', {scale: 1.4, ease: 'none'}, 0)
        .to('.hero-glow', {scale: 1.6, ease: 'none'}, 0)
        .to('.hero-copy', {y: -90, autoAlpha: 0, ease: 'power1.in'}, .15)
        .to('.scroll-cue', {autoAlpha: 0, duration: .1}, 0);
  $$('#clouds .cl').forEach((g, i) => {
    const bb = {x: [180, 1430, 130, 1470, 520, 1080, 40, 1560][i] - 800, y: [140, 120, 860, 880, 70, 950, 480, 470][i] - 500};
    heroTl.to(g, {x: bb.x * .22, y: bb.y * .22, ease: 'none'}, 0);
  });

  /* statement words */
  const words = $('#words'); splitWords(words, 'w');
  gsap.fromTo('#words .w', {color: '#CFCCC4'}, {color: '#292929', stagger: .05, ease: 'none',
    scrollTrigger: {trigger: words, start: 'top 80%', end: 'bottom 50%', scrub: 1}});

  /* generic reveals */
  $$('.rvl, .split-head, .agents-head, .sym-copy > *, .sec-list li, .ca, .st-copy > .label, .st-copy > .h2').forEach(el => {
    gsap.from(el, {y: 50, autoAlpha: 0, duration: 1.4, ease, scrollTrigger: {trigger: el, start: 'top 88%'}});
  });

  /* network wall */
  const cols = $$('#wall .col');
  const netTl = gsap.timeline({scrollTrigger: {trigger: '.network', start: 'top top', end: '+=170%', scrub: 1.2, pin: '.net-stage', anticipatePin: 1}});
  netTl.fromTo('#wall', {scale: 1.55, rotate: -4}, {scale: .92, rotate: 0, ease: 'none'}, 0);
  cols.forEach((c, i) => netTl.fromTo(c, {yPercent: i % 2 ? -14 : 6}, {yPercent: i % 2 ? 4 : -16, ease: 'none'}, 0));
  netTl.fromTo('.net-veil', {opacity: .5}, {opacity: 1, ease: 'none'}, 0)
       .from('.net-copy .label, .net-copy .h1', {y: 60, autoAlpha: 0, stagger: .05, duration: .35, ease: 'power2.out'}, .12)
       .from('.net-stats > div', {y: 40, autoAlpha: 0, stagger: .06, duration: .3, ease: 'power2.out'}, .32);

  /* agents horizontal */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const sec = $('.agents'); sec.classList.add('pinned');
    const track = $('#track');
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
    const tw2 = gsap.to(track, {x: () => -dist(), ease: 'none',
      scrollTrigger: {trigger: sec, start: 'top top', end: () => '+=' + dist() * 1.1, scrub: 1.2, pin: true, invalidateOnRefresh: true, anticipatePin: 1}});
    return () => { sec.classList.remove('pinned'); tw2.scrollTrigger && tw2.scrollTrigger.kill(); tw2.kill(); gsap.set(track, {clearProps: 'transform'}); };
  });
  gsap.from('.ag', {y: 70, autoAlpha: 0, stagger: .08, duration: 1.3, ease, scrollTrigger: {trigger: '.agents', start: 'top 70%'}});

  /* symbols */
  $$('.sym-img').forEach(f => {
    gsap.fromTo(f, {clipPath: 'inset(35% 12% 0% 12% round 999px 999px 0 0)'}, {clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', ease: 'none',
      scrollTrigger: {trigger: f, start: 'top 95%', end: 'center 55%', scrub: 1.2}});
    gsap.fromTo(f.querySelector('img'), {yPercent: -2, scale: 1.18}, {yPercent: -12, scale: 1, ease: 'none',
      scrollTrigger: {trigger: f, start: 'top bottom', end: 'bottom top', scrub: 1}});
  });

  /* autonomy steps */
  gsap.from('.tb-head > *', {y: 40, autoAlpha: 0, stagger: .1, duration: 1.3, ease, scrollTrigger: {trigger: '.tb-head', start: 'top 85%'}});
  gsap.from('.tb .th', {autoAlpha: 0, y: 20, duration: 1, ease, scrollTrigger: {trigger: '.tb', start: 'top 82%'}});
  gsap.from('#tbBody .tr', {y: 36, autoAlpha: 0, stagger: .11, duration: 1.2, ease, scrollTrigger: {trigger: '.tb', start: 'top 80%'}});
  gsap.from('#tbBody .ic-y', {scale: 0, stagger: .05, duration: .8, ease: 'back.out(2.5)', transformOrigin: '50% 50%', scrollTrigger: {trigger: '.tb', start: 'top 70%'}});

  /* product */
  gsap.fromTo('#app', {rotateX: 22, scale: .88, y: 60}, {rotateX: 0, scale: 1, y: 0, ease: 'none',
    scrollTrigger: {trigger: '.app-stage', start: 'top 95%', end: 'top 25%', scrub: 1.2}});
  gsap.from('.app-rail .run, .app-rail .miss', {x: 30, autoAlpha: 0, stagger: .1, duration: 1, ease, scrollTrigger: {trigger: '#app', start: 'top 45%'}});

  /* stories: pinned, globe flies to California then steps through quotes */
  scrubbed = true;
  ScrollTrigger.create({trigger: '.stories', start: 'top top', end: '+=320%', pin: '.st-stage', scrub: true, anticipatePin: 1,
    onUpdate: st => {
      const p = st.progress;
      const i = Math.min(quotes.length - 1, Math.floor(p * quotes.length * .999));
      const lonC = quotes[i][3][1] + 8;
      G.tLon = lonC; G.tLat = Math.max(-20, Math.min(40, quotes[i][3][0] * .6));
      G.tZoom = 1 + Math.min(1, p / .12) * .3;
      setQuote(i);
    },
    onLeaveBack: () => { G.tLon = null; G.tZoom = 1; G.tLat = 22; }});
  gsap.from('.globe-wrap', {scale: .85, autoAlpha: 0, duration: 1.6, ease, scrollTrigger: {trigger: '.stories', start: 'top 70%'}});
  $$('#qDots button').forEach((b, i) => b.addEventListener('click', () => {
    const st = ScrollTrigger.getAll().find(t => t.pin === $('.st-stage'));
    if (st && lenis) lenis.scrollTo(st.start + (st.end - st.start) * ((i + .5) / quotes.length), {duration: 1.4});
    else setQuote(i);
  }));

  /* cta */
  gsap.fromTo('.cta-bg img', {yPercent: -6, scale: 1.08}, {yPercent: 6, scale: 1, ease: 'none', scrollTrigger: {trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: 1}});
  gsap.from('.cta-copy > *, .form', {y: 60, autoAlpha: 0, stagger: .12, duration: 1.4, ease, scrollTrigger: {trigger: '.cta', start: 'top 65%'}});

  /* counters */
  const count = (el, to) => { const o = {v: 0}; gsap.to(o, {v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); }}); };
  $$('.net-stats b[data-count]').forEach(el => { const to = +el.dataset.count;
    ScrollTrigger.create({trigger: '.net-stats', start: 'top 85%', once: true, onEnter: () => count(el, to)}); });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}

if (!scrubbed) {
  $$('#qDots button').forEach((b, i) => b.addEventListener('click', () => { setQuote(i); G.tLon = quotes[i][3][1] + 8; G.tZoom = 1.5; if (reduce) { G.lon = G.tLon; G.zoom = 1.5; drawGlobe(); } }));
  if (reduce) { G.zoom = 1.5; G.tZoom = 1.5; G.lon = quotes[0][3][1] + 8; }
  else { const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { G.tLon = quotes[0][3][1] + 8; G.tZoom = 1.5; } })); io2.observe($('.stories')); }
}
}
