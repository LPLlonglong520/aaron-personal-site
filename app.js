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

  /* 大指标卡 · 线性图标，颜色继承卡片的 tone（参考「AI 人才盘点」卡片 UI） */
  const ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.5-5.6 5.5-5.6s5.5 2.4 5.5 5.6"/><path d="M16 5.4a3.2 3.2 0 0 1 0 6M17.2 14.6c2.3.5 3.8 2.5 3.8 5.4"/>',
    board: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    code: '<path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.8 4l-3.6 16"/>',
    bolt: '<path d="M13 2.5 4.5 13.5H10l-1 8 8.5-11H12l1-8z"/>',
    chart: '<path d="M3 20h18M6.5 17v-5M11.5 17V7M16.5 17v-8"/>'
  };
  const iconSvg = (k) => `<svg class="metric-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.grid}</svg>`;
  const splitRatio = (s) => {
    const unit = String(s).replace(/[\d.\-]/g, '');
    return { value: String(s).slice(0, String(s).length - unit.length), unit };
  };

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

  /* 首屏收起：点击顶部空白区或按钮，收起后下方内容上移 */
  const heroZone = $('#heroCollapseZone');
  function toggleHero() {
    const hero = $('#hero'), collapsed = hero.classList.toggle('hero-collapsed');
    heroZone.setAttribute('aria-expanded', String(!collapsed));
    heroZone.setAttribute('aria-label', collapsed ? '展开首页内容' : '收起首页内容');
    $('#heroCollapseBtn').textContent = collapsed ? '展开 ↓' : '收起 ↑';
    $('.hero-collapse-zone > span').textContent = collapsed ? '首页已收起 · 点击展开' : '首屏内容 · 点击可收起';
  }
  if (heroZone) {
    heroZone.addEventListener('click', toggleHero);
    heroZone.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleHero(); }
    });
  }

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
  if ($('#railVer')) $('#railVer').textContent = D.meta.version + ' / ' + D.meta.updated.slice(0, 4);
  $('#heroName').textContent = D.meta.name;
  if ($('#heroEn')) $('#heroEn').textContent = D.meta.enName;
  $('#heroRole').textContent = D.meta.role;
  $('#heroTagline').innerHTML = esc(D.meta.tagline).replace('全生命周期', '<em>全生命周期</em>');
  $('#heroSubline').textContent = D.meta.subline;
  $('#railVer') && ($('#railVer').textContent = D.meta.version + ' / ' + D.meta.updated.slice(0, 4));
  $('#heroStats').innerHTML = D.heroStats.map(s =>
    `<div class="hstat" data-tone="${esc(s.tone || 'blue')}"><div class="hstat-ico">${iconSvg(s.icon)}</div>
      <div class="hstat-val"><span data-count="${s.value}">0</span><span class="sfx">${esc(s.suffix)}</span></div>
      <div class="hstat-label">${esc(s.label)}</div><div class="hstat-note">${esc(s.note)}</div></div>`).join('');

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
  /* 点击 Tab 立即高亮并定位到对应模块；目录常驻（sticky） */
  $$('.tb-tab, .mt-tab').forEach(a => a.addEventListener('click', e => {
    const id = a.dataset.target, el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    $$('.tb-tab, .mt-tab').forEach(x => x.classList.toggle('active', x.dataset.target === id));
    unfold(el); /* 目标章节若已收起，先展开再定位 */
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', '#' + id); } catch (err) {}
  }));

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
      const t = document.getElementById(b.dataset.go);
      unfold(t); /* 检索结果若落在已收起章节，自动展开 */
      t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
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
    const train = $('#tlTrain'), wrap = $('.tl-wrap');
    if (train && wrap) {
      const r = wrap.getBoundingClientRect();
      train.style.top = clamp(innerHeight * .5 - r.top, 0, r.height) + 'px';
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
    { text: '独立完成企业级 AI 应用全生命周期落地，打通技术与业务链路', em: '全生命周期落地' },
    { text: '搭建从业务诊断到规模化复制的七步闭环落地方法论', em: '七步闭环' },
    { text: '沉淀 7 大业务场景、30+项 AI 能力，落地 5 个营销 AI 项目', em: '7 大业务场景、30+项 AI 能力' },
    { text: '以单人 + AI 工具组合，支撑近千名一线销售业务提效', em: '单人 + AI 工具组合' }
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
        <span class="cc-team"><i></i>${esc(c.team)}</span>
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
  const si = D.positioning.superIndividual;
  $('#superCard').innerHTML = `<div class="sm-seal"><span>AI</span></div><div class="sm-body">
      <div class="sc-label">AI SUPER INDIVIDUAL / 超级个体</div>
      <div class="sc-main"><span class="sc-rank">${esc(si.rank)}</span><span class="sc-total">/ ${esc(si.total)} 人</span></div>
      <div class="sc-scope">${esc(si.scope)}</div>
      <div class="sc-split"><strong>${esc(si.centerRank)}</strong><span>${esc(si.centerTotal)}</span></div></div>`;

  /* ───────────────────────── 02 链路控制台 ───────────────────────── */
  $('#lcStations').innerHTML = D.lifecycle.map((s, i) =>
    `<button class="lc-node${i === 0 ? ' active' : ''}" data-i="${i}" role="tab" aria-selected="${i === 0}" type="button">
       <span class="lc-node-n">${esc(s.no)}</span><span class="lc-node-name">${esc(s.name)}</span><span class="lc-node-en">${esc(s.en)}</span></button>`).join('');
  let lcIndex = 0, lcTimer = null, lcStartTimer = null, lcPlayed = false, lcMoveTimer = null;
  const lcRunner = $('#lcRunner'), lcRunnerStatus = $('#lcRunnerStatus');
  function placeLcRunner(i) {
    const node = $$('.lc-node')[i], machine = $('#lcMachine');
    if (!node || !machine) return;
    const nr = node.getBoundingClientRect(), mr = machine.getBoundingClientRect();
    lcRunner.style.setProperty('--runner-x', (nr.left - mr.left + nr.width / 2) + 'px');
    lcRunner.style.setProperty('--runner-y', (nr.top - mr.top - 1) + 'px');
  }
  function layoutLcTrack() {
    const nodes = $$('.lc-node'), machine = $('#lcMachine'), svg = $('#lcWireSvg');
    if (!nodes.length || !machine || !svg) return;
    const mr = machine.getBoundingClientRect();
    const start = nodes[0].getBoundingClientRect();
    const end = nodes[nodes.length - 1].getBoundingClientRect();
    const x1 = start.left - mr.left + start.width / 2;
    const x2 = end.left - mr.left + end.width / 2;
    svg.setAttribute('viewBox', `0 0 ${mr.width} 8`);
    $('#lcWireBase').setAttribute('d', `M ${x1} 4 H ${x2}`);
    $('#lcWireFlow').setAttribute('d', `M ${x1} 4 H ${x2}`);
    const length = Math.max(1, x2 - x1);
    $('#lcWireFlow').style.strokeDasharray = `${lcIndex / (nodes.length - 1) * length} ${length}`;
    placeLcRunner(lcIndex);
  }
  function stopLcAuto() {
    clearTimeout(lcTimer); lcTimer = null;
    clearTimeout(lcStartTimer); lcStartTimer = null;
    clearTimeout(lcMoveTimer); lcRunner.classList.remove('is-moving');
  }
  function selectLifecycle(i, automatic = false) {
    if (!automatic) stopLcAuto();
    const changed = i !== lcIndex;
    lcIndex = i;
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
    layoutLcTrack();
    placeLcRunner(i);
    clearTimeout(lcMoveTimer);
    if (changed && !reduced) {
      lcRunner.classList.add('is-moving');
      lcMoveTimer = setTimeout(() => lcRunner.classList.remove('is-moving'), 760);
    }
    if (!automatic) lcRunnerStatus.textContent = `AI 已定位 ${s.no} / ${s.name}`;
  }
  function scheduleLcStep() {
    lcTimer = setTimeout(() => {
      if (lcIndex >= D.lifecycle.length - 1) {
        lcRunnerStatus.textContent = 'AI 已完成 7 / 7 · 即将循环至 01';
        lcTimer = setTimeout(() => {
          selectLifecycle(0, true);
          lcRunnerStatus.textContent = 'AI 正在执行 1 / 7 · ' + D.lifecycle[0].name;
          scheduleLcStep();
        }, 1500);
        return;
      }
      selectLifecycle(lcIndex + 1, true);
      lcRunnerStatus.textContent = `AI 正在执行 ${lcIndex + 1} / 7 · ${D.lifecycle[lcIndex].name}`;
      scheduleLcStep();
    }, 1900);
  }
  function playLcCycle() {
    stopLcAuto(); lcPlayed = true;
    lcRunner.classList.remove('is-done');
    if (reduced) {
      selectLifecycle(D.lifecycle.length - 1, true);
      lcRunner.classList.add('is-done');
      lcRunnerStatus.textContent = 'AI 已完成 7 / 7 · 全周期跑通';
      return;
    }
    selectLifecycle(0, true);
    lcRunnerStatus.textContent = 'AI 正在执行 1 / 7 · ' + D.lifecycle[0].name;
    scheduleLcStep();
  }
  $$('.lc-node').forEach(n => n.addEventListener('click', () => selectLifecycle(+n.dataset.i)));
  $('#lcStations').addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const cur = $$('.lc-node').findIndex(n => n.classList.contains('active'));
    const nx = (cur + (e.key === 'ArrowRight' ? 1 : -1) + D.lifecycle.length) % D.lifecycle.length;
    selectLifecycle(nx); $$('.lc-node')[nx].focus(); e.preventDefault();
  });
  $('#lcReplay').addEventListener('click', playLcCycle);
  selectLifecycle(0);
  requestAnimationFrame(layoutLcTrack);
  addEventListener('resize', layoutLcTrack);
  if ('IntersectionObserver' in window) {
    const lcAutoIO = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting) && !lcPlayed) {
        lcPlayed = true;
        lcStartTimer = setTimeout(playLcCycle, 450);
      }
    }, { threshold: .35 });
    lcAutoIO.observe($('#lifecycle'));
  }

  /* ───────────────────────── 03 项目展台：五张卡按顺序一次性展示 ───────────────────────── */
  $('#showStage').innerHTML = D.projects.map((p, i) =>
    `<button class="show-card${i === 0 ? ' active' : ''}" data-i="${i}" type="button"
       aria-pressed="${i === 0}" aria-label="查看 ${esc(p.name)} 的项目详情"><div class="show-plate">
       <div class="sp-no">${esc(p.no)}</div><div class="sp-name">${esc(p.name)}</div>
       <div class="sp-en">${esc(p.en)}</div>
       <div class="sp-role">${esc(p.summary)}</div><div class="sp-period">${esc(p.period)} · ${esc(p.role)}</div>
       <div class="sp-line"></div><span class="sp-view">查看项目详情 <b>↗</b></span></div></button>`).join('');
  let showIdx = 0;
  function renderShow(i) {
    showIdx = (i + D.projects.length) % D.projects.length;
    $$('.show-card').forEach((c, j) => {
      const on = j === showIdx;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', on);
    });
    const p = D.projects[showIdx];
    $('#showDetail').innerHTML = `
      <div class="sd-head"><span class="sd-no mono">${esc(p.no)}</span><h3>${esc(p.name)}</h3>
        <span class="sd-en mono">${esc(p.en)}</span><span class="sd-period mono">${esc(p.period)} · ${esc(p.role)}</span></div>
      <div class="sd-summary">${esc(p.summary)}</div>
      <div class="sd-three">
        <div class="sd-block"><h4>01 / 我的职责</h4><p>${esc(p.duty)}</p></div>
        <div class="sd-block"><h4>02 / 员工能力</h4><p>${esc(p.features)}</p></div>
        <div class="sd-block sd-block-hi"><h4>03 / 运营效果</h4><p>${esc(p.results)}</p></div>
      </div>
      ${(p.screenshots && p.screenshots.length) ? `<div class="app-shots">
        <div class="app-shots-head"><h4>应用示例截图</h4><span class="mono">${p.screenshots.length} 张 · 点击放大</span></div>
        <div class="app-shot-grid">${p.screenshots.map((s, si) => `<button class="app-shot" type="button" data-shot="${si}" aria-label="放大查看 ${esc(s.title)}">
          <span class="shot-img"><img src="${esc(s.src)}" alt="${esc(s.title)}" loading="lazy"></span>
          <span class="shot-copy"><b>${esc(s.title)}</b><small>${esc(s.desc)}</small></span>
          <span class="shot-zoom mono">↗</span>
        </button>`).join('')}</div>
      </div>` : ''}`;
    /* ① 四项指标独立成块，放在详情与项目卡之上（v3.1：按 1→2→3 顺序） */
    $('#sdMetrics').innerHTML = p.metrics.map(m =>
      `<div class="pm"><div class="pm-v">${esc(m.value)}</div><div class="pm-l">${esc(m.label)}</div></div>`).join('');
    /* 16 项王牌技能属于「营销AI小秘」，只在选中该项目时展开 */
    const panel = $('#sdSkills');
    if (panel) panel.hidden = p.id !== 'xiaomi';
  }
  const projectMask = $('#projectMask');
  let projectReturnFocus = null;
  function openProject(i, trigger) {
    renderShow(i);
    projectReturnFocus = trigger;
    projectMask.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.project-dialog-body').scrollTop = 0;
    $('#projectClose').focus();
  }
  function closeProject() {
    projectMask.hidden = true;
    document.body.style.overflow = '';
    if (projectReturnFocus) projectReturnFocus.focus();
  }
  $$('.show-card').forEach(c => c.addEventListener('click', () => openProject(+c.dataset.i, c)));
  $('#projectClose').addEventListener('click', closeProject);
  projectMask.addEventListener('click', e => { if (e.target === projectMask) closeProject(); });
  addEventListener('keydown', e => {
    if (projectMask.hidden || !shotMask.hidden) return;
    if (e.key === 'Escape') closeProject();
    if (e.key === 'Tab') {
      const f = $$('#projectMask button:not([hidden])').filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  /* 应用截图灯箱：支持遮罩 / Esc 关闭与左右切换 */
  const shotMask = $('#shotMask');
  let shotList = [], shotIdx = 0, shotReturnFocus = null;
  function renderShot() {
    const s = shotList[shotIdx]; if (!s) return;
    $('#shotKicker').textContent = D.projects[showIdx].name + ' / APP PREVIEW';
    $('#shotTitle').textContent = s.title;
    $('#shotDesc').textContent = s.desc;
    $('#shotLarge').src = s.src; $('#shotLarge').alt = s.title;
    $('#shotCount').textContent = String(shotIdx + 1).padStart(2, '0') + ' / ' + String(shotList.length).padStart(2, '0');
    const single = shotList.length < 2;
    $('#shotPrev').hidden = single; $('#shotNext').hidden = single;
  }
  function openShot(i, trigger) {
    shotList = D.projects[showIdx].screenshots || []; shotIdx = i;
    shotReturnFocus = trigger; renderShot();
    shotMask.hidden = false; document.body.style.overflow = 'hidden'; $('#shotClose').focus();
  }
  function closeShot() { shotMask.hidden = true; document.body.style.overflow = projectMask.hidden ? '' : 'hidden'; if (shotReturnFocus) shotReturnFocus.focus(); }
  function stepShot(d) { shotIdx = (shotIdx + d + shotList.length) % shotList.length; renderShot(); }
  $('#showDetail').addEventListener('click', e => {
    const b = e.target.closest('.app-shot'); if (b) openShot(+b.dataset.shot, b);
  });
  $('#shotClose').addEventListener('click', closeShot);
  $('#shotPrev').addEventListener('click', () => stepShot(-1));
  $('#shotNext').addEventListener('click', () => stepShot(1));
  shotMask.addEventListener('click', e => { if (e.target === shotMask) closeShot(); });
  addEventListener('keydown', e => {
    if (shotMask.hidden) return;
    if (e.key === 'Escape') closeShot();
    if (e.key === 'ArrowLeft') stepShot(-1);
    if (e.key === 'ArrowRight') stepShot(1);
    if (e.key === 'Tab') {
      const f = $$('#shotMask button:not([hidden])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  renderShow(0);

  /* ───────────── 营销AI小秘 · 16 项王牌技能 Tab（挂在项目详情内） ───────────── */
  $('#skillTitle').textContent = D.skillHead.title;
  $('#skillSub').textContent = D.skillHead.sub;
  $('#skillTotal').textContent = D.skills.length + ' 项技能';
  $('#skillTabs').innerHTML = D.skillTabs.map((t, i) =>
    `<button class="sk-tab${i === 0 ? ' on' : ''}" data-t="${esc(t)}" type="button" role="tab" aria-selected="${i === 0}">${esc(t)}</button>`).join('');
  $('#skillGrid').innerHTML = D.skills.map(s => `
    <article class="skill-card in" data-heat="${esc(s.heat)}">
      <span class="sk-badge sk-${esc({ '爆款': 'boom', '火热': 'hot', '热': 'warm', '日常': 'daily' }[s.heat])}">${esc(s.heat)}</span>
      <div class="sk-main"><span class="sk-glyph">${s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}头像" loading="lazy">` : esc(s.glyph)}</span>
        <div class="sk-txt"><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p></div></div>
      <div class="sk-foot mono"><span>SKILL ${esc(s.no)}</span><span class="sk-flames">${esc({ '爆款': '▲▲▲▲▲', '火热': '▲▲▲▲', '热': '▲▲▲', '日常': '▲▲' }[s.heat])}</span></div>
    </article>`).join('');
  $$('#skillTabs .sk-tab').forEach(b => b.addEventListener('click', () => {
    $$('#skillTabs .sk-tab').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
    b.classList.add('on'); b.setAttribute('aria-selected', 'true');
    const t = b.dataset.t;
    $$('#skillGrid .skill-card').forEach(c => c.classList.toggle('hide', t !== '全部' && c.dataset.heat !== t));
    $('#skillTotal').textContent = (t === '全部' ? D.skills.length : $$('#skillGrid .skill-card:not(.hide)').length) + ' 项技能';
  }));
  $('#skillLegend').innerHTML = `<span class="sk-legend-label mono">调用热度</span>` + D.skillLegend.map(l =>
    `<span class="sk-legend-item sk-${esc({ '爆款': 'boom', '火热': 'hot', '热': 'warm', '日常': 'daily' }[l.key])}"><b>${esc(l.key)}</b><span>${esc(l.note)}</span></span>`).join('');

  /* ───────────────────────── 三个效能总结（定位模块底部） ───────────────────────── */
  $('#effSummary').innerHTML = `<div class="eff-head"><span class="eff-title">三个效能总结</span><span class="eff-en mono">MEASURABLE DELTA</span></div>
    <div class="eff-grid">${D.impact.map(a => {
      const r = splitRatio(a.ratio);
      return `<div class="eff-card" data-tone="${esc(a.tone || 'blue')}">
        <div class="eff-halo" aria-hidden="true"></div>
        <div class="eff-ico">${iconSvg(a.icon)}</div>
        <div class="eff-label">${esc(a.label)}</div>
        <div class="eff-figure"><span class="eff-ratio">${esc(r.value)}</span><span class="eff-unit">${esc(r.unit)}</span></div>
        <div class="eff-text">${esc(a.text)}</div>
        <div class="eff-delta mono"><span>${esc(a.from)}</span><i>→</i><b>${esc(a.to)}</b></div></div>`;
    }).join('')}</div>`;

  /* ───────────────────────── 05/06 教育背景 与 工作经历（两个独立章节） ───────────────────────── */
  function renderTimeline(list, targetId, type) {
    $('#' + targetId).innerHTML = list.map((t, i) => `
      <article class="tl-item tl-${type}">
        <div class="tl-side">
          <div class="tl-idx mono">${String(i + 1).padStart(2, '0')}</div>
          <div class="tl-year">${esc(t.year)}</div>
          <div class="tl-end mono">→ ${esc(t.end)}</div>
          <span class="tl-type mono">${type === 'work' ? 'WORK' : 'EDU'}</span>
        </div>
        <div class="tl-body">
          <div class="tl-title"><h3>${esc(t.org)}</h3><span class="tl-role">${esc(t.role)}</span></div>
          <p class="tl-desc">${esc(t.desc)}</p>
          <div class="tl-tags">${t.tags.map(x => `<span class="tl-tag">${esc(x)}</span>`).join('')}</div>
        </div>
      </article>`).join('');
  }
  renderTimeline(D.education, 'eduList', 'edu');
  renderTimeline(D.career, 'careerList', 'work');
  const tlIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)), { threshold: .5 });
  $$('.tl-item').forEach(el => tlIO.observe(el));

  /* ───────────────────────── 07 荣誉展示：按年度平铺 + 年度 / 名称筛选 ───────────────────────── */
  const hallMask = $('#hallMask');
  const years = Array.from(new Set(HONORS.map(h => h.year))).sort();
  let hallYear = years[years.length - 1], hallKey = '', hallList = [];
  $('#honorYears').innerHTML = years.map(y => {
    const n = HONORS.filter(h => h.year === y).length;
    return `<button class="hy-btn${y === hallYear ? ' on' : ''}" data-y="${esc(y)}" type="button"
      aria-pressed="${y === hallYear}">${esc(y)}<i>${n}</i></button>`;
  }).join('');

  function renderHonors() {
    const norm = s => s.toLowerCase().replace(/\s+/g, '');
    const k = norm(hallKey.trim());
    hallList = HONORS.filter(h =>
      h.year === hallYear &&
      (!k || norm(h.title + ' ' + h.category + ' ' + h.org).includes(k)));
    const groups = years.filter(y => hallList.some(h => h.year === y));
    $('#honorBoard').innerHTML = groups.length
      ? groups.map(y => {
          const list = hallList.filter(h => h.year === y);
          return `<div class="hy-group">
            <div class="hy-group-head"><span class="hy-year mono">${esc(y)}</span>
              <span class="hy-line"></span><span class="hy-n mono">${list.length} 项记录</span></div>
            <div class="hy-grid">${list.map(h => `
              <button class="hon-card${h.id === '2026-ai-super-individual' ? ' hon-poster' : ''}" data-i="${hallList.indexOf(h)}" type="button"
                aria-label="查看 ${esc(h.title)} 的原件">
                <div class="hon-thumb"><img src="${esc(h.thumb)}" alt="" loading="lazy"></div>
                <div class="hon-meta"><span class="hon-year mono">${esc(h.year)}</span><span class="hon-cat">${esc(h.category)}</span></div>
                <div class="hon-title">${esc(h.title)}</div>
                <div class="hon-org">${esc(h.org)}</div>
                <span class="hon-open mono">查看原件 ↗</span>
              </button>`).join('')}</div></div>`;
        }).join('')
      : `<div class="hon-empty mono">没有匹配的荣誉记录，换个年度或关键词试试</div>`;
    $('#honorCount').textContent = hallList.length + ' / ' + HONORS.length + ' 项记录';
  }
  $$('#honorYears .hy-btn').forEach(b => b.addEventListener('click', () => {
    $$('#honorYears .hy-btn').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
    b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
    hallYear = b.dataset.y; renderHonors();
  }));
  $('#honorSearch').addEventListener('input', e => { hallKey = e.target.value; renderHonors(); });
  $('#honorBoard').addEventListener('click', e => {
    const c = e.target.closest('.hon-card');
    if (c) openHallCard(+c.dataset.i);
  });
  renderHonors();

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
  /* ───────────────────────── 08 工具与方法：能力域卡 + 工具矩阵（重新设计） ───────────────────────── */
  const stackMax = Math.max(...D.stack.map(s => s.items.length));
  $('#stackFilter').innerHTML = ['全部', ...D.stack.map(s => s.group)].map((g, i) =>
    `<button class="filter-btn${i === 0 ? ' active' : ''}" data-g="${esc(g)}" type="button">${i === 0 ? 'ALL / 全部' : esc(g)}</button>`).join('');
  $('#stackGrid').innerHTML = D.stack.map((s, i) => `
    <div class="stack-group" data-g="${esc(s.group)}">
      <div class="sg-head"><span class="sg-idx mono">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(s.group)}</h3><span class="sg-count mono">${s.items.length} 项</span></div>
      <div class="sg-bar"><i style="width:${(s.items.length / stackMax * 100).toFixed(0)}%"></i></div>
      <div class="sg-items">${s.items.map(x => `<span class="sg-item">${esc(x)}</span>`).join('')}</div>
    </div>`).join('');
  $$('.filter-btn', $('#stackFilter')).forEach(b => b.addEventListener('click', () => {
    $$('.filter-btn', $('#stackFilter')).forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    $$('.stack-group').forEach(g => g.classList.toggle('dim', b.dataset.g !== '全部' && g.dataset.g !== b.dataset.g));
  }));
  $('#abilities').innerHTML = `<div class="ab-head"><span class="ab-bar"></span><h3>核心能力</h3><span class="ab-en mono">CORE ABILITIES</span></div>
    <div class="ab-grid">${D.coreAbilities.map((a, i) => `<div class="ab"><div class="ab-n mono">0${i + 1}</div><div class="ab-t">${esc(a.title)}</div><div class="ab-d">${esc(a.desc)}</div></div>`).join('')}</div>`;

  /* ───────────────────────── 09 持续精进 ───────────────────────── */
  $('#nowTitle').textContent = D.now.title;
  $('#nowGrid').innerHTML = D.now.items.map(n =>
    `<div class="now-item" data-reveal><div class="ni-label">方向 · ${esc(n.label)}</div>
      <div class="ni-title">${esc(n.title)}</div><div class="ni-text">${esc(n.text)}</div></div>`).join('');
  $$('#nowGrid [data-reveal]').forEach(el => revealIO.observe(el));

  /* ───────────────────────── 10 联系（去大标题，以邮箱为主体） ───────────────────────── */
  $('#contactKicker').textContent = D.contact.eyebrow;
  const mail = $('#contactMail'); mail.textContent = D.meta.email; mail.href = 'mailto:' + D.meta.email;
  $('#contactLead').textContent = D.contact.lead;
  $('#contactMeta').innerHTML = [D.meta.phone, D.meta.city, D.contact.note].map(x => `<span>${esc(x)}</span>`).join('');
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

  /* ───────────────────────── 章节折叠 · 每个模块可收起 ───────────────────────── */
  /* 展开指定章节（导航 Tab / 站内检索 / hash 直达时调用） */
  function unfold(sec) {
    if (!sec || !sec.classList.contains('collapsed')) return;
    sec.classList.remove('collapsed');
    const b = $('.sec-fold-btn', sec);
    if (b) { b.textContent = '收起 ⌃'; b.setAttribute('aria-expanded', 'true'); }
    onScroll();
  }
  sections.forEach((sec, i) => {
    const name = sec.dataset.chapter || sec.id;
    const btn = document.createElement('button');
    btn.className = 'sec-fold-btn mono';
    btn.type = 'button';
    btn.textContent = '收起 ⌃';
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', '收起「' + name + '」模块');
    btn.addEventListener('click', () => {
      const on = sec.classList.toggle('collapsed');
      btn.textContent = on ? '展开 ⌄' : '收起 ⌃';
      btn.setAttribute('aria-expanded', String(!on));
      btn.setAttribute('aria-label', (on ? '展开' : '收起') + '「' + name + '」模块');
      onScroll();
    });
    sec.appendChild(btn);

    const bar = document.createElement('div');
    bar.className = 'sec-fold-bar';
    bar.innerHTML = `<span class="sfb-no mono">${String(i).padStart(2, '0')}</span>
      <span class="sfb-name">${esc(name)}</span><span class="sfb-line"></span>
      <span class="sfb-state mono">已收起</span>
      <button class="sfb-btn mono" type="button" aria-label="展开「${esc(name)}」模块">展开 ⌄</button>`;
    $('.sfb-btn', bar).addEventListener('click', () => btn.click());
    sec.appendChild(bar);
  });
  /* 带 hash 直接打开时，目标章节保持展开 */
  if (location.hash) {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && t.classList) unfold(t);
  }

  onScroll();
})();
