/* ==========================================================================
   刘佩龙 · 个人网站 / 渲染与沉浸式交互
   依赖：content/site-data.js、content/honors.js（全局变量，无 fetch）
   ========================================================================== */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const HONORS = window.SITE_HONORS || [];
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ───────────────────────── 主题 ───────────────────────── */
  const themeBtns = [$('#themeBtn'), $('#themeBtnM'), $('#themeBtnR')].filter(Boolean);
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('aaron-theme', t); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem('aaron-theme'); } catch (e) {}
  setTheme(saved || 'light');
  themeBtns.forEach(b => b.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light')));

  /* ───────────────────────── 星尘背景 ───────────────────────── */
  (function dust() {
    const cv = $('#stardust'), cx = cv.getContext('2d');
    let W, H, pts = [];
    const rgb = () => {
      const c = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      const m = /^#([0-9a-f]{6})$/i.exec(c);
      if (!m) return '195,64,44';
      return [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)).join(',');
    };
    function rs() {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      pts = Array.from({ length: 72 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .3, s: Math.random() * .2 + .04, tw: Math.random() * 6.28 }));
    }
    rs(); addEventListener('resize', rs);
    function loop() {
      cx.clearRect(0, 0, W, H);
      const C = rgb();
      for (const d of pts) {
        d.y -= d.s; d.tw += .012; if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; }
        cx.fillStyle = `rgba(${C},${.13 + Math.sin(d.tw) * .10})`;
        cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 6.28); cx.fill();
      }
      if (!reduced) requestAnimationFrame(loop);
    }
    loop();
  })();

  /* ───────────────────────── 通用 3D 环 ───────────────────────── */
  function createRing(opt) {
    const stage = opt.stage, ring = opt.ring;
    let items = [], rot = 0, vel = 0, auto = opt.auto == null ? .06 : opt.auto;
    let dragging = false, lastX = 0, R = 300;
    function build(list) {
      items = list;
      ring.innerHTML = list.map((d, i) => opt.card(d, i)).join('');
      layout();
      $$('[data-i]', ring).forEach(el => {
        el.addEventListener('click', e => {
          if (Math.abs(vel) > .5 || draggedRecently) return;
          opt.onPick && opt.onPick(+el.dataset.i, items[+el.dataset.i], e);
        });
      });
    }
    function layout() {
      const n = items.length || 1;
      R = clamp(stage.clientWidth * (opt.ratio || .28), opt.minR || 220, opt.maxR || 340);
      $$('[data-i]', ring).forEach((el, i) => {
        el.style.transform = `rotateY(${i * 360 / n}deg) translateZ(${R}px)`;
      });
      apply();
    }
    function apply() {
      const n = items.length || 1;
      ring.style.transform = `translateZ(-${R}px) rotateX(-5deg) rotateY(${rot}deg)`;
      $$('[data-i]', ring).forEach((el, i) => {
        const a = ((i * 360 / n + rot) % 360 + 360) % 360;
        const facing = Math.cos(a * Math.PI / 180);
        el.style.filter = `brightness(${.72 + .28 * Math.max(0, facing)})`;
        el.style.zIndex = Math.round(facing * 100);
      });
    }
    function frame() {
      if (!dragging) { rot += auto + vel; vel *= .94; }
      apply();
      requestAnimationFrame(frame);
    }
    const sx = e => { dragging = true; lastX = e.touches ? e.touches[0].clientX : e.clientX; stage.classList.add('grabbing'); auto = 0; };
    const sm = e => {
      if (!dragging) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      const dx = x - lastX; lastX = x; rot += dx * .25; vel = dx * .02;
      if (Math.abs(dx) > 2) draggedRecently = true;
    };
    let draggedRecently = false;
    const se = () => {
      if (!dragging) return;
      dragging = false; stage.classList.remove('grabbing');
      setTimeout(() => { auto = opt.auto == null ? .06 : opt.auto; }, 2600);
      setTimeout(() => { draggedRecently = false; }, 120);
    };
    stage.addEventListener('mousedown', sx);
    addEventListener('mousemove', sm); addEventListener('mouseup', se);
    stage.addEventListener('touchstart', sx, { passive: true });
    stage.addEventListener('touchmove', sm, { passive: true });
    stage.addEventListener('touchend', se);
    stage.addEventListener('mouseenter', () => { auto = 0; vel = 0; });
    stage.addEventListener('mouseleave', () => { if (!dragging) auto = opt.auto == null ? .06 : opt.auto; });
    addEventListener('resize', layout);
    frame();
    return {
      build, layout,
      nudge(d) { vel = d; auto = 0; setTimeout(() => { auto = opt.auto == null ? .06 : opt.auto; }, 2000); },
      rotateTo(i) { rot = -(i * 360 / (items.length || 1)); vel = 0; auto = 0; setTimeout(() => { auto = opt.auto == null ? .06 : opt.auto; }, 3000); },
      get length() { return items.length; }
    };
  }

  /* ───────────────────────── 首屏 ───────────────────────── */
  $('#heroKicker').textContent = 'PERSONAL DOSSIER / ' + D.meta.enName.toUpperCase();
  if ($('#heroMeta')) $('#heroMeta').innerHTML = 'NO. AH—2026<br>UPDATED ' + esc(D.meta.updated) + ' · ' + esc(D.meta.version);
  if ($('#railVer')) $('#railVer').textContent = D.meta.version + ' / ' + D.meta.updated.slice(0, 4);
  $('#heroName').textContent = D.meta.name;
  $('#heroEn').textContent = D.meta.enName;
  $('#heroRole').textContent = D.meta.role;
  $('#heroTagline').innerHTML = esc(D.meta.tagline).replace('全生命周期', '<em>全生命周期</em>');
  $('#heroSubline').textContent = D.meta.subline;
  $('#railVer') && ($('#railVer').textContent = D.meta.version + ' / ' + D.meta.updated.slice(0, 4));
  $('#heroStats').innerHTML = D.heroStats.map(s =>
    `<div class="hstat"><div class="hstat-val"><span data-count="${s.value}">0</span><span class="sfx">${esc(s.suffix)}</span></div><div class="hstat-label">${esc(s.label)}</div><div class="hstat-note">${esc(s.note)}</div></div>`).join('');

  const heroRing = createRing({
    stage: $('#orbitStage'), ring: $('#orbitRing'), auto: reduced ? 0 : .045, minR: 210, maxR: 250, ratio: .6,
    card: (d, i) => `<div class="ocard" data-i="${i}"><div class="oplate">
        <span class="on">${esc(d.no)}</span><div class="oem">${esc(d.no)}</div>
        <h4>${esc(d.name)}</h4><div class="oen">${esc(d.en)}</div><div class="oline"></div></div></div>`,
    onPick: (i) => { selectLifecycle(i); document.getElementById('lifecycle').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
  });
  heroRing.build(D.lifecycle);
  $('#orbitCaption').textContent = D.lifecycle[0].no + ' — ' + D.lifecycle[0].name;

  /* ───────────────────────── 导航 Tab / 滚动联动 / 检索 ───────────────────────── */
  const sections = $$('main > section');
  if ($('#railNav')) $('#railNav').innerHTML = sections.map((s, i) =>
    `<a class="rail-link${i === 0 ? ' active' : ''}" href="#${s.id}" data-target="${s.id}" title="${esc(s.dataset.chapter)}"><span class="rl-dot"></span><span class="rl-num">${String(i).padStart(2, '0')}</span></a>`).join('');
  $('#topNav').innerHTML = D.nav.map((n, i) =>
    `<a class="tb-tab${i === 0 ? ' active' : ''}" href="${n.href}" data-target="${n.href.slice(1)}">${esc(n.label)}</a>`).join('');
  $('#mobileTabs').innerHTML = D.nav.map((n, i) =>
    `<a class="mt-tab${i === 0 ? ' active' : ''}" href="${n.href}" data-target="${n.href.slice(1)}">${esc(n.label)}</a>`).join('');

  /* 站内检索：按章节名 + 该章节可见文本匹配 */
  const SEARCH_INDEX = sections.map(s => ({
    id: s.id, label: s.dataset.chapter || s.id,
    text: (s.dataset.chapter || '') + ' ' + (s.querySelector('h1,h2') || {}).textContent + ' ' + s.textContent.slice(0, 900)
  }));
  const searchInput = $('#navSearch'), searchBox = $('#searchResults');
  function renderSearch(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) { searchBox.hidden = true; return; }
    const hits = SEARCH_INDEX.filter(x => (x.label + ' ' + x.text).toLowerCase().includes(q)).slice(0, 6);
    searchBox.innerHTML = hits.length
      ? hits.map(h => `<button class="tb-res" type="button" data-go="${h.id}">${esc(h.label)}<small>跳转到该章节 →</small></button>`).join('')
      : `<div class="tb-res empty">没有匹配的章节</div>`;
    searchBox.hidden = false;
    $$('.tb-res[data-go]', searchBox).forEach(b => b.addEventListener('click', () => {
      document.getElementById(b.dataset.go).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      searchBox.hidden = true; searchInput.value = '';
    }));
  }
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  searchInput.addEventListener('focus', () => renderSearch(searchInput.value));
  document.addEventListener('click', e => { if (!e.target.closest('.tb-search')) searchBox.hidden = true; });
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') { searchBox.hidden = true; searchInput.blur(); }
    if (e.key === 'Enter') { const f = $('.tb-res[data-go]', searchBox); if (f) f.click(); }
  });

  function onScroll() {
    const st = window.scrollY || document.documentElement.scrollTop;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    $('#scrollBar').style.width = (h > 0 ? st / h * 100 : 0) + '%';
    let cur = sections[0];
    sections.forEach(s => { if (s.getBoundingClientRect().top <= window.innerHeight * .42) cur = s; });
    $$('.rail-link').forEach(a => a.classList.toggle('active', a.dataset.target === cur.id));
    $$('.tb-tab, .mt-tab').forEach(a => a.classList.toggle('active', a.dataset.target === cur.id));
    if ($('#mbChapter')) $('#mbChapter').textContent = String(sections.indexOf(cur)).padStart(2, '0') + ' / ' + cur.dataset.chapter;
    const wrap = $('.tl-wrap');
    if (wrap) {
      const r = wrap.getBoundingClientRect();
      $('#tlTrain').style.top = clamp(innerHeight * .5 - r.top, 0, r.height) + 'px';
    }
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  const revealIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revealIO.observe(el));
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const end = parseFloat(e.target.dataset.count), dur = reduced ? 0 : 1100;
    if (!dur) { e.target.textContent = end; return; }
    const t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur);
      e.target.textContent = Math.round(end * (1 - Math.pow(2, -10 * p)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ───────────────────────── 首屏 Banner 轮播 ───────────────────────── */
  const bannerSlides = [
    { text: '一个人，跑完 AI 应用的全生命周期', em: '全生命周期' },
    { text: '从业务诊断到规模化复制，七步闭环', em: '七步闭环' },
    { text: '7 大场景 · 30+ AI 技能 · 三大数字员工 IP', em: '30+ AI 技能' },
    { text: '一个人 + 一组 AI，服务近 1000 名一线员工', em: '近 1000 名' }
  ];
  let bannerIdx = 0;
  $('#bannerDots').innerHTML = bannerSlides.map((_, i) =>
    `<button class="banner-dot${i === 0 ? ' active' : ''}" data-i="${i}" type="button" aria-label="第 ${i + 1} 条主张"></button>`).join('');
  function showBanner(i) {
    bannerIdx = (i + bannerSlides.length) % bannerSlides.length;
    const s = bannerSlides[bannerIdx];
    $('#heroTagline').innerHTML = esc(s.text).replace(esc(s.em), `<em>${esc(s.em)}</em>`);
    $$('.banner-dot').forEach(d => d.classList.toggle('active', +d.dataset.i === bannerIdx));
    $('#bannerCount').textContent = String(bannerIdx + 1).padStart(2, '0') + ' / ' + String(bannerSlides.length).padStart(2, '0');
  }
  $$('.banner-dot').forEach(d => d.addEventListener('click', () => showBanner(+d.dataset.i)));
  showBanner(0);
  if (!reduced) setInterval(() => showBanner(bannerIdx + 1), 6500);

  /* ───────────────────────── 能力卡片网格 · 筛选 Tab ───────────────────────── */
  $('#capTabs').innerHTML = D.capabilityTabs.map((t, i) =>
    `<button class="cap-tab${i === 0 ? ' on' : ''}" data-c="${esc(t)}" type="button" role="tab" aria-selected="${i === 0}">${esc(t)}</button>`).join('');
  $('#capTotal').textContent = D.capabilityCards.length + ' 个能力';
  $('#capGrid').innerHTML = D.capabilityCards.map(c => `
    <article class="cap-card${''}" data-cat="${esc(c.cat)}" data-tint="${esc(c.tint)}" data-reveal>
      <div class="cc-cover">
        ${c.tag ? `<span class="cc-tag">${esc(c.tag)}</span>` : ''}
        <span class="cc-team"><b>A</b>${esc(c.team)}</span>
        <span class="cc-glyph">${esc(c.no.split('—')[1])}</span>
      </div>
      <div class="cc-body">
        <div class="cc-no">${esc(c.no)} / ${esc(c.cat)}</div>
        <div class="cc-name">${esc(c.name)}</div>
        <div class="cc-desc">${esc(c.desc)}</div>
        <div class="cc-foot"><span class="cc-score">${esc(c.score)}</span><span class="cc-star">★ 4.${(c.no.charCodeAt(3) % 5 + 5)}</span></div>
      </div>
    </article>`).join('');
  $$('#capTabs .cap-tab').forEach(b => b.addEventListener('click', () => {
    $$('#capTabs .cap-tab').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
    b.classList.add('on'); b.setAttribute('aria-selected', 'true');
    const c = b.dataset.c;
    $$('.cap-card').forEach(card => card.classList.toggle('hide', c !== '全部' && card.dataset.cat !== c));
    $('#capTotal').textContent = (c === '全部' ? D.capabilityCards.length : $$('.cap-card:not(.hide)').length) + ' 个能力';
  }));
  $$('#capGrid [data-reveal]').forEach(el => revealIO.observe(el));

  /* ───────────────────────── 01 定位 ───────────────────────── */
  $('#secNo-pos').textContent = D.positioning.eyebrow;
  $('#posHeadline').textContent = D.positioning.headline;
  $('#posParas').innerHTML = D.positioning.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
  $('#posQuote').textContent = '“' + D.positioning.quote + '”';
  $('#posQuoteSrc').textContent = D.positioning.quoteSource;
  const si = D.positioning.superIndividual;
  $('#superCard').innerHTML = `<div class="sm-seal"><span>AI</span></div><div class="sm-body">
      <div class="sc-label">AI SUPER INDIVIDUAL / 超级个体</div>
      <div class="sc-main"><span class="sc-rank">${esc(si.rank)}</span><span class="sc-total">/ ${esc(si.total)} 人</span></div>
      <div class="sc-scope">${esc(si.scope)}</div>
      <div class="sc-split"><strong>${esc(si.centerRank)}</strong><span>${esc(si.centerTotal)}</span></div></div>`;
  $('#posBoundaries').innerHTML = D.positioning.boundaries.map(b =>
    `<div class="boundary"><div class="boundary-from">${esc(b.from)}</div><div class="boundary-to">${esc(b.to)}</div></div>`).join('');

  /* ───────────────────────── 02 链路控制台 ───────────────────────── */
  $('#lcStations').innerHTML = D.lifecycle.map((s, i) =>
    `<button class="lc-node${i === 0 ? ' active' : ''}" data-i="${i}" role="tab" aria-selected="${i === 0}" type="button">
       <span class="lc-node-n">${esc(s.no)}</span><span class="lc-node-name">${esc(s.name)}</span><span class="lc-node-en">${esc(s.en)}</span></button>`).join('');
  $('#lcWireSvg').setAttribute('viewBox', '0 0 400 8');
  $('#lcWireBase').setAttribute('d', 'M 0 4 L 400 4');
  $('#lcWireFlow').setAttribute('d', 'M 0 4 L 400 4');
  function selectLifecycle(i) {
    $$('.lc-node').forEach(n => {
      const on = +n.dataset.i === i;
      n.classList.toggle('active', on); n.setAttribute('aria-selected', on);
    });
    const s = D.lifecycle[i];
    $('#lcPanel').innerHTML = `<div><div class="lcp-no">${esc(s.no)}</div><div class="lcp-name">${esc(s.en)}</div></div>
      <div class="lcp-desc">${esc(s.desc)}</div>
      <div class="lcp-evidence"><span class="lcp-tag">EVIDENCE / 证据</span>${esc(s.evidence)}</div>`;
    $('#cbStatus').textContent = 'STATION ' + s.no + ' / ' + s.en;
    $('#orbitCaption').textContent = s.no + ' — ' + s.name;
    const flow = $('#lcWireFlow');
    flow.style.strokeDasharray = `${(i + 1) / D.lifecycle.length * 400} 400`;
  }
  $$('.lc-node').forEach(n => n.addEventListener('click', () => selectLifecycle(+n.dataset.i)));
  $('#lcStations').addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const cur = $$('.lc-node').findIndex(n => n.classList.contains('active'));
    const nx = (cur + (e.key === 'ArrowRight' ? 1 : -1) + D.lifecycle.length) % D.lifecycle.length;
    selectLifecycle(nx); $$('.lc-node')[nx].focus(); e.preventDefault();
  });
  selectLifecycle(0);

  /* ───────────────────────── 03 项目展台 ───────────────────────── */
  $('#showStage').innerHTML = D.projects.map((p, i) =>
    `<div class="show-card" data-i="${i}"><div class="show-plate">
       <div class="sp-no">${esc(p.no)}</div><div class="sp-name">${esc(p.name)}</div>
       <div class="sp-en">${esc(p.en)}</div>
       <div class="sp-role">${esc(p.summary)}</div><div class="sp-period">${esc(p.period)} · ${esc(p.role)}</div>
       <div class="sp-line"></div></div></div>`).join('');
  $('#showDots').innerHTML = D.projects.map((p, i) => `<button class="show-dot${i === 0 ? ' active' : ''}" data-i="${i}" type="button" aria-label="查看 ${esc(p.name)}"></button>`).join('');
  let showIdx = 0;
  function renderShow(i) {
    showIdx = (i + D.projects.length) % D.projects.length;
    const stageW = $('#showStage').clientWidth || 900;
    const gap = Math.min(235, stageW * .42);
    const compact = stageW < 560;
    $$('.show-card').forEach((c, j) => {
      const off = j - showIdx;
      const parked = compact && Math.abs(off) > 1;
      c.style.transform = `translateX(${off * gap}px) translateZ(${-Math.abs(off) * (compact ? 110 : 170)}px) rotateY(${off * -26}deg) scale(${1 - Math.abs(off) * .09})`;
      c.style.opacity = parked ? 0 : (off === 0 ? 1 : (Math.abs(off) > 1 ? .28 : .5));
      c.style.visibility = parked ? 'hidden' : 'visible';
      c.style.filter = off === 0 ? 'none' : 'brightness(.6) saturate(.6)';
      c.style.zIndex = 10 - Math.abs(off);
      c.classList.toggle('active', off === 0);
    });
    $$('.show-dot').forEach(d => d.classList.toggle('active', +d.dataset.i === showIdx));
    const p = D.projects[showIdx];
    $('#showDetail').innerHTML = `<div class="sd-grid"><div>
        <div class="sd-block"><h4>ROLE / 我的职责</h4><p>${esc(p.duty)}</p></div>
        <div class="sd-block"><h4>CAPABILITY / 员工能力</h4><p>${esc(p.capability)}</p></div>
        <div class="sd-tech mono">TECH · ${esc(p.tech)}</div></div>
      <div><div class="sd-metrics">${p.metrics.map(m => `<div class="pm"><div class="pm-v">${esc(m.value)}</div><div class="pm-l">${esc(m.label)}</div></div>`).join('')}</div>
        <div class="sd-block"><h4>WHY IT MATTERS</h4><p>${esc(p.summary)}</p></div>
        <div class="sd-highlight">${esc(p.highlight)}</div></div></div>`;
  }
  $$('.show-card').forEach(c => c.addEventListener('click', () => renderShow(+c.dataset.i)));
  $$('.show-dot').forEach(d => d.addEventListener('click', () => renderShow(+d.dataset.i)));
  $('#showPrev').addEventListener('click', () => renderShow(showIdx - 1));
  $('#showNext').addEventListener('click', () => renderShow(showIdx + 1));
  $('#showStage').addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { renderShow(showIdx - 1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { renderShow(showIdx + 1); e.preventDefault(); }
  });
  renderShow(0);
  addEventListener('resize', () => renderShow(showIdx));

  /* ───────────────────────── 04 效率刻度尺 ───────────────────────── */
  $('#impactList').innerHTML = D.impact.map(a => {
    const w = Math.max(9, a.after / a.before * 100).toFixed(1);
    return `<div class="impact-item" data-reveal><div class="imp-no">${esc(a.no)}</div><div>
      <div class="imp-label">${esc(a.label)}</div><div class="imp-title">${esc(a.title)}</div>
      <div class="imp-scale"><div class="imp-ticks"></div>
        <div class="imp-row before"><div class="imp-row-label">${esc(a.beforeLabel)}</div>
          <div class="imp-bar-track"><div class="imp-bar" data-w="100"></div><span class="imp-cursor" style="left:100%"></span><span class="imp-bar-val" style="right:8px">${a.before} ${esc(a.unit)}</span></div></div>
        <div class="imp-row after"><div class="imp-row-label">${esc(a.afterLabel)}</div>
          <div class="imp-bar-track"><div class="imp-bar" data-w="${w}"></div><span class="imp-cursor" style="left:${w}%"></span><span class="imp-bar-val" style="left: calc(${w}% + 8px)">${a.after} ${esc(a.unit)}</span></div></div>
      </div>
      <div class="imp-foot"><span class="imp-ratio">${esc(a.ratio)}</span><span class="imp-detail">${esc(a.detail)}</span></div>
    </div></div>`;
  }).join('');
  const barIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    barIO.unobserve(e.target);
    $$('.imp-row', e.target).forEach((r, i) => {
      r.classList.add('in');
      const b = $('.imp-bar', r);
      setTimeout(() => { b.style.width = b.dataset.w + '%'; }, reduced ? 0 : i * 180);
    });
  }), { threshold: .35 });
  $$('.impact-item').forEach(el => { barIO.observe(el); revealIO.observe(el); });

  /* ───────────────────────── 05 时间轴 ───────────────────────── */
  $('#tlList').innerHTML = D.timeline.map(t => `
    <div class="tl-item">
      <div class="tl-year">${esc(t.year)}<span>→ ${esc(t.end)}</span></div>
      <div class="tl-org">${esc(t.org)}</div><div class="tl-role">${esc(t.role)}</div>
      <p class="tl-desc">${esc(t.desc)}</p>
      <div class="tl-tags">${t.tags.map(x => `<span class="tl-tag">${esc(x)}</span>`).join('')}</div>
    </div>`).join('');
  const tlIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)), { threshold: .5 });
  $$('.tl-item').forEach(el => tlIO.observe(el));

  /* ───────────────────────── 06 荣誉殿堂 3D 环 ───────────────────────── */
  const hallMask = $('#hallMask');
  const years = ['2024', '2025', '2026'];
  let hallYear = years[0], hallList = [];
  $('#hallTimeline').innerHTML = years.map((y, i) => {
    const n = HONORS.filter(h => h.year === y).length;
    return `<div class="ht-item${i === 0 ? ' on' : ''}" data-y="${y}"><div class="y">${y}</div><div class="c">${n} 项记录</div></div>`;
  }).join('');

  const hallRing = createRing({
    stage: $('#hallStage'), ring: $('#hallRing'), auto: reduced ? 0 : .055, minR: 250, maxR: 360, ratio: .3,
    card: (h, i) => `<div class="hcard" data-i="${i}"><div class="hplate">
        <div class="hy"><span>${esc(h.year)}</span><i>${esc(h.category)}</i></div>
        <div class="hem">${esc(h.em)}</div>
        <img class="hthumb" src="${esc(h.thumb)}" alt="" loading="lazy">
        <h3>${esc(h.title)}</h3><div class="horg">${esc(h.org)}</div><div class="hglow"></div></div></div>`,
    onPick: (i) => openHallCard(i)
  });
  function setHallYear(y) {
    hallYear = y;
    hallList = y === 'ALL' ? HONORS.slice() : HONORS.filter(h => h.year === y);
    hallRing.build(hallList);
    $$('.ht-item').forEach(x => x.classList.toggle('on', x.dataset.y === y));
  }
  setHallYear(hallYear);
  $$('.ht-item').forEach(x => x.addEventListener('click', () => setHallYear(x.dataset.y)));
  $('#hallPrev').addEventListener('click', () => hallRing.nudge(.9));
  $('#hallNext').addEventListener('click', () => hallRing.nudge(-.9));

  let hallIdx = 0;
  function openHallCard(i) {
    hallIdx = (i + hallList.length) % hallList.length;
    const h = hallList[hallIdx]; if (!h) return;
    $('#hcKicker').textContent = 'HONOR RECORD · ' + h.year;
    $('#hcTitle').textContent = h.title;
    $('#hcOrg').textContent = h.org;
    $('#hcImg').src = h.src; $('#hcImg').alt = h.title;
    $('#hcYear').textContent = h.year; $('#hcCat').textContent = h.category; $('#hcSource').textContent = h.source;
    hallMask.hidden = false; document.body.style.overflow = 'hidden'; $('#hcClose').focus();
  }
  function closeHall() { hallMask.hidden = true; document.body.style.overflow = ''; }
  $('#hcClose').addEventListener('click', closeHall);
  hallMask.addEventListener('click', e => { if (e.target === hallMask) closeHall(); });
  addEventListener('keydown', e => {
    if (hallMask.hidden) return;
    if (e.key === 'Escape') closeHall();
    if (e.key === 'ArrowLeft') openHallCard(hallIdx - 1);
    if (e.key === 'ArrowRight') openHallCard(hallIdx + 1);
  });
  $('#honorSummary').innerHTML = D.honorsSummary.map(h =>
    `<div class="hs-item"><div class="hs-no">${esc(h.no)}</div><div><div class="hs-title">${esc(h.title)}</div><div class="hs-note">${esc(h.note)}</div></div></div>`).join('');

  /* ───────────────────────── 07 雷达 + 工具矩阵 ───────────────────────── */
  (function radar() {
    const svg = $('#radar'), cx = 180, cy = 155, R = 108, n = D.stack.length;
    const max = Math.max(...D.stack.map(s => s.items.length));
    const pt = (i, r) => {
      const a = (-90 + i * 360 / n) * Math.PI / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    let s = '';
    for (let lv = 1; lv <= 4; lv++) {
      s += `<polygon class="rd-grid" points="${Array.from({ length: n }, (_, i) => pt(i, R * lv / 4).map(v => v.toFixed(1)).join(',')).join(' ')}"></polygon>`;
    }
    for (let i = 0; i < n; i++) {
      const [x, y] = pt(i, R);
      s += `<line class="rd-axis" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"></line>`;
    }
    const dataPts = D.stack.map((g, i) => pt(i, R * (.35 + .65 * g.items.length / max)));
    s += `<polygon class="rd-area" points="${dataPts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"></polygon>`;
    dataPts.forEach(p => { s += `<circle class="rd-dot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5"></circle>`; });
    D.stack.forEach((g, i) => {
      const [x, y] = pt(i, R + 30);
      const anchor = x > cx + 10 ? 'start' : (x < cx - 10 ? 'end' : 'middle');
      s += `<text class="rd-label" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}">${esc(g.group)}</text>`;
      s += `<text class="rd-val" x="${x.toFixed(1)}" y="${(y + 14).toFixed(1)}" text-anchor="${anchor}">${g.items.length} 项</text>`;
    });
    svg.innerHTML = s;
  })();
  $('#stackFilter').innerHTML = ['全部', ...D.stack.map(s => s.group)].map((g, i) =>
    `<button class="filter-btn${i === 0 ? ' active' : ''}" data-g="${esc(g)}" type="button">${i === 0 ? 'ALL / 全部' : esc(g)}</button>`).join('');
  $('#stackGroups').innerHTML = D.stack.map((s, i) => `
    <div class="stack-group" data-g="${esc(s.group)}"><div class="sg-title"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.group)}</div>
      <div class="sg-items">${s.items.map(x => `<span class="sg-item">${esc(x)}</span>`).join('')}</div></div>`).join('');
  $$('.filter-btn', $('#stackFilter')).forEach(b => b.addEventListener('click', () => {
    $$('.filter-btn', $('#stackFilter')).forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    $$('.stack-group').forEach(g => g.classList.toggle('dim', b.dataset.g !== '全部' && g.dataset.g !== b.dataset.g));
  }));
  $('#abilities').innerHTML = D.coreAbilities.map(a => `<div class="ab"><div class="ab-t">${esc(a.title)}</div><div class="ab-d">${esc(a.desc)}</div></div>`).join('');

  /* ───────────────────────── 09 NOW / 更新日志 ───────────────────────── */
  $('#nowTitle').textContent = D.now.title;
  $('#nowGrid').innerHTML = D.now.items.map(n =>
    `<div class="now-item" data-reveal><div class="ni-label">${esc(n.label)} / NOW</div><div class="ni-text">${esc(n.text)}</div></div>`).join('');
  $$('#nowGrid [data-reveal]').forEach(el => revealIO.observe(el));
  $('#chgList').innerHTML = D.now.changelog.map(c =>
    `<div class="chg-item"><span class="chg-date">${esc(c.date)}</span><span class="chg-ver">${esc(c.ver || '')}</span><span class="chg-text">${esc(c.text)}</span></div>`).join('');

  /* ───────────────────────── 09 联系 ───────────────────────── */
  $('#contactHeadline').textContent = D.contact.headline;
  const mail = $('#contactMail'); mail.textContent = D.meta.email; mail.href = 'mailto:' + D.meta.email;
  $('#contactMeta').innerHTML = [D.meta.phone, D.meta.city, D.contact.note, D.contact.resumeNote].map(x => `<span>${esc(x)}</span>`).join('');
  $('#footer').innerHTML = `<span>© ${D.meta.updated.slice(0, 4)} ${esc(D.meta.name)} ${esc(D.meta.enName)} · 内容持续更新</span><span>${esc(D.meta.version)} · UPDATED ${esc(D.meta.updated)} · GITHUB PAGES</span>`;
  $('#copyBtn').addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(D.meta.email); ok = true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = D.meta.email;
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove();
    }
    const b = $('#copyBtn'); b.textContent = ok ? '已复制 ✓' : '请手动复制'; b.classList.add('done');
    setTimeout(() => { b.textContent = '复制邮箱'; b.classList.remove('done'); }, 1800);
  });

  onScroll();
})();
