{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX'];

/* ---------- content ---------- */
const problems = [
  ['Information is scattered', 'Case facts sit across email, folders, intake forms, spreadsheets and legacy apps.'],
  ['Repetitive data entry', 'Teams re-key the same details, classify documents by hand and hunt for facts.'],
  ['Records are hard to track', 'Medical records, bills, photos and accident reports go missing between requests.'],
  ['Chronologies are manual', 'Summaries are rebuilt by hand, and they drift out of step with the file.'],
  ['Deadlines slip at volume', 'Tasks and cross-team dependencies fall through as caseloads grow.'],
  ['Generic AI is a risk', 'Confidential client data pasted into ungoverned tools, with no verification or vendor control.'],
];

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
  ['L0', 'Read-only assist', 'Search documents, summarise a matter', 'Source and access checks'],
  ['L1', 'Prepare', 'Draft an email, task or chronology', 'AI-generated label, human review'],
  ['L2', 'Execute low-risk', 'Tag documents, create tasks from templates', 'Pre-approved policy, reversible, audited'],
  ['L3', 'External action', 'Send a message, share a file', 'Explicit approval with recipient and attachment preview'],
  ['L4', 'Legal decision', 'Legal advice, filing, settlement, signature', 'Never autonomous. Attorney-led only.'],
];

const life = [
  ['Trigger', 'A user action, approved schedule or configured event.'],
  ['Authorise', 'Role, matter access, data scope and agent policy checked.'],
  ['Assemble', 'Only relevant records retrieved, provenance kept.'],
  ['Plan', 'A bounded plan with permitted tools and step limits.'],
  ['Execute', 'Approved tools only. No open browsing.'],
  ['Validate', 'Schema, source, policy, confidence and privilege checks.'],
  ['Output', 'Result, sources, uncertainties and next step.'],
  ['Approve', 'High-impact actions routed to the right reviewer.'],
  ['Audit', 'Run trace, versions, tool events and decision stored.'],
];

const roles = [
  ['Attorneys', 'Case summaries traceable to source, a single list of decisions awaiting approval, and less time spent searching.', 'img/athena-g.jpg'],
  ['Case managers and paralegals', 'Task queues, approved follow-ups, document extraction and a checklist for every case stage.', 'img/hermes-g.jpg'],
  ['Clients', 'Clear onboarding, structured document requests and consistent status updates through a secure portal.', 'img/nike-g.jpg'],
  ['Firm leadership', 'Visibility into team capacity, bottlenecks, aging cases and operational quality.', 'img/temple-g.jpg'],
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

const targets = [
  ['−', 30, '%', 'Time to case-ready', 'From complete intake to a file ready for attorney review.'],
  ['−', 25, '%', 'Admin time per case', 'Administrative hours recorded per matter.'],
  ['≥', 90, '%', 'Document completeness', 'Checklist items received or marked not applicable.'],
  ['', 0, '', 'Critical AI incidents', 'External or legal actions without approval, or data leaks.'],
];

/* weeks: start, length (upper estimate) on a 34-week axis */
const gantt = [
  ['Discovery and validation', 0, 3, '2–3 wks', ''],
  ['UX and technical foundation', 3, 4, '3–4 wks', ''],
  ['MVP build', 7, 12, '8–12 wks', 'mvp'],
  ['Pilot and hardening', 19, 5, '3–5 wks', ''],
  ['Phase 2', 24, 10, '6–10 wks', 'p2'],
];

const phases = [
  ['MVP', 'Must have', ['Identity, MFA, RBAC and audit logging', 'Lead intake and convert-to-matter with approval', 'Case workspace, stages, tasks and checklists', 'Secure documents, versioning and basic OCR', 'Chronology builder with source references', 'Approval Center and agent run history', 'Client portal for secure upload and status']],
  ['Phase 2', 'Operational automation', ['Email and calendar with scoped permissions', 'Medical records tracking and provider directory', 'Configurable workflow templates', 'Approved low-risk client reminders', 'Workload, aging and quality reports', 'AI evaluation console and version management']],
  ['Phase 3', 'Advanced capabilities', ['Licensed legal research with citation checks', 'Advanced document review and inconsistency detection', 'Controlled third-party document exchange', 'Multi-office architecture where needed', 'Configurable agent playbooks']],
];

const wallItems = [
  {img:'img/athena-g.jpg'},
  {card:['Document Agent','Classified “ER discharge summary”','confidence 0.97','Cedars_ER.pdf · p.3']},
  {img:'img/ionic-g.jpg'},
  {card:['Chronology','03/14 · Emergency department visit','proposed','Source: intake call notes']},
  {img:'img/cover.jpg', blue:1},
  {card:['Approval needed','Client update · treatment records','L3 external','Assigned attorney', 'hl']},
  {img:'img/themis-g.jpg'},
  {card:['Task Orchestrator','Request itemised billing','due in 3 days','Template: records follow-up']},
  {img:'img/corinth-g.jpg'},
  {card:['Medical Records','4 providers indexed','suggested','Provider list · v2']},
  {img:'img/columns-g.jpg'},
  {card:['Not found in available records','Wage loss statement','flagged','Asked case manager']},
  {img:'img/hermes-g.jpg'},
  {card:['Discrepancy','Two different dates for the collision','needs review','Police report vs. intake form']},
  {img:'img/nike-g.jpg'},
  {card:['Drafting Assistant','Internal memo draft','unreviewed','12 claims · 12 sources']},
  {img:'img/temple-g.jpg'},
  {card:['Audit','Approved by assigned attorney','logged','Payload hash 9f3c…a21']},
  {img:'img/cine-g.jpg'},
  {card:['Intake Agent','6 missing fields detected','summary ready','Lead L-2291']},
];

/* ---------- render ---------- */
$('#plist').innerHTML = problems.map((p, i) => `<li class="rvl"><span class="rn">${ROMAN[i]}</span><div><h3>${p[0]}</h3><p>${p[1]}</p></div></li>`).join('');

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

$('#steps').innerHTML = levels.map((l, i) => `
<div class="step${i === 4 ? ' stop' : ''}">
  <span class="lv">${l[0]}</span>
  <div class="bar" style="width:${60 + i * 10}%">
    <h4>${l[1]}</h4>
    <div><small>Example</small>${l[2]}</div>
    <div><small>Required control</small>${l[3]}</div>
  </div>
</div>`).join('');

$('#lifeList').innerHTML = life.map((s, i) => `<li><span class="rn">${ROMAN[i]}</span><b>${s[0]}</b><p>${s[1]}</p></li>`).join('');

$('#roles').innerHTML = roles.map(r => `<div class="role rvl"><figure><img src="${r[2]}" alt="" loading="lazy"></figure><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('');

$('#secList').innerHTML = sec.map(s => `<li><b>${s[0]}</b>${s[1]}</li>`).join('');
$('#caRows').innerHTML = ca.map(c => `<div class="ca-row"><b>${c[0]}</b><span>${c[1]}</span></div>`).join('');

$('#targets').innerHTML = targets.map(t => `<div class="t"><b>${t[0]}<span class="num" data-to="${t[1]}">${t[1]}</span><em>${t[2]}</em></b><h3>${t[3]}</h3><p>${t[4]}</p></div>`).join('');

$('#gantt').innerHTML = gantt.map(g => `<div class="g-row"><span>${g[0]}</span><div class="g-track"><div class="g-bar ${g[4]}" style="left:${g[1] / 34 * 100}%;width:${g[2] / 34 * 100}%">${g[3]}</div></div></div>`).join('');

$('#phases').innerHTML = phases.map(p => `<div class="ph"><small>${p[1]}</small><h3>${p[0]}</h3><ul>${p[2].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('');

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

/* ---------- motion ---------- */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

if (!reduce && hasGsap) {
  const {gsap, ScrollTrigger} = window;
  gsap.registerPlugin(ScrollTrigger);

  /* smooth scroll */
  if (typeof window.Lenis !== 'undefined') {
    const lenis = new window.Lenis({duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true});
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = $(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, {offset: id === '#top' ? 0 : -70, duration: 1.6});
    }));
  }

  const ease = 'expo.out';

  /* split helpers */
  const splitWords = (el, cls) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => cls === 'line' ? `<span class="line"><span>${esc(w)}</span></span>` : `<span class="w">${esc(w)}</span>`).join(' ');
  };

  /* hero intro */
  const h1 = $('.hero .split'); splitWords(h1, 'line');
  const intro = gsap.timeline({defaults: {ease}});
  intro.from('.arch', {clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)', duration: 1.6}, 0)
       .from('.arch img', {scale: 1.35, duration: 2.2}, 0)
       .from('.orb', {scale: 0, duration: 1.8}, .25)
       .from('.hero .line > span', {yPercent: 110, duration: 1.3, stagger: .07}, .15)
       .from('.hero .reveal', {y: 24, autoAlpha: 0, duration: 1.1, stagger: .1}, .55)
       .from('.hero-col path, .hero-col circle', {strokeDasharray: 600, strokeDashoffset: 600, duration: 2.4, ease: 'power2.out', stagger: .02}, .4)
       .from('.cap', {autoAlpha: 0, duration: 1}, 1.4);

  /* hero scroll parallax */
  gsap.to('.arch img', {yPercent: -12, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  gsap.to('.orb', {yPercent: 40, xPercent: 10, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  gsap.to('.hero-copy', {y: -60, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});

  /* statement words */
  const words = $('#words'); splitWords(words, 'w');
  gsap.fromTo('#words .w', {color: '#CFCCC4'}, {color: '#292929', stagger: .05, ease: 'none',
    scrollTrigger: {trigger: words, start: 'top 78%', end: 'bottom 45%', scrub: .6}});

  /* generic reveals */
  $$('.rvl, .split-head, .agents-head, .sym-copy > *, .phases .ph, .t-grid, .sec-list li, .ca, .center').forEach(el => {
    gsap.from(el, {y: 40, autoAlpha: 0, duration: 1.2, ease, scrollTrigger: {trigger: el, start: 'top 88%'}});
  });
  gsap.from('.etch', {autoAlpha: 0, y: 30, duration: 1.4, ease, scrollTrigger: {trigger: '.etch', start: 'top 90%'}});

  /* network wall: pinned, zooming mosaic */
  const cols = $$('#wall .col');
  const netTl = gsap.timeline({scrollTrigger: {trigger: '.network', start: 'top top', end: '+=160%', scrub: 1, pin: '.net-stage', anticipatePin: 1}});
  netTl.fromTo('#wall', {scale: 1.55, rotate: -4}, {scale: .92, rotate: 0, ease: 'none'}, 0);
  cols.forEach((c, i) => netTl.fromTo(c, {yPercent: i % 2 ? -14 : 6}, {yPercent: i % 2 ? 4 : -16, ease: 'none'}, 0));
  netTl.fromTo('.net-veil', {opacity: .55}, {opacity: 1, ease: 'none'}, 0)
       .from('.net-copy .label, .net-copy .h1', {y: 60, autoAlpha: 0, stagger: .05, duration: .35, ease: 'power2.out'}, .12)
       .from('.net-stats > div', {y: 40, autoAlpha: 0, stagger: .06, duration: .3, ease: 'power2.out'}, .32);

  /* agents: horizontal pinned scroll on wide screens */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const sec = $('.agents'); sec.classList.add('pinned');
    const track = $('#track');
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
    const tw2 = gsap.to(track, {x: () => -dist(), ease: 'none',
      scrollTrigger: {trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1}});
    return () => { sec.classList.remove('pinned'); tw2.scrollTrigger && tw2.scrollTrigger.kill(); tw2.kill(); gsap.set(track, {clearProps: 'transform'}); };
  });
  gsap.from('.ag', {y: 60, autoAlpha: 0, stagger: .08, duration: 1.2, ease, scrollTrigger: {trigger: '.agents', start: 'top 70%'}});

  /* symbols: arch reveal + parallax */
  $$('.sym-img').forEach(f => {
    gsap.fromTo(f, {clipPath: 'inset(35% 12% 0% 12% round 999px 999px 0 0)'}, {clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', ease: 'none',
      scrollTrigger: {trigger: f, start: 'top 95%', end: 'center 55%', scrub: .8}});
    gsap.fromTo(f.querySelector('img'), {yPercent: -4, scale: 1.2}, {yPercent: -12, scale: 1, ease: 'none',
      scrollTrigger: {trigger: f, start: 'top bottom', end: 'bottom top', scrub: true}});
  });

  /* autonomy steps */
  gsap.from('.step .bar', {scaleX: .15, autoAlpha: 0, stagger: .12, duration: 1.4, ease,
    scrollTrigger: {trigger: '#steps', start: 'top 78%'}});
  gsap.from('.step .lv', {x: -20, autoAlpha: 0, stagger: .12, duration: 1, ease, scrollTrigger: {trigger: '#steps', start: 'top 78%'}});

  /* product app tilt-in */
  gsap.fromTo('#app', {rotateX: 22, scale: .88, y: 60}, {rotateX: 0, scale: 1, y: 0, ease: 'none',
    scrollTrigger: {trigger: '.app-stage', start: 'top 95%', end: 'top 25%', scrub: 1}});
  gsap.from('.app-rail .run, .app-rail .miss', {x: 30, autoAlpha: 0, stagger: .1, duration: .9, ease, scrollTrigger: {trigger: '#app', start: 'top 45%'}});

  /* lifecycle line */
  gsap.fromTo('#lifeFill', {scaleX: 0}, {scaleX: 1, ease: 'none', scrollTrigger: {trigger: '#life', start: 'top 80%', end: 'bottom 55%', scrub: .6}});
  gsap.from('#lifeList li', {y: 30, autoAlpha: 0, stagger: .08, duration: 1, ease, scrollTrigger: {trigger: '#life', start: 'top 80%'}});

  /* counters */
  const count = (el, to) => { const o = {v: 0}; gsap.to(o, {v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); }}); };
  $$('.num').forEach(el => { const to = +el.dataset.to; if (!to) return; el.textContent = '0';
    ScrollTrigger.create({trigger: el, start: 'top 88%', once: true, onEnter: () => count(el, to)}); });
  $$('.net-stats b[data-count]').forEach(el => { const to = +el.dataset.count; if (!to) return;
    ScrollTrigger.create({trigger: '.net-stats', start: 'top 85%', once: true, onEnter: () => count(el, to)}); });

  /* gantt */
  gsap.from('.g-bar', {scaleX: 0, stagger: .12, duration: 1.3, ease, scrollTrigger: {trigger: '#gantt', start: 'top 80%'}});

  /* cta */
  gsap.fromTo('.cta-bg img', {yPercent: -8, scale: 1.1}, {yPercent: 8, scale: 1, ease: 'none', scrollTrigger: {trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true}});
  gsap.from('.cta-copy > *, .form', {y: 50, autoAlpha: 0, stagger: .12, duration: 1.3, ease, scrollTrigger: {trigger: '.cta', start: 'top 65%'}});

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
}
