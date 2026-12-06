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
  color() {
    const sw = COLORS.primitives.map(([n, h]) => `<div><div class="swatch__chip" style="background:${prim(n)}"></div><div class="swatch__name">${n}</div><div class="swatch__hex">${h}</div></div>`).join('');
    const groups = Object.entries(COLORS.semantic).map(([g, rows]) => `<h3 class="sub">${g}</h3>` + table(['이름', '참조', '쓰는 곳', '코드'], rows.map(([n, ref, use]) => [
      n.startsWith('opacity') ? `<span class="sw" style="background:var(--color-text-primary);opacity:.5"></span>${n}` : `<span class="sw" style="background:${cssVar(n)}"></span>${n}`, ref, use, copy(cssVar(n))]))).join('');
    return head('Foundations', 'Color', '롬앤의 색은 무채색 위에 브랜드 핑크 한 가지를 포인트로 사용합니다. 기본 색(Primitives)은 실제 값을 정의하고, 화면에는 역할별 색(Semantic)만 연결합니다.')
      + sec('Primitives', '실제 색 값 — 화면에 직접 쓰지 않습니다', `<div class="swatches">${sw}</div>`) + sec('Semantic', '역할별 색 — 코드 이름을 누르면 복사돼요', groups);
  },
  typography() {
    const rows = TYPES.map(([n, cls, fs, w, lh, use]) => `<div class="type-row"><div class="t-${cls}" style="color:var(--color-text-primary)">${cls.startsWith('display') ? 'Find your color' : '좋아하는 색을 고르는 설렘, 롬앤'}</div><div class="type-row__meta"><b>${n}</b>${fs}px · ${w} · ${lh}<br>${use}</div></div>`).join('');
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
      + sec('Bracket', '높이는 4의 배수 · 폭 = 높이 × 0.4', `<div class="samples" style="align-items:flex-end">${sizes.map(([k, n, h]) => `<div class="sample" style="align-items:center"><span style="display:flex;gap:8px;color:var(--color-text-primary)">${B(k, 'l')}${B(k, 'r')}</span><span class="sample__name">${n} · ${h}</span></div>`).join('')}</div>`)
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
  const samples = arr => `<div class="stage"><div class="samples"${c.gap ? ` style="row-gap:${c.gap}px"` : ''}>${arr.map(([n, d, f]) => `<div class="sample">${f()}<span class="sample__name">${n}</span>${d ? `<span class="sample__desc">${d}</span>` : ''}</div>`).join('')}</div></div>`;
  return head('Components', c.name, c.intro)
    + sec('Anatomy', '구성 요소', `<div class="anatomy"><div class="anatomy__fig"><div class="fig-inner" data-anatomy>${c.anatomy()}</div></div><ol class="parts">${c.parts.map(p => `<li>${p}</li>`).join('')}</ol></div>`)
    + (c.extra ? sec('Example', '예시', `${c.try ? `<p class="try">${c.try}</p>` : ''}<div class="stage">${c.extra()}</div>`) : '')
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
    let b = el.getBoundingClientRect(); if (!b.width && !b.height) return;
    if (el.tagName === 'INPUT') { const cs = getComputedStyle(el); const cv = drawMarkers.cv || (drawMarkers.cv = document.createElement('canvas').getContext('2d')); cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const z = b.width / el.offsetWidth || 1; const w = cv.measureText(el.value || el.placeholder || '').width * z; b = { left: b.left, right: b.left + w, top: b.top, bottom: b.bottom, width: w, height: b.height }; }
    const side = el.dataset.mk || ''; const L = 16;
    if (side && side !== 'below' && side !== 'tl') {
      const mk = document.createElement('span'); mk.className = 'mk'; mk.textContent = n;
      const ln = document.createElement('span'); ln.className = 'mk-line';
      const cx = Math.round(b.left - fb.left + b.width / 2), cy = Math.round(b.top - fb.top + b.height / 2);
      if (side === 't') { const top = b.top - fb.top; ln.style.cssText = `left:${cx}px;top:${top - L}px;height:${L}px`; mk.style.cssText = `left:${cx - 10}px;top:${top - L - 20}px`; }
      else if (side === 'b') { const bot = b.bottom - fb.top; ln.style.cssText = `left:${cx}px;top:${bot}px;height:${L}px`; mk.style.cssText = `left:${cx - 10}px;top:${bot + L}px`; }
      else if (side === 'r') { const rx = Math.round(b.right - fb.left); ln.style.cssText = `left:${rx}px;top:${cy}px;width:${L}px;height:1px`; mk.style.cssText = `left:${rx + L}px;top:${cy - 10}px`; }
      else if (side === 'l') { const lx = Math.round(b.left - fb.left); ln.style.cssText = `left:${lx - L}px;top:${cy}px;width:${L}px;height:1px`; mk.style.cssText = `left:${lx - L - 20}px;top:${cy - 10}px`; }
      fig.append(ln, mk); return;
    }
    const above = side === 'below' ? false : side === 'tl' ? true : Number(n) % 2 === 1; const cx = side === 'tl' ? b.left - fb.left + 24 : b.left - fb.left + b.width / 2;
    const mk = document.createElement('span'); mk.className = 'mk'; mk.textContent = n; mk.style.left = `${cx - 10}px`;
    const ln = document.createElement('span'); ln.className = 'mk-line'; ln.style.left = `${Math.round(cx)}px`;
    if (above) { mk.style.top = '-48px'; ln.style.top = '-28px'; ln.style.height = `${Math.max(b.top - fb.top + 28, 4)}px`; }
    else { const bottom = b.bottom - fb.top; mk.style.top = `${fb.height + 28}px`; ln.style.top = `${bottom}px`; ln.style.height = `${fb.height + 28 - bottom}px`; }
    fig.append(ln, mk);
  });
}

/* ---------- Fit wide components to the page width (visual zoom, real sizes kept) ---------- */
function fitWide() {
  const page = $('.page'); if (!page) return;
  const avail = page.clientWidth - 72;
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

/* ---------- Index pages (Gmarket-style overview · foundations · components) ---------- */
const sz = (html, v) => html.replace(/--(s|h):\d+px/, m => `${m.split(':')[0]}:${v}px`);
const wrap = (html, css) => `<span style="display:inline-flex;${css}">${html}</span>`;
const FDESC = {
  color: '무채색 위에 브랜드 핑크 한 가지를 포인트로 쓰는 색 체계입니다.',
  typography: 'Wanted Sans와 Arial, 텍스트 스타일 17개로 모든 글자를 표현합니다.',
  'spacing-radius': '4의 배수 간격과 5단계 모서리로 화면의 리듬을 맞춥니다.',
  breakpoint: '1920 데스크톱 기준의 화면 폭 · 컨테이너 · 그리드입니다.',
  iconography: "로고 '&'처럼 한 곳이 열린 라인 아이콘 17종입니다.",
  graphics: "로고 '&'의 곡선에서 가져온 롬앤 시그니처 괄호입니다.",
  'design-token': 'Figma 변수 81개를 그대로 옮긴 CSS 변수입니다.'
};
const SV = (d, extra = '') => `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
const FICON = {
  color: SV('<circle cx="13" cy="14" r="7"/><circle cx="23" cy="14" r="7"/><circle cx="18" cy="23" r="7" fill="currentColor" fill-opacity=".35"/>'),
  typography: `<span style="font:700 26px/1 var(--font-accent);letter-spacing:-.02em">Aa</span>`,
  'spacing-radius': SV('<rect x="5" y="9" width="10" height="18" rx="2"/><rect x="21" y="9" width="10" height="18" rx="2"/><path d="M15 18h6M17 16l-2 2 2 2M19 16l2 2-2 2"/>'),
  breakpoint: SV('<rect x="4" y="7" width="22" height="15" rx="2"/><path d="M11 27h8M15 22v5"/><rect x="25" y="13" width="8" height="15" rx="1.5" fill="var(--color-bg-brand)"/>'),
  iconography: sz(I('heart', 24), 34),
  graphics: `<span style="display:flex;gap:10px;align-items:center">${sz(B('m', 'l'), 34)}${sz(B('m', 'r'), 34)}</span>`,
  'design-token': SV('<path d="M13 7c-3 0-4 1-4 4v3c0 2-1 3-3 4 2 1 3 2 3 4v3c0 3 1 4 4 4M23 7c3 0 4 1 4 4v3c0 2 1 3 3 4-2 1-3 2-3 4v3c0 3-1 4-4 4"/><circle cx="18" cy="18" r="1.6" fill="currentColor"/>')
};
const bar = (w, c = '') => `<i class="il-bar ${c}" style="width:${w}px"></i>`;
const ILL = {
  button: () => `<div class="il-col" style="width:200px"><div class="il-panel" style="background:var(--color-bg-brand);height:40px;display:grid;place-items:center">${bar(64, 'w')}</div><div class="il-panel" style="height:40px;display:grid;place-items:center;box-shadow:inset 0 0 0 .75px var(--d)">${bar(64)}</div></div>`,
  'text-field': () => `<div class="il-col" style="width:220px">${bar(40, 'd')}<div class="il-panel" style="background:#fff;height:44px;display:flex;align-items:center;gap:4px;padding:0 14px;box-shadow:inset 0 0 0 .75px var(--k)">${bar(70, 'k')}<i style="width:1.5px;height:16px;background:var(--color-bg-brand)"></i></div>${bar(110, 'pk')}</div>`,
  select: () => `<div class="il-col" style="width:220px"><div class="il-panel" style="height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;box-shadow:inset 0 0 0 .75px var(--d)">${bar(90, 'k')}${I('chevron-up', 16)}</div><div class="il-panel" style="padding:10px 14px;display:flex;flex-direction:column;gap:12px">${bar(110, 'd')}${bar(80)}${bar(96)}</div></div>`,
  search: () => `<div class="il-panel" style="width:230px;height:44px;display:flex;align-items:center;gap:10px;padding:0 14px">${I('search', 20)}<i style="width:.75px;height:16px;background:var(--b)"></i>${bar(110)}</div>`,
  checkbox: () => `<div class="il-col" style="gap:14px">${[1, 0, 0].map(on => `<div class="il-row">${on ? `<span class="il-box" style="background:var(--k);border-color:var(--k);color:#fff;display:grid;place-items:center">${sz(I('check', 16), 12)}</span>` : '<span class="il-box"></span>'}${bar(on ? 120 : 100, on ? 'k' : '')}</div>`).join('')}</div>`,
  radio: () => `<div class="il-col" style="gap:14px">${[1, 0, 0].map(on => `<div class="il-row"><span class="il-dot" style="${on ? 'border-color:var(--k);display:grid;place-items:center' : ''}">${on ? '<i style="width:6px;height:6px;border-radius:50%;background:var(--k)"></i>' : ''}</span>${bar(on ? 110 : 90, on ? 'k' : '')}</div>`).join('')}</div>`,
  stepper: () => `<div class="il-panel" style="display:flex;align-items:center;gap:22px;padding:12px 18px;box-shadow:inset 0 0 0 .75px var(--b)"><span style="color:var(--d)">${I('minus', 20)}</span><b style="font:500 18px/1 var(--font-primary)">1</b>${I('plus', 20)}</div>`,
  tab: () => `<div class="il-row" style="gap:18px">${bar(40)}${bar(36)}<span class="il-row pk" style="gap:6px">${B('s', 'l')}${bar(38, 'pk')}${B('s', 'r')}</span>${bar(40)}</div>`,
  'select-button': () => `<div class="il-row" style="gap:8px">${[0, 1, 0].map(on => `<span class="il-panel" style="padding:12px 16px;box-shadow:inset 0 0 0 ${on ? '1px var(--k)' : '.75px var(--b)'}">${bar(42, on ? 'k' : '')}</span>`).join('')}</div>`,
  pagination: () => `<div class="il-row" style="gap:20px;font:400 18px/1 var(--font-primary)"><span style="color:var(--d)">${wrap(I('chevron-right', 16), 'transform:rotate(180deg)')}</span><span class="il-row" style="gap:6px">${B('s', 'l')}1${B('s', 'r')}</span><span style="color:var(--d)">2</span><span style="color:var(--d)">3</span>${I('chevron-right', 16)}</div>`,
  link: () => `<div class="il-row" style="gap:8px">${bar(80, 'k')}${B('s', 'l')}${I('arrow-right', 16)}${B('s', 'r')}</div>`,
  'rating-price': () => `<div class="il-col" style="gap:12px"><span class="il-row" style="gap:2px">${I('star', 20, 'fill').repeat(5)}</span><span class="il-row" style="gap:8px"><b class="pk" style="font:600 18px/1 var(--font-primary)">10%</b>${bar(70, 'k')}</span></div>`,
  'close-box': () => `<div class="il-panel" style="width:200px;padding:14px;display:flex;justify-content:space-between;align-items:flex-start"><div class="il-col">${bar(100, 'd')}${bar(70)}</div><span style="width:18px;height:18px;border-radius:1px;background:var(--b);display:grid;place-items:center;color:#fff">${sz(I('close', 16), 12)}</span></div>`,
  step: () => `<div class="il-row" style="gap:0">${[1, 0, 0].map((on, i) => `${i ? '<i style="width:40px;height:.75px;background:var(--b)"></i>' : ''}<span style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:500 14px/1 var(--font-primary);${on ? 'background:var(--k);color:#fff' : 'background:#fff;color:var(--d)'}">${i + 1}</span>`).join('')}</div>`,
  navigation: () => `<div class="il-col" style="gap:14px;width:140px">${bar(60, 'd')}<span class="il-row" style="gap:6px">${B('xs', 'l')}${bar(64, 'k')}${B('xs', 'r')}</span>${bar(76)}${bar(56)}${bar(70)}</div>`,
  card: () => `<div class="il-col" style="width:118px;gap:8px"><div class="il-img" style="height:120px;position:relative;background:#fff"><span style="position:absolute;top:8px;right:8px">${I('heart', 16)}</span><i style="width:26px;height:70px;border-radius:3px;background:var(--color-bg-brand);opacity:.55"></i></div>${bar(100, 'd')}<span class="il-row" style="gap:6px">${bar(22, 'pk')}${bar(50, 'k')}</span></div>`,
  'item-tile': () => `<div class="il-img" style="width:240px;height:128px;background:var(--d);position:relative;display:block"><span class="il-row" style="position:absolute;right:12px;bottom:12px;gap:5px;color:#fff">${bar(54, 'w')}${B('xs', 'l')}${sz(I('arrow-right', 16), 12)}${B('xs', 'r')}</span></div>`,
  list: () => `<div class="il-col" style="gap:10px;width:220px">${[0, 1].map(() => `<div class="il-panel il-row" style="padding:10px;gap:12px"><span class="il-img" style="width:36px;height:46px"></span><span class="il-col" style="gap:8px">${bar(120, 'd')}${bar(70)}</span></div>`).join('')}</div>`,
  review: () => `<div class="il-panel il-col" style="padding:14px;width:220px;gap:10px"><span class="il-row" style="gap:1px">${I('star', 16, 'fill').repeat(5)}</span>${bar(180, 'd')}${bar(140)}<span class="il-row" style="gap:6px;color:var(--d)">${I('thumb-up', 16)}${bar(30)}${I('thumb-down', 16)}${bar(30)}</span></div>`,
  accordion: () => `<div class="il-panel" style="width:220px;padding:4px 14px">${[0, 1, 2].map(i => `<div class="il-row" style="justify-content:space-between;height:38px;${i ? 'border-top:.75px solid var(--b)' : ''}">${bar(90, i ? '' : 'd')}<span style="color:var(--d)">${I('chevron-down', 16)}</span></div>`).join('')}</div>`,
  table: () => `<div class="il-panel" style="width:230px;padding:4px 0">${[0, 1, 2].map(i => `<div class="il-row" style="gap:0;height:34px;${i ? 'border-top:.75px solid var(--b)' : ''}"><span style="width:76px;padding-left:12px">${bar(40, i ? '' : 'd')}</span><span style="padding-left:12px">${bar(i ? 100 : 70, i ? '' : 'd')}</span></div>`).join('')}</div>`,
  'payment-panel': () => `<div class="il-panel il-col" style="padding:16px;width:180px;gap:12px"><span class="il-row" style="justify-content:space-between">${bar(48)}${bar(40, 'd')}</span><span class="il-row" style="justify-content:space-between">${bar(40)}${bar(34, 'd')}</span><i class="il-line"></i><span class="il-row" style="justify-content:space-between">${bar(36, 'k')}${bar(54, 'pk')}</span><span style="height:32px;border-radius:4px;background:var(--color-bg-brand);display:grid;place-items:center">${bar(50, 'w')}</span></div>`,
  'top-navigation': () => `<div class="il-panel" style="width:250px;height:48px;display:flex;align-items:center;justify-content:space-between;padding:0 14px"><i class="logo-mark" style="width:56px;height:12px;color:var(--k)"></i><span class="il-row" style="gap:10px">${bar(18)}${bar(18)}${bar(18)}</span><span class="il-row" style="gap:8px">${I('search', 16)}${I('user', 16)}${I('cart', 16)}</span></div>`,
  footer: () => `<div class="il-panel il-col" style="width:240px;padding:16px;gap:14px;background:#fff"><span class="il-row" style="gap:6px">${bar(70, 'k')}${bar(46, 'pk')}</span><span class="il-row" style="gap:18px;align-items:flex-start">${[0, 1, 2].map(() => `<span class="il-col" style="gap:7px">${bar(36, 'd')}${bar(30)}${bar(26)}</span>`).join('')}</span><i class="il-line"></i>${bar(120)}</div>`
};
const tile = ({ href, art, name, en, desc, cls = '', ext = false }) => `<a class="tile ${cls}" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}><div class="tile__art">${art}</div><h3 class="tile__name">${name}${ext ? `<span class="tile__ext">${wrap(I('arrow-right', 16), 'transform:rotate(-45deg)')}</span>` : ''}</h3>${en ? `<p class="tile__en">${en}</p>` : ''}${desc ? `<p class="tile__desc">${desc}</p>` : ''}</a>`;
const ART = {
  website: `<div style="position:absolute;inset:0;background:var(--gray-900)"></div><div class="art-win" style="left:12%;right:12%;top:14%;bottom:-6%"><div class="art-win__bar"><i></i><i></i><i></i></div><div style="position:relative;height:100%;background:url(assets/images/tile.jpg) center 20%/cover"><i class="logo-mark" style="position:absolute;left:50%;top:14px;transform:translateX(-50%);width:64px;height:13px;color:#fff"></i></div></div>`,
  foundations: `<div style="position:absolute;inset:0;background:var(--color-bg-brand)"></div><div class="art-win" style="left:10%;top:16%;width:46%;bottom:16%;padding:16px;display:flex;flex-direction:column;justify-content:space-between"><span style="font:700 46px/1 var(--font-accent);letter-spacing:-.03em">Aa</span><span style="display:flex;gap:6px">${['--gray-900', '--gray-600', '--gray-200', '--pink-500'].map(v => `<i style="width:22px;height:22px;border-radius:50%;background:var(${v})"></i>`).join('')}</span></div><div style="position:absolute;right:10%;top:22%;bottom:22%;display:flex;gap:16px;align-items:center;color:#fff">${sz(B('l', 'l'), 96)}${sz(B('l', 'r'), 96)}</div>`,
  components: `<div style="position:absolute;inset:0;background:var(--color-bg-muted)"></div><div style="position:absolute;inset:0;display:grid;place-items:center"><div class="il" style="--z:.92;flex-direction:row;align-items:flex-start;gap:14px">${ILL.card()}<div class="il-col" style="gap:10px;width:150px"><div class="il-panel" style="height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 10px">${bar(60, 'k')}${I('chevron-down', 16)}</div><div class="il-panel" style="background:var(--color-bg-brand);height:34px;display:grid;place-items:center">${bar(50, 'w')}</div><span class="il-row pk" style="gap:5px;margin-top:6px">${B('s', 'l')}${bar(30, 'pk')}${B('s', 'r')}${bar(26)}${bar(26)}</span></div></div></div>`
};
Object.assign(PAGES, {
  overview() {
    const art = `<div class="hero__art"><div class="art-win" style="left:4%;top:0;width:64%;height:78%"><div class="art-win__bar"><i></i><i></i><i></i></div><div style="display:flex;gap:12px;padding:14px"><div style="width:42%;aspect-ratio:3/4;background:#fff url(assets/images/product.jpg) center/cover;border-radius:2px"></div><div style="flex:1;display:flex;flex-direction:column;gap:10px"><span class="il-row" style="gap:5px;color:var(--color-text-brand)">${B('xs', 'l')}<b style="font:600 13px/1 var(--font-primary)">LIP</b>${B('xs', 'r')}</span><i class="il-bar" style="width:90%;background:var(--gray-200)"></i><i class="il-bar" style="width:60%;background:var(--gray-200)"></i><span style="font:600 14px/1 var(--font-primary)"><span style="color:var(--color-text-brand)">10%</span> 9,900원</span><span style="margin-top:auto;height:30px;border-radius:4px;background:var(--gray-900)"></span></div></div></div><span class="art-aa" style="right:4%;top:-6px">Aa</span><div class="art-sw" style="right:8%;top:110px"><i style="background:var(--gray-900)"></i><i style="background:var(--gray-600)"></i><i style="background:var(--gray-200)"></i><i style="background:#fff"></i></div><span class="art-chip" style="right:2%;bottom:6%">${wrap(I('heart', 16, 'fill'), 'color:var(--color-icon-brand)')} 207</span><span class="art-chip" style="left:0;bottom:0">구매하기 <span style="display:flex;gap:3px;align-items:center">${B('xs', 'l')}${sz(I('arrow-right', 16), 12)}${B('xs', 'r')}</span></span></div>`;
    return `<section class="hero"><div><h1 class="hero__title">rom&amp;nd<br>Design System</h1><p class="hero__desc">롬앤 웹사이트 리디자인을 위한 디자인 시스템입니다.<br>Figma의 변수 · 스타일 · 컴포넌트를 그대로 코드로 옮겼습니다.</p></div>${art}</section>`
      + `<div class="tiles">${tile({ href: '../index.html', art: ART.website, name: '롬앤 웹사이트', en: 'rom&amp;nd Website', ext: true })}${tile({ href: '#/foundations', art: ART.foundations, name: '파운데이션', en: 'Foundations' })}${tile({ href: '#/components', art: ART.components, name: '컴포넌트', en: 'Components' })}</div>`;
  },
  foundations() {
    return `<section class="idx-head"><h1>Foundations</h1><p>파운데이션은 롬앤 화면을 일관되게 만드는 가장 기본적인 시각 요소입니다.</p><p>색 · 글자 · 간격 · 아이콘 · 괄호를 정하고, 모든 컴포넌트가 이 값을 함께 씁니다.</p></section>`
      + `<div class="tiles">${FOUNDATIONS.map(([id, n]) => `<a class="fcard" href="#/foundations/${id}"><span class="fcard__icon">${FICON[id]}</span><h3>${n}</h3><p>${FDESC[id]}</p></a>`).join('')}</div>`;
  },
  components() {
    return `<section class="idx-head"><h1>Components</h1><p>컴포넌트는 디자인 시스템의 재사용 가능한 구성 요소입니다.</p><p>${COMPONENTS.length}개 컴포넌트 모두 실제 코드로 만들어 눌러 볼 수 있어요.</p></section>`
      + `<div class="tiles">${COMPONENTS.map(c => tile({ href: `#/components/${c.id}`, cls: 'ccard', art: ILL[c.id] ? `<div class="il">${ILL[c.id]()}</div>` : '', name: c.name, desc: c.intro[0] })).join('')}</div>`;
  }
});

/* ---------- Router ---------- */
const NAV_OPEN = new Set();
function nav(group, active) {
  const caret = `<button class="nav__caret" data-toggle aria-label="펼치기">${I('chevron-down', 16)}</button>`;
  const grp = (key, label, href, items) => `<div class="nav__group${NAV_OPEN.has(key) ? ' is-open' : ''}" data-group="${key}"><a class="nav__head${group === key && !active ? ' is-current' : ''}" href="${href}">${caret}${label}</a><ul class="nav__list">${items}</ul></div>`;
  const li = (href, label, on, ext) => `<li><a href="${href}" class="${on ? 'is-active' : ''}"${ext ? ' target="_blank" rel="noopener"' : ''}>${label}${ext ? wrap(I('arrow-right', 16), 'transform:rotate(-45deg)') : ''}</a></li>`;
  return grp('overview', 'Overview', '#/', li('#/', 'Introduction', group === 'overview') + li('../index.html', 'rom&amp;nd Website', false, true))
    + grp('foundations', 'Foundations', '#/foundations', FOUNDATIONS.map(([id, n]) => li(`#/foundations/${id}`, n, active === id)).join(''))
    + grp('components', 'Components', '#/components', COMPONENTS.map(c => li(`#/components/${c.id}`, c.name, active === c.id)).join(''));
}
function route() {
  const [, kind, id] = location.hash.replace(/^#\/?/, '#/').split('/');
  let html, group, active = '', crumb;
  if (kind === 'foundations' && PAGES[id] && FOUNDATIONS.find(f => f[0] === id)) { html = PAGES[id](); group = 'foundations'; active = id; }
  else if (kind === 'foundations') { html = PAGES.foundations(); group = 'foundations'; }
  else if (kind === 'components' && COMPONENTS.find(c => c.id === id)) { html = componentPage(COMPONENTS.find(c => c.id === id)); group = 'components'; active = id; }
  else if (kind === 'components') { html = PAGES.components(); group = 'components'; }
  else { html = PAGES.overview(); group = 'overview'; }
  NAV_OPEN.add(group);
  $('#page').innerHTML = html; $('#nav').innerHTML = nav(group, active); applySearch();
  const g = { overview: 'Overview', foundations: 'Foundations', components: 'Components' }[group];
  const title = active ? ($('.page__title') || {}).textContent : '';
  $('#crumb').textContent = title ? `${g} / ${title}` : g;
  document.title = `${title || g} · rom&nd Design System`;
  document.body.classList.remove('nav-open'); window.scrollTo(0, 0);
  renderIcons();
  requestAnimationFrame(relayout);
}
function applySearch() {
  const q = ($('#nav-search').value || '').trim().toLowerCase(); const nv = $('#nav');
  nv.classList.toggle('is-searching', !!q); let any = false;
  nv.querySelectorAll('.nav__group').forEach(g => { let hit = 0; g.querySelectorAll('.nav__list li').forEach(li => { const ok = !q || li.textContent.toLowerCase().includes(q); li.style.display = ok ? '' : 'none'; hit += ok; }); g.style.display = !q || hit ? '' : 'none'; any = any || hit; });
  const e = nv.querySelector('.nav__empty'); if (e) e.remove();
  if (q && !any) nv.insertAdjacentHTML('beforeend', '<p class="nav__empty">검색 결과가 없어요.</p>');
}
$('#nav-search').addEventListener('input', applySearch);
$('#nav').addEventListener('click', e => {
  const tg = e.target.closest('[data-toggle]'); if (!tg) return;
  e.preventDefault(); e.stopPropagation();
  const g = tg.closest('.nav__group'); const k = g.dataset.group;
  g.classList.toggle('is-open') ? NAV_OPEN.add(k) : NAV_OPEN.delete(k);
});
/* ---------- Align samples: same-row demos share one height so names/descriptions line up ---------- */
function wrapSamples() {
  document.querySelectorAll('.sample').forEach(s => {
    const f = s.firstElementChild; if (!f || f.classList.contains('sample__demo')) return;
    const d = document.createElement('div'); d.className = 'sample__demo'; s.insertBefore(d, f); d.appendChild(f);
  });
}
function alignSamples() {
  document.querySelectorAll('.samples').forEach(box => {
    const demos = [...box.querySelectorAll(':scope > .sample > .sample__demo')]; demos.forEach(d => { d.style.minHeight = ''; });
    const rows = new Map(); demos.forEach(d => { const k = Math.round(d.parentNode.offsetTop); (rows.get(k) || rows.set(k, []).get(k)).push(d); });
    rows.forEach(ds => { const h = Math.max(...ds.map(d => d.getBoundingClientRect().height)); ds.forEach(d => { const z = parseFloat(d.style.zoom) || 1; d.style.minHeight = `${h / z}px`; }); });
  });
}
function relayout() { wrapSamples(); fitWide(); alignSamples(); document.querySelectorAll('[data-anatomy]').forEach(drawMarkers); }
window.addEventListener('hashchange', route);
window.addEventListener('resize', relayout);
window.addEventListener('load', relayout);
document.fonts && document.fonts.ready.then(relayout);

/* ---------- Interactions ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('.topbar__menu')) { document.body.classList.add('nav-open'); return; }
  if (t.closest('.sidebar__close') || t.closest('#scrim')) { document.body.classList.remove('nav-open'); return; }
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
  const wish = t.closest('.rd-card__wish'); if (wish && wish.classList.contains('is-locked')) return; if (wish) { const card = wish.closest('.rd-card'); const on = card.classList.toggle('is-wish'); wish.innerHTML = I('heart', 24, on ? 'fill' : 'open'); return; }
  const rl = t.closest('.rd-radio'); if (rl) { const inp = rl.querySelector('input'); if (!inp.disabled && document.querySelectorAll(`input[type=radio][name="${inp.name}"]`).length === 1) { e.preventDefault(); inp.checked = !inp.checked; } return; }
  const acc = t.closest('.rd-acc__head'); if (acc) { acc.parentNode.classList.toggle('is-open'); return; }
});

document.addEventListener('input', e => { const f = e.target.closest && e.target.closest('.rd-field, .rd-search'); if (f) f.classList.add('is-edited'); });
document.body.insertAdjacentHTML('afterbegin', '');
route();
