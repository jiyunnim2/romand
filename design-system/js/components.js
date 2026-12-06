/* rom&nd components as HTML builders. data-part="n" marks anatomy parts. */
const ICON_STYLES = { search:1, user:1, cart:1, heart:1, filter:1, star:1, 'thumb-up':1, 'thumb-down':1 };
const ICON_OPEN_ONLY = { check:1 };
function I(name, size = 24, style = 'open', attrs = '') {
  const map = { open: 'open', closed: 'closed', fill: 'fill', duo: 'duo' };
  let f = map[style] || 'open';
  if (!ICON_STYLES[name]) f = (ICON_OPEN_ONLY[name] && (f === 'open' || f === 'duo')) ? 'open' : 'closed';
  return `<i class="ic" ${attrs} style="--s:${size}px;--src:url(../assets/icons/${name}/${f}-${size}.svg)"></i>`;
}
const BR_H = { xs: 12, s: 16, m: 48, l: 80, xl: 104, xxl: 152 };
const BR_IN = {};
function B(size = 's', side = 'l', attrs = '') {
  const k = `${size}-${side}`;
  return `<i class="br" ${attrs} style="--h:${BR_H[size]}px;--src:url(../assets/brackets/${k}.svg)${BR_IN[k] ? `;--in:${BR_IN[k]}` : ''}"></i>`;
}
const IMG = { product: 'assets/images/product.jpg', tile: 'assets/images/tile.jpg', thumb: 'assets/images/cart-thumb.jpg' };

const C = {
  button({ style = 'brand', size = 'm', label = '버튼', state = '' } = {}) {
    const cls = state === 'hover' ? ' is-hover' : '';
    return `<button class="rd-btn rd-btn--${size} rd-btn--${style}${cls}" data-part="1" data-mk="tl" ${state === 'disabled' ? 'disabled' : ''}><span data-part="2">${label}</span></button>`;
  },
  field({ state = 'placeholder', value = '', ph = '아이디', msg = '아이디를 입력해 주세요.' } = {}) {
    const v = state === 'filled' || state === 'typing' || state === 'error' ? (value || '아이디') : '';
    const cls = { focus: ' is-focus', typing: ' is-focus', error: ' is-error', disabled: ' is-disabled' }[state] || '';
    return `<div class="rd-field${cls}"><label class="rd-field__box" data-part="1"><input data-part="2" data-mk="tl" placeholder="${ph}" value="${v}" ${state === 'disabled' ? 'disabled' : ''}>${state === 'focus' || state === 'typing' ? `<span class="rd-field__mirror" aria-hidden="true"><span>${v}</span><i class="rd-field__caret"></i></span>` : ''}</label>${state === 'error' ? `<span class="rd-field__msg" data-part="3" data-mk="b">${msg}</span>` : ''}</div>`;
  },
  select({ size = 'm', state = 'placeholder', text, options = ['일시불', '2개월', '3개월', '6개월'] } = {}) {
    const t = text || (state === 'placeholder' || state === 'disabled' ? '선택해 주세요.' : options[0]);
    const cls = (state === 'selected' ? ' is-selected' : '') + (state === 'focus' ? ' is-open is-selected' : '') + (state === 'disabled' ? ' is-disabled' : '');
    const ic = size === 'l' ? 24 : 16;
    return `<div class="rd-select rd-select--${size}${cls}"><button class="rd-select__btn" data-part="1" ${state === 'disabled' ? 'disabled' : ''}><span data-part="2">${t}</span>${I('chevron-down', ic, 'open', 'data-part="3"')}</button>
      <ul class="rd-select__list">${options.map(o => `<li>${o}</li>`).join('')}</ul></div>`;
  },
  dropdown({ size = 'm', label = '인기순' } = {}) {
    return `<button class="rd-dropdown rd-dropdown--${size}"><span>${label}</span>${I('chevron-down', size === 'm' ? 20 : 16)}</button>`;
  },
  search({ state = 'default', ph = '리뷰 키워드 검색하기' } = {}) {
    return `<label class="rd-search${state !== 'default' ? ' is-focus' : ''}" data-part="1">${I('search', 20, 'open', 'data-part="2"')}<span class="rd-search__div" data-part="3"></span><span class="rd-search__in"><input data-part="4" placeholder="${ph}" value="${state === 'typing' ? ph : ''}">${state !== 'default' ? `<span class="rd-field__mirror" aria-hidden="true"><span>${state === 'typing' ? ph : ''}</span><i class="rd-field__caret"></i></span>` : ''}</span></label>`;
  },
  check({ on = false, disabled = false, label = '[필수] 구매 조건 확인 및 결제 진행 동의' } = {}) {
    return `<label class="rd-check${disabled ? ' is-disabled' : ''}"><input type="checkbox" ${on ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span class="rd-check__box" data-part="1">${I('check', 16, 'open', 'data-part="2" style="--s:10px;--src:url(../assets/icons/check/open-16.svg)"')}</span><span class="rd-check__label" data-part="3">${label}</span></label>`;
  },
  radio({ on = false, disabled = false, label = '신용 및 체크카드', name = 'r' } = {}) {
    return `<label class="rd-radio${disabled ? ' is-disabled' : ''}"><input type="radio" name="${name}" ${on ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span class="rd-radio__ctl" data-part="1"><span class="rd-radio__dot" data-part="2"></span></span><span class="rd-radio__label" data-part="3">${label}</span></label>`;
  },
  stepper({ size = 'l', n = 1 } = {}) {
    const ic = size === 'l' ? 20 : 16;
    return `<div class="rd-stepper rd-stepper--${size}"><button data-step="-1" data-part="1" ${n <= 1 ? 'disabled' : ''}>${I('minus', ic)}</button><span class="rd-stepper__n" data-part="2">${n}</span><button data-step="1" data-part="3">${I('plus', ic)}</button></div>`;
  },
  tab({ label = 'LIP', state = 'default' } = {}) {
    const c = state === 'selected' ? ' is-selected' : state === 'hover' ? ' is-hover' : '';
    return `<button class="rd-tab${c}">${B('s', 'l', 'data-part="1"')}<span data-part="2">${label}</span>${B('s', 'r', 'data-part="3"')}</button>`;
  },
  tabs(items = ['Best', 'New', 'Face', 'Eye', 'LIP', 'ACCs', 'ONLY romMATE'], sel = 'LIP') {
    return `<div class="rd-tabs">${items.map(t => C.tab({ label: t, state: t === sel ? 'selected' : '' })).join('')}</div>`;
  },
  filter({ label = 'GLOW LIP', size = 'm', state = '' } = {}) {
    return `<button class="rd-filter rd-filter--${size}${state ? ' is-' + state : ''}" data-part="1">${label}</button>`;
  },
  filters(items, sel, size = 'm') { return `<div class="rd-filters">${items.map(t => C.filter({ label: t, size, state: t === sel ? 'selected' : '' })).join('')}</div>`; },
  page({ n = 1, state = '' } = {}) {
    return `<button class="rd-page${state ? ' is-' + state : ''}">${B('s', 'l', 'data-part="1"')}<span data-part="2">${n}</span>${B('s', 'r', 'data-part="3"')}</button>`;
  },
  pages(count = 3, cur = 1) { return `<div class="rd-pages">${Array.from({ length: count }, (_, i) => C.page({ n: i + 1, state: i + 1 === cur ? 'current' : '' })).join('')}</div>`; },
  link({ tone = 'dark', size = 'm', label = '구매하기', state = '' } = {}) {
    const bs = size === 'm' ? 's' : 'xs', ic = size === 'm' ? 20 : 16;
    return `<a class="rd-link rd-link--${tone} rd-link--${size}${state === 'hover' ? ' is-hover' : ''}" href="javascript:void(0)"><span data-part="1">${label}</span><span class="rd-link__arrow">${B(bs, 'l', 'data-part="2"')}${I('arrow-right', ic, 'open', 'data-part="3"')}${B(bs, 'r', 'data-part="4"')}</span></a>`;
  },
  rating() { return `<span class="rd-rating">${Array.from({ length: 5 }, () => I('star', 16, 'fill')).join('')}</span>`; },
  price({ dc = '24%', v = '9,900원' } = {}) { return `<span class="rd-price">${dc ? `<span class="rd-price__dc" data-part="1">${dc}</span>` : ''}<span class="rd-price__v" data-part="2">${v}</span></span>`; },
  closebox({ size = 'm' } = {}) { const s = size === 's' ? 10 : 16; return `<button class="rd-closebox rd-closebox--${size}" data-part="1" aria-label="삭제"><i class="ic" data-part="2" style="--s:${s}px;--src:url(../assets/icons/close/closed-16.svg)"></i></button>`; },
  step({ label = '3. 결제 수단', cur = false } = {}) { return `<span class="rd-step${cur ? ' is-current' : ''}" data-part="1">${label}</span>`; },
  steps() { return `<div class="rd-steps">${['1. 주문 정보', '2. 배송 정보', '3. 결제 수단'].map((s, i) => C.step({ label: s, cur: i === 2 })).join('')}</div>`; },
  sidenav(items = ['나의 주문', '나의 혜택', '나의 포인트', '최근 본 상품'], sel = '나의 주문', state = '') {
    return `<nav class="rd-sidenav">${items.map(t => `<button class="${t === sel ? 'is-selected' : ''}${state && t !== sel ? ' is-' + state : ''}" data-part="1">${t}</button>`).join('')}</nav>`;
  },
  card({ wish = false, lock = false, name = '[TOP 2] 롬앤 더 쥬시 래스팅 틴트', dc = '24%', v = '9,900원' } = {}) {
    return `<div class="rd-card${wish ? ' is-wish' : ''}"><div class="rd-card__thumb"><img class="rd-card__img" src="${IMG.product}" alt="" data-part="1" data-mk="l"><button class="rd-card__wish${lock ? ' is-locked' : ''}" aria-label="찜" data-part="2" data-mk="b">${I('heart', 24, wish ? 'fill' : 'open')}</button></div>
      <div class="rd-card__info"><span class="rd-card__name" data-part="3" data-mk="t">${name}</span><span data-part="4">${C.price({ dc, v })}</span></div></div>`;
  },
  tile({ hover = false } = {}) { return `<div class="rd-tile${hover ? ' is-hover' : ''}" data-part="1"><img src="${IMG.tile}" alt=""><span class="rd-tile__scrim" data-part="2"></span><span class="rd-tile__dim"></span><span class="rd-tile__hover"><img src="assets/images/paren102-l.svg" alt=""><img class="rd-tile__arrow" src="assets/images/arrow120.svg" alt=""><img class="rd-tile__paren-r" src="assets/images/paren102-r.svg" alt=""></span><span class="rd-tile__link" data-part="3" data-mk="below" style="position:absolute;right:20px;bottom:20px">${C.link({ tone: 'light', label: '제품 보러가기' }).replace(/ data-part="\d+"/g, '')}</span></div>`; },
  thead() { return `<div class="rd-thead"><div class="rd-thead__cols"><span>상품명</span><span>색상</span><span>수량</span><span>가격</span></div><div class="rd-divider"></div></div>`; },
  cartItem() {
    return `<div class="rd-cartitem"><div class="rd-cartitem__prod"><img src="${IMG.thumb}" alt="" data-part="1"><div class="rd-stack" data-part="2"><span class="rd-name">롬앤 베러 댄 치크</span><span class="rd-sub">Face - Blush</span></div></div>
      <div class="rd-cartitem__opt"><span class="rd-opt" data-part="3">W02 스트로베리 밀크</span></div><div class="rd-cartitem__qty"><span data-part="4">${C.stepper({ size: 'm', n: 1 })}</span></div>
      <div class="rd-cartitem__price"><span class="rd-amt" data-part="5">9,900원</span></div><button class="rd-remove" aria-label="삭제" data-part="6">${I('close', 16)}</button></div>`;
  },
  orderItem({ name = '롬앤 더 쥬시 래스팅 틴트', opt = '22 피치 피치 미', v = '9,400원' } = {}) {
    return `<div class="rd-orderitem"><div class="rd-orderitem__prod"><img src="${IMG.product}" alt=""><div class="rd-stack rd-stack--4"><span class="rd-name">${name}</span><span class="rd-opt rd-opt--muted">${opt}</span></div></div><span class="rd-amt">${v}</span></div>`;
  },
  history({ shipping = true } = {}) {
    const b = shipping ? [['outline', '배송 조회'], ['outline', '취소 요청']] : [['muted', '후기 작성'], ['muted', '교환 및 반품']];
    return `<div class="rd-history"><div class="rd-history__head"><div class="rd-history__meta"><span class="rd-history__date">2026.11.06</span><span class="rd-history__no">주문번호 20261106-01</span></div>${C.link({ tone: 'muted', size: 's', label: '주문상세' })}</div>
      <div class="rd-history__row"><div class="rd-history__item"><img src="${IMG.thumb}" alt=""><div class="rd-stack" style="gap:32px"><div class="rd-stack rd-stack--4"><span class="rd-name">롬앤 베러 댄 치크</span><span class="rd-opt rd-opt--muted">W02 스트로베리 밀크</span></div><span class="rd-amt">9,900원</span></div></div>
      <span class="rd-history__status${shipping ? ' is-shipping' : ''}">${shipping ? '배송중' : '배송완료'}</span><div class="rd-history__actions">${b.map(([s, l]) => C.button({ style: s, size: 'm', label: l })).join('')}</div></div></div>`;
  },
  review() {
    return `<div class="rd-review"><div class="rd-review__content"><span data-part="1" style="align-self:flex-start">${C.rating()}</span><div class="rd-review__body" data-part="2" data-mk="t"><span class="rd-review__text">롬앤 틴트 중에서 제일 마음에 들어요. 색도 맑고 촉촉해서 하루 종일 편하게 바를 수 있고, 각질 부각도 없어서 재구매 의사 있습니다.</span><span class="rd-opt rd-opt--muted">롬앤 글래스팅 컬러 글로스 - 01 피치 미</span></div>
      <div class="rd-review__actions" data-part="3" data-mk="b"><span>+2</span><span class="rd-review__act">${I('thumb-up', 16)}도움돼요</span><span class="rd-review__act">${I('thumb-down', 16)}도움안돼요</span><span class="rd-vline"></span><span>댓글 0</span></div></div>
      <div class="rd-review__author"><span class="rd-review__bar" data-part="4"></span><div class="rd-review__meta" data-part="5"><div class="rd-stack rd-stack--4"><span class="rd-review__user">jiy******</span><span class="rd-body-sm" style="font:400 14px/1.4 var(--font-primary);color:var(--color-text-secondary)">님의 리뷰입니다.</span></div><span class="rd-review__date">2026.09.16</span></div></div></div>`;
  },
  accordion({ open = false } = {}) {
    return `<div class="rd-acc${open ? ' is-open' : ''}"><button class="rd-acc__head"><span data-part="1">총 상품 : 2개</span>${I('chevron-down', 20, 'open', 'data-part="2"')}</button><div class="rd-acc__panel">${C.orderItem()}${C.orderItem({ name: '롬앤 베러 댄 치크', opt: 'W02 스트로베리 밀크', v: '9,900원' })}</div></div>`;
  },
  sum({ type = 'default', l = '주문 금액', v = '19,300원' } = {}) {
    return `<div class="rd-sum rd-sum--${type}"><span data-part="1">${l}</span>${type === 'total' ? `<b data-part="2">${v}</b>` : `<span data-part="2">${v}</span>`}</div>`;
  },
  payPanel() {
    return `<div class="rd-paypanel" data-part="1" data-mk="tl"><div class="rd-paypanel__grp"><span data-part="2">카드사 선택</span><span data-part="3">${C.select({ size: 'm', state: 'placeholder', options: ['롬앤카드', '핑크카드', '글래스팅카드'] })}</span></div><div class="rd-paypanel__grp"><span data-part="4">할부</span><span data-part="5">${C.select({ size: 'm', state: 'selected' })}</span></div></div>`;
  },
  header({ tone = 'dark' } = {}) {
    return `<div class="rd-header rd-header--${tone}"><nav class="rd-header__menu" data-part="1"><a>SHOP</a><a>BRAND</a><a>EVENT</a><a>COMMUNITY</a><a class="is-brand" data-part="2">PINK OFFICE</a></nav><span class="rd-header__logo" data-part="3"></span><div class="rd-header__icons" data-part="4">${I('search')}${I('user')}${I('cart')}</div></div>`;
  },
  footer() {
    return `<footer class="rd-footer"><div class="rd-footer__top"><div class="rd-footer__slogan" data-part="1">Find your color,<br><em>rom&amp;nd</em> is with you</div>
      <div class="rd-footer__right"><div class="rd-footer__cols" data-part="2" data-mk="t"><div class="rd-footer__col"><h5>Customer</h5><ul><li>주문내역</li><li>FAQ</li></ul></div><div class="rd-footer__col"><h5>Business</h5><ul><li>제휴문의</li><li>해외수출문의</li></ul></div><div class="rd-footer__col"><h5>Find us</h5><ul><li>PINK OFFICE</li><li>인스타그램</li><li>올리브영</li></ul></div></div>
      <div class="rd-footer__info" data-part="3" data-mk="r"><strong>(주)아이패밀리에스씨</strong><p>서울특별시 송파구 동남로 122 (문정동) COLLECTED 빌딩<i></i>고객센터 : 1670-2238 AM 10:00 ~ PM 17:00<br>사업자등록번호 : 120-86-00633<i></i>통신 판매업 신고 번호 : 제 2022-서울송파-1690호<i></i>대표자 : 김태욱, 김성현</p></div></div></div>
      <div class="rd-footer__bottom" data-part="4"><span>© 2023. iFamilySC Co., Ltd. all rights reserved.</span><span class="rd-footer__legal"><span>개인정보처리방침</span><span>이용약관</span></span></div></footer>`;
  }
};
