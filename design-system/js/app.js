/* rom&nd Design System — hash router + page renderers */
const FOUNDATIONS = [
  ['color', 'Color'], ['typography', 'Typography'], ['spacing-radius', 'Spacing & Radius'], ['breakpoint', 'Breakpoint'],
  ['iconography', 'Iconography'], ['graphics', 'Graphics'], ['design-token', 'Design Token']
];
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cssVar = n => n.startsWith('opacity/') ? `var(--${n.replace('/', '-')})` : `var(--color-${n.replace('/', '-')})`;
const prim = n => `var(--${n.replace('/', '-')})`;

function head(eyebrow, title, intro) {
  return `<p class="page__eyebrow">${eyebrow}</p><h1 class="page__title">${title}</h1>${(Array.isArray(intro) ? intro : [intro]).map(l => `<p class="page__intro">${l}</p>`).join('')}`;
}
const sec = (t, sub, body) => `<section class="sec"><h2 class="sec__title">${t}</h2>${sub ? `<p class="sec__sub">${sub}</p>` : ''}${body}</section>`;
const table = (hd, rows) => `<div class="tbl-wrap"><table class="tbl"><thead><tr>${hd.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const copy = v => `<button class="copy" data-copy="${esc(v)}" title="복사">${esc(v)}</button>`;

/* ---------- Pages ---------- */
const PAGES = {
  overview() {
    return head('rom&nd Design System', 'Overview', ['롬앤 웹사이트 리디자인을 위한 디자인 시스템입니다.', 'Figma의 변수 · 스타일 · 컴포넌트를 그대로 코드로 옮겨, 이 사이트의 모든 화면이 같은 토큰으로 그려집니다.'])
      + sec('Foundations', '디자인의 기본 단위', `<div class="cards">${FOUNDATIONS.map(([id, n]) => `<a class="card" href="#/foundations/${id}"><h3>${n}</h3><p>${({ color: '무채색 위 브랜드 핑크 한 가지', typography: 'Wanted Sans · Arial 17 스타일', 'spacing-radius': '4의 배수 간격 · 모서리 5단계', breakpoint: '1920 데스크톱 기준 화면 폭', iconography: '열린 라인 아이콘 17종', graphics: '로고 & 에서 온 괄호', 'design-token': '변수 81개 · CSS 변수' })[id]}</p></a>`).join('')}</div>`)
      + sec('Components', `${COMPONENTS.length}개 컴포넌트 — 실제로 눌러 볼 수 있어요`, `<div class="cards">${COMPONENTS.map(c => `<a class="card" href="#/components/${c.id}"><h3>${c.name}</h3><p>${c.intro[0]}</p></a>`).join('')}</div>`)
      + sec('Principles', '', `<div class="guide"><div class="guide__box do"><h4>Flat</h4><ul><li>그림자 없이 면과 0.75 라인으로만 구분</li><li>선은 라인 0.75 또는 사각형 1만 사용</li></ul></div><div class="guide__box do"><h4>Bracket</h4><ul><li>선택 · 현재 · 링크를 롬앤 괄호 ( )로 표시</li><li>글자 크기에 맞춰 괄호 · 아이콘 크기 결정</li></ul></div></div>`);
  },
  color() {
    const sw = COLORS.primitives.map(([n, h]) => `<div><div class="swatch__chip" style="background:${prim(n)}"></div><div class="swatch__name">${n}</div><div class="swatch__hex">${h}</div></div>`).join('');
    const groups = Object.entries(COLORS.semantic).map(([g, rows]) => `<h3 class="sub">${g}</h3>` + table(['이름', '참조', '쓰는 곳', '코드'], rows.map(([n, ref, use]) => [
      n.startsWith('opacity') ? `<span class="sw" style="background:var(--color-text-primary);opacity:.5"></span>${n}` : `<span class="sw" style="background:${cssVar(n)}"></span>${n}`, ref, use, copy(cssVar(n))]))).join('');
    return head('Foundations', 'Color', '롬앤의 색은 무채색 위에 브랜드 핑크 한 가지를 포인트로 사용합니다. 기본 색(Primitives)은 실제 값을 정의하고, 화면에는 역할별 색(Semantic)만 연결합니다.')
      + sec('Primitives', '실제 색 값 — 화면에 직접 쓰지 않습니다', `<div class="swatches">${sw}</div>`) + sec('Semantic', '역할별 색 — 코드 이름을 누르면 복사돼요', groups);
  },
  typography() {
    const rows = TYPES.map(([n, cls, fs, w, lh, use]) => `<div class="type-row"><div class="t-${cls}" style="color:var(--color-text-primary)">${cls.startsWith('display') ? 'Find your color' : '롬앤 글래스팅 컬러 글로스'}</div><div class="type-row__meta"><b>${n}</b>${fs}px · ${w} · ${lh}<br>${use}</div></div>`).join('');
    return head('Foundations', 'Typography', '한글과 본문은 Wanted Sans, 영문 강조는 Arial을 씁니다. 텍스트 스타일 17개로 모든 글자를 표현합니다.')
      + sec('Typeface', '', table(['역할', '글꼴', '굵기', '토큰'], [['Primary', '<span style="font-family:var(--font-primary)">Wanted Sans</span>', 'Regular · Medium · SemiBold · Bold', 'font/primary'], ['Accent', '<span style="font-family:var(--font-accent)">Arial</span>', 'Regular · Bold', 'font/accent']]))
      + sec('Type Scale', 'heading · title · body · label · accent', rows)
      + sec('Rules', '', `<div class="guide"><div class="guide__box do"><h4>Do</h4><ul><li>버튼 · 한 줄 UI 글자는 label(120%), 여러 줄 본문은 body(140%)</li><li>옵션 글자는 13(label/sm)으로 통일</li></ul></div><div class="guide__box dont"><h4>Don't</h4><ul><li>스타일 밖의 크기 · 굵기 만들지 않기</li><li>영문 강조 외에 Arial 쓰지 않기</li></ul></div></div>`);
  },
  'spacing-radius'() {
    const sp = [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80].map(v => [`space/${v}`, `${v}px`, `<div class="bar" style="width:${Math.max(v, 1)}px"></div>`, copy(`var(--space-${v})`)]);
    const sc = [['section/sm', 100, '이어지는 구역 · 마지막 콘텐츠 → 푸터'], ['section/md', 240, '메인 구역 사이'], ['section/lg', 280, '메인 첫 구역']].map(([n, v, u]) => [n, `${v}px`, u, copy(`var(--${n.replace('/', '-')})`)]);
    const rd = [['none', 0, '사진 · 카드'], ['xs', 1, 'Close Box'], ['sm', 2, '체크박스 · 검색창'], ['md', 4, '버튼 · 입력창 · 선택창'], ['full', 999, '원형']].map(([n, v, u]) => [`radius/${n}`, `${v}px`, `<div class="rbox" style="border-radius:${Math.min(v, 36)}px;width:48px;height:48px"></div>`, u]);
    return head('Foundations', 'Spacing & Radius', '모든 간격은 4의 배수입니다. 컴포넌트 안은 space, 메인 페이지 구역 사이는 section 값을 씁니다.')
      + sec('Spacing', '컴포넌트 간격', table(['이름', '값', '', '코드'], sp)) + sec('Section', '메인 페이지 구역 간격', table(['이름', '값', '쓰는 곳', '코드'], sc))
      + sec('Radius', '모서리', table(['이름', '값', '', '쓰는 곳'], rd))
      + sec('Line', '선은 두 가지만 씁니다', table(['종류', '값', '쓰는 곳'], [['라인 0.75', '0.75px stroke', '테두리 · 구분선 · 세로 구분'], ['사각형 1', '1px 면', '긴 구분선 · 리뷰 세로 바']]));
  },
  breakpoint() {
    const cols = n => `<div class="bp__row">${'<span></span>'.repeat(n)}</div>`;
    return head('Foundations', 'Breakpoint', '1920 데스크톱 화면을 기준으로 디자인했습니다. 콘텐츠 폭은 메인(1760)과 커머스(1420) 두 가지입니다.')
      + sec('Breakpoints', '', table(['기기', '범위', '디자인 폭', '좌우 여백'], [['Desktop', '1280px 이상', '1920', '80 (커머스 250)'], ['Tablet', '600 – 1279px', '600', '40'], ['Phone', '0 – 599px', '390', '20']]))
      + sec('Container', '', table(['이름', '폭', '쓰는 곳', '코드'], [['container/wide', '1760', '메인 · 쇼핑 · 상세', copy('var(--container-wide)')], ['container/commerce', '1420', '장바구니 · 주문서 · 마이페이지', copy('var(--container-commerce)')], ['container/form', '440', '로그인 폼', copy('var(--container-form)')]]))
      + sec('Grid', '12칸 그리드', `<div class="bp"><div><p class="sub">Wide · 12 col · gutter 40 · margin 80</p>${cols(12)}</div><div><p class="sub">Commerce · 12 col · column 100 · gutter 20</p>${cols(12)}</div></div>`);
  },
  iconography() {
    const ctrl = `<div class="controls"><div class="seg" data-seg="style">${[['open', 'Line Open'], ['closed', 'Line Closed'], ['fill', 'Fill'], ['duo', 'Duotone']].map(([v, l], i) => `<button data-v="${v}" class="${i === 0 ? 'is-on' : ''}">${l}</button>`).join('')}</div><div class="seg" data-seg="size">${[24, 20, 16].map((v, i) => `<button data-v="${v}" class="${i === 0 ? 'is-on' : ''}">${v}</button>`).join('')}</div></div>`;
    return head('Foundations', 'Iconography', "롬앤 로고 '&'의 위쪽 고리처럼 한 곳이 열린 라인 아이콘입니다. 열린 자리는 고객이 채울 때 완성되는 '이음'을 뜻하며, 선택 시 열린 라인이 닫힌 면(Fill)으로 채워집니다.")
      + sec('Icon Set', '17종 — 스타일과 크기를 바꿔 보세요', ctrl + `<div class="icon-grid" id="icon-grid"></div>`)
      + sec('Anatomy', '', table(['항목', '값'], [['Grid', '24 × 24'], ['Stroke', '1.5px (Size 16 = 1.25px)'], ['Taper', '끝으로 갈수록 1.5 → 1.0px 직선으로 가늘어짐'], ['Cap · Join', '끝은 평평하게, 꺾임은 날카롭게'], ['Open gap', '열린 자리 = 빠진 선 길이 2.5px']]))
      + sec('Text pairing', '글자와 함께 쓸 때 아이콘 · 괄호 크기', table(['글자', '아이콘', '괄호', '예시'], [['13 · 14px', '16', '12', '수량 − 1 +, 도움돼요, 주문상세 ( → )'], ['15 · 16px', '20', '16', '구매하기 ( → ), 리뷰 더보기, 내 정보 ⌄'], ['18px 이상', '24', '–', '[필수] 컬러 선택 ⌄, 평점 ★']]));
  },
  graphics() {
    const sizes = [['xs', 'XS', 12, '글자 13 · 14와 함께', '4'], ['s', 'S', 16, '글자 15 · 16과 함께 (탭 · 페이지 · 링크)', '4'], ['m', 'M', 48, '타이틀 괄호', '16'], ['l', 'L', 80, '배너 화살표 · 로그인 인사', '40'], ['xl', 'XL', 104, '큰 배너', '40'], ['xxl', 'XXL', 152, '메인 키비주얼', '80']];
    return head('Foundations', 'Graphics', "롬앤 로고 '&'의 열린 곡선에서 가져온 괄호입니다. 선택 · 현재 위치 · 링크를 괄호로 감싸는 것이 롬앤 화면의 시그니처입니다.")
      + sec('Bracket', '높이는 4의 배수 · 폭 = 높이 × 0.39', `<div class="samples" style="align-items:flex-end">${sizes.map(([k, n, h]) => `<div class="sample" style="align-items:center"><span style="display:flex;gap:8px;color:var(--color-text-primary)">${B(k, 'l')}${B(k, 'r')}</span><span class="sample__name">${n} · ${h}</span></div>`).join('')}</div>`)
      + sec('Usage', '', table(['크기', '높이', '쓰는 곳', '괄호–내용 간격'], sizes.map(([, n, h, u, g]) => [n, `${h}px`, u, g])))
      + sec('In use', '', `<div class="samples"><div class="sample">${C.tab({ state: 'selected' })}<span class="sample__desc">선택된 탭</span></div><div class="sample">${C.page({ state: 'current' })}<span class="sample__desc">현재 페이지</span></div><div class="sample">${C.link({})}<span class="sample__desc">링크</span></div></div>`);
  },
  'design-token'() {
    const rows = [];
    COLORS.primitives.forEach(([n, h]) => rows.push([n, h, copy(prim(n)), 'Primitive']));
    Object.values(COLORS.semantic).flat().forEach(([n, ref]) => { if (!rows.find(r => r[0] === n)) rows.push([n, `→ ${ref}`, copy(cssVar(n)), 'Semantic']); });
    return head('Foundations', 'Design Token', '디자인 결정을 이름 붙인 값(변수)으로 저장합니다. Primitives를 Semantic이 참조하고, 컴포넌트와 화면은 Semantic만 씁니다. Figma 변수 이름이 그대로 CSS 변수가 됩니다.')
      + sec('Architecture', '', `<div class="cards"><div class="card"><h3>1 Primitives</h3><p>실제 값 · gray/900 = #111111</p></div><div class="card"><h3>2 Semantic</h3><p>역할 이름 · text/primary → gray/900</p></div><div class="card"><h3>3 Components</h3><p>Semantic만 연결 · Button = bg/brand</p></div></div>`)
      + sec('Naming', '', table(['규칙', '예시'], [['그룹/역할(/단계)', 'text/primary · bg/muted · border/default'], ['Figma 이름 = CSS 변수', 'text/primary → var(--color-text-primary)'], ['상태 값', 'text/error · opacity/disabled · opacity/hover']]))
      + sec('Color tokens', `${rows.length}개`, table(['이름', '값', '코드', '단계'], rows.map(r => [`<span class="sw" style="background:${r[3] === 'Primitive' ? prim(r[0]) : r[0].startsWith('opacity') ? 'var(--color-text-primary);opacity:.5' : cssVar(r[0])}"></span>${r[0]}`, r[1], r[2], r[3]])))
      + sec('Download', '이 사이트가 쓰는 토큰 파일', `<p class="page__intro"><a href="css/tokens.css" download>tokens.css 내려받기</a> — 변수 81개 + 텍스트 스타일 17개</p>`);
  }
};

function componentPage(c) {
  const samples = arr => `<div class="stage"><div class="samples">${arr.map(([n, d, f]) => `<div class="sample">${f()}<span class="sample__name">${n}</span>${d ? `<span class="sample__desc">${d}</span>` : ''}</div>`).join('')}</div></div>`;
  return head('Components', c.name, c.intro)
    + sec('Anatomy', '구성 요소', `<div class="anatomy"><div class="anatomy__fig"><div class="fig-inner" data-anatomy>${c.anatomy()}</div></div><ol class="parts">${c.parts.map(p => `<li>${p}</li>`).join('')}</ol></div>`)
    + (c.extra ? sec('Example', '', `${c.try ? `<p class="try">${c.try}</p>` : ''}<div class="stage">${c.extra()}</div>`) : '')
    + (c.types ? sec('Type', '종류와 쓰임', (c.try && !c.extra ? `<p class="try">${c.try}</p>` : '') + samples(c.types)) : '')
    + (c.sizes ? sec('Size', '', samples(c.sizes)) : '')
    + (c.states ? sec('State', '상태', (c.try && !c.extra && !c.types ? `<p class="try">${c.try}</p>` : '') + samples(c.states)) : '')
    + sec('Spec', '크기 · 간격 · 토큰', table(['항목', '값', '토큰 / 스타일'], c.spec.map(r => [r[0], r[1], `<span class="muted">${r[2]}</span>`])))
    + sec('Guideline', '사용 규칙', `<div class="guide"><div class="guide__box do"><h4>Do</h4><ul>${c.do.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="guide__box dont"><h4>Don't</h4><ul>${c.dont.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`);
}

/* ---------- Anatomy markers ---------- */
function drawMarkers(root) {
  root.querySelectorAll('.mk,.mk-line').forEach(n => n.remove());
  const fig = root; const fb = fig.getBoundingClientRect(); const seen = new Set();
  [...fig.querySelectorAll('[data-part]')].forEach(el => {
    const n = el.getAttribute('data-part'); if (seen.has(n)) return; seen.add(n);
    const b = el.getBoundingClientRect(); if (!b.width && !b.height) return;
    const above = Number(n) % 2 === 1; const cx = b.left - fb.left + b.width / 2;
    const mk = document.createElement('span'); mk.className = 'mk'; mk.textContent = n; mk.style.left = `${cx - 10}px`;
    const ln = document.createElement('span'); ln.className = 'mk-line'; ln.style.left = `${cx}px`;
    if (above) { mk.style.top = '-48px'; ln.style.top = '-28px'; ln.style.height = `${Math.max(b.top - fb.top + 28, 4)}px`; }
    else { const bottom = b.bottom - fb.top; mk.style.top = `${fb.height + 28}px`; ln.style.top = `${bottom}px`; ln.style.height = `${fb.height + 28 - bottom}px`; }
    fig.append(ln, mk);
  });
}

/* ---------- Fit wide components to the page width (visual zoom, real sizes kept) ---------- */
function fitWide() {
  const page = $('.page'); if (!page) return;
  const avail = page.clientWidth - 48;
  const targets = [...document.querySelectorAll('.fig-inner > *:first-child, .sample > *:first-child, .stage > *:first-child:not(.samples)')];
  targets.forEach(el => { el.style.zoom = ''; });
  targets.forEach(el => { const w = el.scrollWidth; if (w > avail) el.style.zoom = (avail / w).toFixed(3); });
}

/* ---------- Icon explorer ---------- */
function renderIcons() {
  const g = $('#icon-grid'); if (!g) return;
  const st = $('[data-seg="style"] .is-on').dataset.v, sz = +$('[data-seg="size"] .is-on').dataset.v;
  g.innerHTML = ICONS.map(n => `<div class="icon-cell">${I(n, sz, st)}<span>${n}</span></div>`).join('');
}

/* ---------- Router ---------- */
function nav(active) {
  return `<div class="nav__group"><div class="nav__title">Start</div><ul class="nav__list"><li><a href="#/" class="${active === 'overview' ? 'is-active' : ''}">Overview</a></li></ul></div>
  <div class="nav__group"><div class="nav__title">Foundations</div><ul class="nav__list">${FOUNDATIONS.map(([id, n]) => `<li><a href="#/foundations/${id}" class="${active === id ? 'is-active' : ''}">${n}</a></li>`).join('')}</ul></div>
  <div class="nav__group"><div class="nav__title">Components</div><ul class="nav__list">${COMPONENTS.map(c => `<li><a href="#/components/${c.id}" class="${active === c.id ? 'is-active' : ''}">${c.name}</a></li>`).join('')}</ul></div>`;
}
function route() {
  const [, kind, id] = location.hash.replace(/^#\/?/, '#/').split('/');
  let html, active;
  if (kind === 'foundations' && PAGES[id]) { html = PAGES[id](); active = id; }
  else if (kind === 'components' && COMPONENTS.find(c => c.id === id)) { const c = COMPONENTS.find(c => c.id === id); html = componentPage(c); active = id; }
  else { html = PAGES.overview(); active = 'overview'; }
  $('#page').innerHTML = html; $('#nav').innerHTML = nav(active);
  document.title = `${active === 'overview' ? 'Overview' : ($('.page__title') || {}).textContent} · rom&nd Design System`;
  document.body.classList.remove('nav-open'); window.scrollTo(0, 0);
  renderIcons();
  requestAnimationFrame(relayout);
}
function relayout() { fitWide(); document.querySelectorAll('[data-anatomy]').forEach(drawMarkers); }
window.addEventListener('hashchange', route);
window.addEventListener('resize', relayout);
window.addEventListener('load', relayout);
document.fonts && document.fonts.ready.then(relayout);

/* ---------- Interactions ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const menu = t.closest('.topbar__menu'); if (menu) { document.body.classList.toggle('nav-open'); return; }
  const cp = t.closest('[data-copy]'); if (cp) { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy); const o = cp.textContent; cp.textContent = '복사됨'; setTimeout(() => cp.textContent = o, 900); return; }
  const seg = t.closest('.seg button'); if (seg) { seg.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b === seg)); renderIcons(); return; }
  if (t.closest('[data-anatomy]')) { e.preventDefault(); return; }
  const sb = t.closest('.rd-select__btn'); if (sb && !sb.disabled) { const s = sb.parentNode; document.querySelectorAll('.rd-select.is-open').forEach(x => x !== s && x.classList.remove('is-open')); s.classList.toggle('is-open'); return; }
  const li = t.closest('.rd-select__list li'); if (li) { const s = li.closest('.rd-select'); s.querySelector('.rd-select__btn span').textContent = li.textContent; s.classList.remove('is-open'); s.classList.add('is-selected'); return; }
  document.querySelectorAll('.rd-select.is-open').forEach(x => x.classList.remove('is-open'));
  const tab = t.closest('.rd-tab'); if (tab && tab.parentNode.classList.contains('rd-tabs')) { tab.parentNode.querySelectorAll('.rd-tab').forEach(x => x.classList.toggle('is-selected', x === tab)); return; }
  const f = t.closest('.rd-filter'); if (f && f.parentNode.classList.contains('rd-filters')) { f.parentNode.querySelectorAll('.rd-filter').forEach(x => x.classList.toggle('is-selected', x === f)); return; }
  const pg = t.closest('.rd-page'); if (pg && pg.parentNode.classList.contains('rd-pages')) { pg.parentNode.querySelectorAll('.rd-page').forEach(x => x.classList.toggle('is-current', x === pg)); return; }
  const sn = t.closest('.rd-sidenav button'); if (sn && sn.parentNode.children.length > 1) { sn.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('is-selected', x === sn)); return; }
  const st = t.closest('.rd-stepper button'); if (st && !st.disabled) { const w = st.parentNode, n = w.querySelector('.rd-stepper__n'); const v = Math.max(1, +n.textContent + +st.dataset.step); n.textContent = v; w.querySelector('[data-step="-1"]').disabled = v <= 1; return; }
  const wish = t.closest('.rd-card__wish'); if (wish) { const card = wish.closest('.rd-card'); const on = card.classList.toggle('is-wish'); wish.innerHTML = I('heart', 24, on ? 'fill' : 'open'); return; }
  const acc = t.closest('.rd-acc__head'); if (acc) { acc.parentNode.classList.toggle('is-open'); return; }
});

document.body.insertAdjacentHTML('afterbegin', '');
route();
