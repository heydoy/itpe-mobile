function itpeMain() {
  'use strict';
  if (window.__itpeM) return; window.__itpeM = true;

  // ---------- 켜기/끄기 ----------
  // 화면 폭이 좁거나(휴대폰) 사용자가 직접 켠 경우에만 동작합니다.
  const pref = localStorage.getItem('itpeM'); // '1' 강제 켜기, '0' 강제 끄기
  const narrow = Math.min(window.innerWidth || 9999, (screen && screen.width) || 9999) <= 820;
  const ON = window.__itpeForce || pref === '1' || (pref !== '0' && narrow);
  const setPref = v => {
    if (window.__itpeForce && window.top !== window) { window.top.location.href = location.href; return; }
    localStorage.setItem('itpeM', v); location.reload();
  };

  const P = location.pathname;
  const isPlayer = /\/mypage\/webPlayer\.do/i.test(P);

  // ---------- 디자인 토큰 + 공통 CSS ----------
  const CSS = `
  :root{--g900:#26391F;--g800:#37512F;--g600:#4E7240;--g500:#6F9E4D;--g100:#EAF2E1;--g50:#F6F9EF;
    --ink:#1E241D;--ink2:#4A5348;--ink3:#848C82;--line:#E4E8E0;--bg:#F4F6F2;--pink:#E7286E;--r:16px}
  html.itpeM,html.itpeM body{min-width:0!important;width:100%!important;overflow-x:hidden!important;background:var(--bg)!important}
  html.itpeM body{margin:0!important;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard","Noto Sans KR",sans-serif!important;-webkit-text-size-adjust:100%}
  /* 원래 PC 화면 요소 숨김 */
  html.itpeM .layer_box.pop,html.itpeM #quick_gnb,html.itpeM #callcenter_con,html.itpeM #schedule_con,
  html.itpeM .all_category_container,html.itpeM .skip_nav,html.itpeM .header_wrap,html.itpeM .menu_wrap2,
  html.itpeM hr.footer_line{display:none!important}
  html.itpeM.itpeM-full #container,html.itpeM.itpeM-full #footer_wrap{display:none!important}
  /* 다시 그리지 않은 페이지: 원래 내용을 폭에 맞게 */
  html.itpeM.itpeM-fit #container{width:auto!important;min-width:0!important;padding:0 14px 90px!important;margin:0!important;box-sizing:border-box}
  html.itpeM.itpeM-fit #container *{max-width:100%;box-sizing:border-box}
  html.itpeM.itpeM-fit #container [class*="wrap"],html.itpeM.itpeM-fit #container [id*="wrap"],html.itpeM.itpeM-fit #container .float,
  html.itpeM.itpeM-fit #container .left,html.itpeM.itpeM-fit #container .right,html.itpeM.itpeM-fit #container [class*="content"]{width:auto!important;min-width:0!important;float:none!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}
  html.itpeM.itpeM-fit #container img{height:auto!important}
  html.itpeM.itpeM-fit #container .itpeM-tw{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:8px 0}
  html.itpeM.itpeM-fit #container table{max-width:none;font-size:13px}
  html.itpeM.itpeM-fit #container input,html.itpeM.itpeM-fit #container select,html.itpeM.itpeM-fit #container textarea{font-size:16px!important}
  html.itpeM.itpeM-fit #footer_wrap{display:none!important}

  html.itpeM.itpeM-fit #container > #container{padding:0!important;margin:0!important;min-height:0!important;height:auto!important}
  html.itpeM.itpeM-fit #content_wrap{display:flex!important;flex-direction:column;padding-top:0!important;margin-top:0!important;min-height:0!important}
  html.itpeM.itpeM-fit #left_wrap{order:0;margin:12px 0 4px!important;padding:0!important;height:auto!important;min-height:0!important;border:0!important;background:none!important;box-shadow:none!important}
  html.itpeM.itpeM-fit #left_wrap > :not(.lnb_tlt):not(ul):not(input){display:none!important}
  html.itpeM.itpeM-fit #left_wrap .lnb_tlt{font-size:12px!important;font-weight:700;color:var(--ink3)!important;border:0!important;padding:0!important;margin:0 0 6px!important;height:auto!important;line-height:1.4!important;background:none!important}
  html.itpeM.itpeM-fit #left_wrap > ul{display:flex!important;gap:6px;overflow-x:auto;padding:0 0 4px!important;margin:0!important;scrollbar-width:none;height:auto!important;border:0!important}
  html.itpeM.itpeM-fit #left_wrap > ul::-webkit-scrollbar{display:none}
  html.itpeM.itpeM-fit #left_wrap > ul > li{flex:none;border:0!important;margin:0!important;padding:0!important;width:auto!important;height:auto!important;background:none!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li > a{display:inline-flex!important;align-items:center;height:34px!important;line-height:1!important;padding:0 13px!important;border-radius:999px;background:#fff!important;border:1px solid var(--line)!important;font-size:13px!important;font-weight:600;color:var(--ink2)!important;white-space:nowrap}
  html.itpeM.itpeM-fit #left_wrap > ul > li.active > a,html.itpeM.itpeM-fit #left_wrap > ul > li > a.active,html.itpeM.itpeM-fit #left_wrap > ul > li > a.on{background:var(--g800)!important;border-color:var(--g800)!important;color:#fff!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li > a i,html.itpeM.itpeM-fit #left_wrap > ul > li > a::after{display:none!important}
  html.itpeM.itpeM-fit #main_wrap{order:1;margin-top:0!important;padding-top:0!important;min-height:0!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-title a::after,html.itpeM.itpeM-fit .itpeM-cards td.m-title a::before{position:static!important;display:inline-block!important;margin:0 0 0 4px!important;vertical-align:middle!important;transform:none!important}
  html.itpeM.itpeM-fit .main_wrap_tlt{display:flex!important;flex-wrap:wrap;gap:8px;align-items:center;height:auto!important;font-size:20px!important;margin:12px 0!important}
  html.itpeM.itpeM-fit .main_wrap_tlt .search_box{width:100%!important}
  /* 표를 카드로 */
  html.itpeM.itpeM-fit table.itpeM-cards,html.itpeM.itpeM-fit .itpeM-cards tbody{display:block!important;width:100%!important;border:0!important;background:none!important}
  html.itpeM.itpeM-fit .itpeM-cards thead,html.itpeM.itpeM-fit .itpeM-cards colgroup,html.itpeM.itpeM-fit .itpeM-cards caption{display:none!important}
  html.itpeM.itpeM-fit .itpeM-cards tr{display:flex!important;flex-wrap:wrap;align-items:center;gap:4px 10px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:13px 14px;margin:0 0 8px;height:auto!important}
  html.itpeM.itpeM-fit .itpeM-cards td{display:block!important;border:0!important;padding:0!important;width:auto!important;height:auto!important;text-align:left!important;font-size:12px!important;color:var(--ink3);background:none!important;line-height:1.5}
  html.itpeM.itpeM-fit .itpeM-cards td.m-title{order:-1;flex:1 0 100%;font-size:14.5px!important;color:var(--ink);font-weight:600;line-height:1.4;white-space:normal!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-title a{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;display:inline!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-no{display:none!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-lbl[data-label]::before{content:attr(data-label);margin-right:4px;color:#A9B0A6}
  html.itpeM.itpeM-fit .itpeM-cards td.m-act{flex:1 0 100%;margin-top:6px}
  html.itpeM.itpeM-fit .itpeM-cards td.m-act a,html.itpeM.itpeM-fit .itpeM-cards td.m-act button,html.itpeM.itpeM-fit .itpeM-cards td.m-act input{display:flex!important;align-items:center;justify-content:center;width:100%!important;height:42px!important;border-radius:11px!important;font-size:14px!important;font-weight:700}
  html.itpeM.itpeM-fit .itpeM-cards td.m-empty{flex:1 0 100%;text-align:center!important;padding:14px 0!important}

  #itpeM,#itpeM *{box-sizing:border-box}
  #itpeM{color:var(--ink);font-size:14px;line-height:1.45;letter-spacing:-.01em}
  #itpeM a{color:inherit;text-decoration:none}
  #itpeM button{font:inherit;border:0;background:none;color:inherit;cursor:pointer;padding:0}
  #itpeM svg{display:block}
  .m-appbar{position:sticky;top:0;z-index:9990;display:flex;align-items:center;gap:2px;height:56px;padding:0 6px 0 16px;background:rgba(255,255,255,.95);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
  .m-logo{margin-right:auto;display:flex;align-items:center}
  .m-logo img{height:26px;width:auto}
  .m-ib{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;position:relative}
  .m-ib:active{background:var(--g100)}
  .m-sec{padding:22px 16px 4px}
  .m-h{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
  .m-h h3{font-size:18px;margin:0;letter-spacing:-.02em}
  .m-h a{font-size:13px;color:var(--ink3)}
  .m-card{background:#fff;border:1px solid var(--line);border-radius:var(--r)}
  .m-tag{display:inline-block;font-size:11px;font-weight:700;padding:3px 7px;border-radius:6px;background:var(--g100);color:var(--g600)}
  .m-tag.pink{background:#FDE8F0;color:var(--pink)}
  .m-hs{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px 2px;-webkit-overflow-scrolling:touch}
  .m-hs::-webkit-scrollbar{display:none}
  .m-seg{display:flex;margin:12px 16px 0;background:#E6EBE1;border-radius:12px;padding:4px}
  .m-seg a{flex:1;height:36px;border-radius:9px;display:grid;place-items:center;font-size:14px;font-weight:700;color:var(--ink3)}
  .m-seg a.on{background:#fff;color:var(--g800);box-shadow:0 1px 3px rgba(0,0,0,.08)}
  .m-ticker{margin:12px 16px 0;display:flex;align-items:center;gap:8px;height:42px;padding:0 12px;background:#fff;border-radius:12px;border:1px solid var(--line);font-size:13px}
  .m-ticker b{color:var(--pink);font-size:12px;flex:none}
  .m-ticker span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--ink2)}
  .m-hero{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 16px 0;scrollbar-width:none}
  .m-hero::-webkit-scrollbar{display:none}
  .m-hero a{flex:none;width:calc(100% - 20px);scroll-snap-align:center;border-radius:18px;overflow:hidden;background:#dfe6d9 center/cover no-repeat;aspect-ratio:16/9}
  .m-cats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 6px;padding:20px 16px 4px}
  .m-cat{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:600;color:var(--ink2);text-align:center;line-height:1.25;word-break:keep-all}
  .m-cat i{width:52px;height:52px;border-radius:16px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;font-style:normal;font-size:12.5px;font-weight:800;color:var(--g800)}
  .m-course{flex:none;width:210px;overflow:hidden}
  .m-course .th{height:118px;background:#eef2ea center/cover no-repeat}
  .m-course .b{padding:12px}
  .m-course h4{margin:6px 0 0;font-size:13.5px;line-height:1.4;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:38px}
  .m-price{margin-top:8px;display:flex;align-items:baseline;gap:6px;font-weight:800;font-size:15px}
  .m-price .off{color:var(--pink)}
  .m-list a{display:flex;align-items:center;gap:10px;padding:13px 14px;border-bottom:1px solid var(--line);font-size:13.5px}
  .m-list a:last-child{border-bottom:0}
  .m-list a p{flex:1;margin:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  .m-list a small{flex:none;font-size:12px;color:var(--ink3)}
  .m-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 10px;padding:0 16px}
  .m-chips::-webkit-scrollbar{display:none}
  .m-chip{flex:none;height:30px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600;background:#fff;border:1px solid var(--line)!important;color:var(--ink2);display:inline-flex;align-items:center}
  .m-chip.on{background:var(--g800)!important;border-color:var(--g800)!important;color:#fff!important}
  .m-cs{margin:22px 16px 0;padding:18px;border-radius:var(--r);background:var(--g800);color:#fff;display:flex;align-items:center;gap:12px}
  .m-cs div{flex:1}.m-cs small{font-size:12px;opacity:.8}.m-cs b{display:block;font-size:20px;margin-top:2px}
  .m-cs a{background:#fff;color:var(--g800)!important;font-weight:700;font-size:13px;padding:10px 14px;border-radius:12px}
  .m-foot{padding:24px 16px 110px;font-size:11.5px;color:var(--ink3);line-height:1.7}
  .m-foot nav{display:flex;flex-wrap:wrap;gap:4px 12px;margin-bottom:8px;color:var(--ink2);font-weight:600}
  .m-foot button{margin-top:10px;font-size:12px;color:var(--g600)!important;font-weight:700;text-decoration:underline}
  .m-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:grid;grid-template-columns:repeat(5,1fr);background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:6px 4px calc(8px + env(safe-area-inset-bottom))}
  .m-tabbar a{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10.5px;font-weight:600;color:var(--ink3)!important;padding:4px 0}
  .m-tabbar a.on{color:var(--g800)!important}
  /* 메뉴 서랍 */
  .m-drawer{position:fixed;inset:0;z-index:9999;background:var(--bg);transform:translateX(100%);transition:transform .25s ease;overflow-y:auto;-webkit-overflow-scrolling:touch}
  .m-drawer.open{transform:none}
  .m-dh{position:sticky;top:0;z-index:2;background:#fff;display:flex;align-items:center;height:56px;padding:0 6px 0 16px;border-bottom:1px solid var(--line)}
  .m-dh h3{flex:1;font-size:17px;margin:0}
  .m-search{margin:14px 16px 0;display:flex;align-items:center;gap:8px;height:48px;padding:0 6px 0 14px;border-radius:14px;background:#fff;border:1px solid var(--line)}
  .m-search input{flex:1;border:0;outline:0;font-size:16px;background:none;min-width:0}
  .m-search button{height:36px;padding:0 12px;border-radius:10px;background:var(--g800)!important;color:#fff!important;font-weight:700;font-size:13px}
  .m-login{margin:14px 16px 0;padding:16px;border-radius:var(--r);background:linear-gradient(135deg,var(--g800),var(--g600));color:#fff}
  .m-login p{font-size:13px;opacity:.9;margin:0}
  .m-login b{font-size:17px}
  .m-login div{display:flex;gap:8px;margin-top:12px}
  .m-login a{flex:1;height:42px;border-radius:12px;font-weight:700;font-size:14px;display:grid;place-items:center}
  .m-login .p{background:#fff;color:var(--g800)!important}
  .m-login .s{background:rgba(255,255,255,.16);color:#fff!important}
  .m-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 16px 0}
  .m-quick a{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:600;color:var(--ink2);text-align:center;word-break:keep-all}
  .m-quick a svg{color:var(--g600)}
  .m-acc{margin:14px 16px 0;overflow:hidden}
  .m-acc details{border-bottom:1px solid var(--line)}
  .m-acc details:last-child{border-bottom:0}
  .m-acc summary{list-style:none;display:flex;align-items:center;gap:10px;padding:15px 16px;font-size:15px;font-weight:700;cursor:pointer}
  .m-acc summary::-webkit-details-marker{display:none}
  .m-acc summary svg{margin-left:auto;transition:transform .2s;color:var(--ink3)}
  .m-acc details[open] summary{color:var(--g800)}
  .m-acc details[open] summary svg{transform:rotate(180deg)}
  .m-acc .grp{font-size:11.5px;color:var(--ink3);font-weight:700;padding:8px 28px 2px}
  .m-acc a.it{display:block;padding:10px 28px;font-size:14px;color:var(--ink2)}
  .m-acc a.it:active{background:var(--g50)}
  .m-acc .pad{height:8px}
  .m-mfoot{margin:16px 16px 40px;display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .m-mfoot a{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;font-size:13px;font-weight:600}
  .m-fab{position:fixed;right:16px;bottom:16px;z-index:99999;background:#37512F;color:#fff;font:700 13px/1 -apple-system,sans-serif;padding:12px 16px;border-radius:999px;border:0;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}
  `;

  // ---------- 작은 도구들 ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const txt = el => (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
  const href = a => (a && a.getAttribute('href')) || '#';
  const icon = {
    menu: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h14M4 11h14M4 16h14"/></svg>',
    search: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m20 20-4.5-4.5"/></svg>',
    close: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l12 12M17 5 5 17"/></svg>',
    down: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 7 5 5 5-5"/></svg>',
    home: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10 11 3l8 7v9H3z"/></svg>',
    play: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="16" height="12" rx="2"/><path d="m9 8 4 2-4 2z" fill="currentColor"/><path d="M7 20h8"/></svg>',
    chat: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h14v10H9l-5 4z"/></svg>',
    phone: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    cal: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="16" height="14" rx="2"/><path d="M3 9h16M8 3v4M14 3v4"/></svg>',
    lms: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="16" height="16" rx="3"/><path d="M7 11h8M11 7v8"/></svg>',
    cart: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
  };

  // ---------- 사이트 공통 정보 읽기 ----------
  function readSite() {
    const memText = txt($('.mem_list'));
    const loggedIn = /로그아웃/.test(memText);
    const findA = re => $$('a').find(a => re.test(txt(a)));
    const name = loggedIn ? (($$('.mem_list li, .mem_list a').map(txt).find(t => /님$/.test(t))) || '') : '';
    const mode = /menuType=off/.test(location.search) || /오프라인/.test(txt($('.page_chg_btn a.active'))) ? 'off' : 'on';
    // 메뉴 트리: #gnb > li[id] > a + ul.subgnb* > li > a
    const cats = $$('#gnb > li[id]').map(li => {
      const top = li.querySelector(':scope > a');
      const items = $$(':scope > ul li > a', li).map(a => ({ t: txt(a), h: href(a) })).filter(x => x.t);
      return { t: txt(top).replace(/\s*N$/, ''), h: href(top), items };
    }).filter(c => c.t);
    const logo = ($('.header_wrap .logo img') || {}).src || '/images/egovframework/com/xal/common/logo_short_itpe.jpg';
    return {
      loggedIn, name, mode, cats, logo,
      login: href(findA(/^로그인$/)) || '/main/login.do?menuType=on',
      logout: loggedIn ? href(findA(/^로그아웃$/)) : null,
      join: href(findA(/^회원가입$/)) || '/member/MberInsertView.do?menuType=on',
      mypage: href(findA(/^마이페이지$/)),
      qna: href(findA(/^Q&A 및 교육\/컨설팅 문의$/)),
      notice: href($$('#footer_wrap a').find(a => txt(a) === '공지사항')),
      faq: href($$('#footer_wrap a').find(a => txt(a) === 'FAQ')),
      lms: href(findA(/LMS\/이러닝 플랫폼 제공|LMS\/LCMS 페이지 바로가기/)),
      cafe: href(findA(/^ITPE 카페$/)),
      rental: href(findA(/^오픈강의실 대관$/)),
      corp: href(findA(/^기업강의 문의$/)),
      offSched: href(findA(/^오프라인교육일정$/)),
      reviewsPmp: href($$('#footer_wrap a').find(a => txt(a) === 'PMP합격후기')),
      reviewsPe: href($$('#footer_wrap a').find(a => txt(a) === 'ITPE합격후기')),
    };
  }

  // ---------- 공통 틀: 상단바, 메뉴 서랍, 하단 탭 ----------
  function shell(S, active) {
    const myHref = S.loggedIn ? (S.mypage !== '#' ? S.mypage : S.login) : S.login;
    const top = `
      <div class="m-appbar">
        <a class="m-logo" href="/Main.do?menuType=on"><img src="${esc(S.logo)}" alt="ITPE"></a>
        <button class="m-ib" data-open="search" aria-label="검색">${icon.search}</button>
        <a class="m-ib" href="/mypage/cartList.do?menuType=on" aria-label="장바구니">${icon.cart}</a>
        <button class="m-ib" data-open="menu" aria-label="전체 메뉴">${icon.menu}</button>
      </div>`;
    const tab = (k, h, ic, t) => `<a class="${active === k ? 'on' : ''}" href="${esc(h)}" ${h === '#menu' ? 'data-open="menu"' : ''}>${ic}${t}</a>`;
    const bottom = `<nav class="m-tabbar">
      ${tab('home', '/Main.do?menuType=' + S.mode, icon.home, '홈')}
      ${tab('find', '#menu', icon.search, '강의찾기')}
      ${tab('my', myHref, icon.play, '내 강의실')}
      ${tab('qna', S.qna, icon.chat, '문의')}
      ${tab('call', 'tel:0264060080', icon.phone, '전화상담')}
    </nav>`;
    return { top, bottom };
  }

  function drawer(S) {
    const acc = S.cats.map((c, i) => {
      const lec = c.items.filter(x => /course(List|View)/.test(x.h));
      const etc = c.items.filter(x => !/course(List|View)/.test(x.h));
      const items = (arr, label) => arr.length ? (label ? `<div class="grp">${label}</div>` : '') + arr.map(x => `<a class="it" href="${esc(x.h)}">${esc(x.t)}</a>`).join('') : '';
      return `<details ${i === 0 ? 'open' : ''}><summary>${esc(c.t)}${icon.down}</summary>
        ${items(lec, etc.length ? '강의' : '')}${items(etc, '게시판 · 안내')}<div class="pad"></div></details>`;
    }).join('');
    const loginCard = S.loggedIn
      ? `<div class="m-login"><p>안녕하세요</p><b>${esc(S.name || '회원님')}</b><div><a class="p" href="${esc(S.mypage)}">내 강의실</a><a class="s" href="${esc(S.logout)}">로그아웃</a></div></div>`
      : `<div class="m-login"><p>로그인하면 수강 중인 강의를 바로 이어서 볼 수 있어요.</p><div><a class="p" href="${esc(S.login)}">로그인</a><a class="s" href="${esc(S.join)}">회원가입</a></div></div>`;
    return `<div class="m-drawer" id="m-drawer" aria-hidden="true">
      <div class="m-dh"><h3>전체 메뉴</h3><button class="m-ib" data-close aria-label="닫기">${icon.close}</button></div>
      <form class="m-search" method="post" action="/main/courseSearch.do">${icon.search}<input name="searchVal" placeholder="강의명으로 검색" autocomplete="off"><button type="submit">검색</button></form>
      ${loginCard}
      <div class="m-quick">
        <a href="${esc(S.loggedIn ? S.mypage : S.login)}">${icon.play}내 강의실</a>
        <a href="${esc(S.offSched)}">${icon.cal}오프라인<br>일정</a>
        <a href="${esc(S.lms)}">${icon.lms}LMS<br>이러닝</a>
        <a href="tel:0264060080">${icon.phone}전화상담</a>
      </div>
      <div class="m-seg"><a class="${S.mode === 'on' ? 'on' : ''}" href="/Main.do?menuType=on">온라인 강의</a><a class="${S.mode === 'off' ? 'on' : ''}" href="/Main.do?menuType=off">오프라인 강의</a></div>
      <div class="m-card m-acc">${acc}</div>
      <div class="m-mfoot">
        <a href="${esc(S.notice)}">공지사항</a><a href="${esc(S.faq)}">FAQ</a>
        <a href="${esc(S.qna)}">Q&amp;A · 컨설팅 문의</a><a href="${esc(S.reviewsPe)}">합격후기</a>
        <a href="${esc(S.corp)}">기업강의 문의</a><a href="${esc(S.rental)}">오픈강의실 대관</a>
        <a href="${esc(S.cafe)}">ITPE 카페</a><a href="#" data-pc>PC 화면으로 보기</a>
      </div>
    </div>`;
  }

  // ---------- 홈 ----------
  function home(S) {
    const banners = $$('.main_banner .slider > div:not(.bx-clone)').map(d => ({ h: href($('a', d)), bg: getComputedStyle(d).backgroundImage }));
    const notices = $$('.notice.right ul li a').map(a => ({ t: txt(a), h: href(a) }));
    const courseSec = $$('.main_course_wrap').map(w => ({
      head: txt($('h1,h2,h3,.title,strong', w)).split(' ')[0],
      items: $$('li', w).filter(li => $('.gallery_box', li)).map(li => {
        const a = $('a', li) || li.closest('a');
        const img = $('.img_box img', li);
        const sub = $('.subject', li);
        const cat = txt($('span', sub));
        return { h: href(a), img: img ? img.getAttribute('src') : '', cat, t: txt(sub).replace(cat, '').trim(), off: txt($('.discount', li)).replace(/\s*할인!*/, ''), price: txt($('.price', li)) };
      }),
    })).filter(s => s.items.length);
    const reviewsPe = $$('.juggler.section ul li a').map(a => ({ t: txt(a), h: href(a), w: txt(a.parentElement.querySelector('span')) }));
    const reviewsPmp = $$('.pmp.section ul.pmp_list:not(.none) li a').map(a => ({ t: txt(a), h: href(a) }));
    const faqs = $$('.faq.section ul li a').map(a => ({ t: txt(a), h: href(a) }));

    const cats = S.cats.slice(0, 7).map(c => `<a class="m-cat" href="${esc(c.h)}"><i>${esc(shortCat(c.t))}</i>${esc(c.t.replace(/ ▪ .*/, ''))}</a>`).join('')
      + `<a class="m-cat" href="#menu" data-open="menu"><i>＋</i>전체 보기</a>`;
    const list = (arr, n, tag) => `<div class="m-card m-list">${arr.slice(0, n).map((x, i) => `<a href="${esc(x.h)}">${tag && i < tag.n ? `<span class="m-tag ${tag.c || ''}">${tag.t}</span>` : ''}<p>${esc(x.t)}</p>${x.w ? `<small>${esc(x.w)}</small>` : ''}</a>`).join('')}</div>`;
    const courseCards = s => `<div class="m-hs">${s.items.map(c => `
      <a class="m-card m-course" href="${esc(c.h)}"><div class="th" style="background-image:url('${esc(c.img)}')"></div>
      <div class="b">${c.cat ? `<span class="m-tag">${esc(c.cat)}</span>` : ''}<h4>${esc(c.t)}</h4>
      <div class="m-price">${c.off ? `<span class="off">${esc(c.off)}</span>` : ''}<span>${esc(c.price)}</span></div></div></a>`).join('')}</div>`;

    return `
      <div class="m-seg"><a class="${S.mode === 'on' ? 'on' : ''}" href="/Main.do?menuType=on">온라인 강의</a><a class="${S.mode === 'off' ? 'on' : ''}" href="/Main.do?menuType=off">오프라인 강의</a></div>
      ${notices[0] ? `<a class="m-ticker" href="${esc(notices[0].h)}"><b>공지</b><span>${esc(notices[0].t.replace(/★/g, '').trim())}</span></a>` : ''}
      ${banners.length ? `<div class="m-hero">${banners.map(b => `<a href="${esc(b.h)}" style="background-image:${b.bg.replace(/"/g, "'")}"></a>`).join('')}</div>` : ''}
      <div class="m-cats">${cats}</div>
      ${courseSec.map(s => `<div class="m-sec"><div class="m-h"><h3>${esc(s.head)}</h3></div>${courseCards(s)}</div>`).join('')}
      ${notices.length ? `<div class="m-sec"><div class="m-h"><h3>공지사항</h3><a href="${esc(S.notice)}">더보기 ›</a></div>${list(notices.map(n => ({ ...n, t: n.t.replace(/★/g, '').trim() })), 5)}</div>` : ''}
      ${reviewsPe.length ? `<div class="m-sec"><div class="m-h"><h3>기술사 합격후기</h3><a href="${esc(S.reviewsPe)}">더보기 ›</a></div>${list(reviewsPe, 5)}</div>` : ''}
      ${reviewsPmp.length ? `<div class="m-sec"><div class="m-h"><h3>PMP 합격후기</h3><a href="${esc(S.reviewsPmp)}">더보기 ›</a></div>${list(reviewsPmp, 5)}</div>` : ''}
      ${faqs.length ? `<div class="m-sec"><div class="m-h"><h3>자주 묻는 질문</h3><a href="${esc(S.faq)}">더보기 ›</a></div>${list(faqs, 5)}</div>` : ''}
      <div class="m-cs"><div><small>교육문의 · 평일 9:00~18:00</small><b>02-6406-0080</b></div><a href="tel:0264060080">전화</a></div>
    `;
  }
  function shortCat(t) {
    const m = { '정보관리': '기술사', 'PMP': 'PMP', '감리사': '감리', '정보통신': '통신', 'IT전문가': '특강', '보안': '보안', 'DB': 'DB', 'ITIL': 'ITIL', '기술지도사': '지도', '건축': '건축', 'LMS': 'LMS', '지식관리': '지식' };
    const k = Object.keys(m).find(k => t.indexOf(k) === 0);
    return k ? m[k] : t.slice(0, 2);
  }

  function footer(S) {
    return `<div class="m-foot"><nav><a href="${esc(S.notice)}">공지사항</a><a href="${esc(S.faq)}">FAQ</a><a href="${esc(S.qna)}">문의</a></nav>
      (주)아이티피이 · 교육문의 02-6406-0080<br>이 화면은 비공식 모바일 보기입니다.<br><button type="button" data-pc>PC 화면으로 보기</button></div>`;
  }

  // ---------- 페이지별 처리 ----------
  const routes = [
    { test: () => /^\/($|Main\.do|index)/i.test(P), full: true, active: 'home', render: home },
    // 마이페이지, 강의실 상세 등은 로그인 화면 구조 확인 후 추가 예정
  ];


  // 목록형 표(게시판, 수강과정, 차시 목록 등)를 휴대폰용 카드로 바꿉니다.
  function cardTables() {
    $$('#container table').forEach(t => {
      if (t.classList.contains('itpeM-cards') || t.closest('.itpeM-cards')) return;
      const ths = $$(':scope > thead th', t).map(txt);
      const rows = $$(':scope > tbody > tr', t);
      const isList = ths.length >= 3 && rows.length && !$('th', rows[0]);
      if (!isList) {
        if (!t.parentElement.classList.contains('itpeM-tw')) {
          const w = document.createElement('div'); w.className = 'itpeM-tw';
          t.parentNode.insertBefore(w, t); w.appendChild(t);
        }
        return;
      }
      let ti = ths.findIndex(x => /제목|강의명|과정명|과정|교육명|강좌/.test(x));
      if (ti < 0) {
        const lens = ths.map((_, i) => rows.reduce((n, r) => n + txt(r.children[i]).length, 0));
        ti = lens.indexOf(Math.max.apply(null, lens));
      }
      t.classList.add('itpeM-cards');
      rows.forEach(tr => {
        const tds = $$(':scope > td', tr);
        if (tds.length === 1) { tds[0].classList.add('m-empty'); return; }
        tds.forEach((td, i) => {
          const lb = ths[i] || '';
          td.dataset.label = lb;
          if (i === ti) td.classList.add('m-title');
          else if (/^(no|번호|순번)$/i.test(lb)) { if (!$('.label, span[class]', td)) td.classList.add('m-no'); }
          else if ($('button, input[type=button], a[class*=btn], a.button, a[onclick]', td) && !txt(td).replace(/강의실 입장|입장|수강|학습하기|웹기반|모바일|설치|신청|다운로드|보기/g, '').trim()) td.classList.add('m-act');
          else if (lb && txt(td) && !/^(상태)$/.test(lb)) td.classList.add('m-lbl');
        });
      });
    });
    const act = $('#left_wrap > ul > li.active, #left_wrap > ul > li > a.active');
    if (act) act.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function wrapTables() {
    $$('#container table').forEach(t => {
      if (t.parentElement.classList.contains('itpeM-tw')) return;
      const w = document.createElement('div'); w.className = 'itpeM-tw';
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });
  }

  function bind(root) {
    const dr = $('#m-drawer', root);
    const open = e => { e.preventDefault(); dr.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const close = () => { dr.classList.remove('open'); document.body.style.overflow = ''; };
    root.addEventListener('click', e => {
      const o = e.target.closest('[data-open]');
      if (o) { open(e); if (o.dataset.open === 'search') setTimeout(() => $('input', dr).focus(), 250); return; }
      if (e.target.closest('[data-close]')) { close(); return; }
      if (e.target.closest('[data-pc]')) { e.preventDefault(); setPref('0'); }
    });
  }

  function mount() {
    if (!document.body || $('#itpeM')) return;
    const S = readSite();
    const route = routes.find(r => r.test());
    const sh = shell(S, route ? route.active : '');
    const root = document.createElement('div');
    root.id = 'itpeM';
    let body = '';
    if (route && !(route.full && S.mode === 'off' && route.active === 'home' && !$('.main_course_wrap'))) {
      try { body = route.render(S); document.documentElement.classList.add('itpeM-full'); }
      catch (err) { console.warn('[ITPE 모바일]', err); body = ''; }
    }
    if (!body) { document.documentElement.classList.add('itpeM-fit'); try { cardTables(); } catch (e) { wrapTables(); } }
    root.innerHTML = sh.top + body + (body ? footer(S) : '') + sh.bottom + drawer(S);
    if (body) document.body.insertBefore(root, document.body.firstChild);
    else {
      // 원래 내용은 그대로 두고 상단바 / 하단탭 / 서랍만 덧붙임
      document.body.insertBefore(root, document.body.firstChild);
      const bar = root.querySelector('.m-appbar');
      document.body.insertBefore(bar, root);
    }
    bind(document.body);
    if (window.top !== window) $$('a[href^="tel:"]').forEach(a => a.target = '_top');
    $$('.layer_box.pop').forEach(p => p.style.display = 'none');
  }

  // ---------- 시작 ----------
  if (!ON) {
    if (!isPlayer) {
      const add = () => {
        if (!document.body || $('.m-fab')) return;
        const st = document.createElement('style'); st.textContent = CSS.split('/* 메뉴 서랍 */')[0].replace(/html\.itpeM[^{]*\{[^}]*\}/g, '') + '.m-fab{position:fixed;right:16px;bottom:16px;z-index:99999;background:#37512F;color:#fff;font:700 13px/1 sans-serif;padding:12px 16px;border-radius:999px;border:0;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}';
        document.head.appendChild(st);
        const b = document.createElement('button'); b.className = 'm-fab'; b.textContent = '모바일 화면 보기';
        b.onclick = () => setPref('1'); document.body.appendChild(b);
      };
      document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', add) : add();
    }
    return;
  }

  // 뷰포트와 스타일을 최대한 일찍 넣어 PC 화면이 번쩍이지 않게 합니다.
  const early = () => {
    const head = document.head || document.documentElement;
    let vp = document.querySelector('meta[name=viewport]');
    if (!vp) { vp = document.createElement('meta'); vp.name = 'viewport'; head.appendChild(vp); }
    vp.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    const st = document.createElement('style'); st.id = 'itpeM-css'; st.textContent = CSS; head.appendChild(st);
    document.documentElement.classList.add('itpeM');
  };
  if (isPlayer) return; // 플레이어 화면은 로그인 후 구조 확인 뒤 처리 예정
  early();
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
}
// 북마크릿 껍데기: 현재 페이지를 전체 화면 iframe으로 다시 열고,
// iframe 안에서 페이지가 바뀔 때마다 itpeMain을 다시 넣어 모바일 화면을 유지합니다.
function itpeShell() {
  var d = document, w = window;
  if (w.__itpeShell) return;
  if (!/(^|\.)itpe\.co\.kr$/.test(location.hostname)) { alert('itpe.co.kr 페이지에서 눌러주세요.'); return; }
  w.__itpeShell = 1;
  var vp = d.querySelector('meta[name=viewport]');
  if (!vp) { vp = d.createElement('meta'); vp.name = 'viewport'; (d.head || d.documentElement).appendChild(vp); }
  vp.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
  var f = d.createElement('iframe');
  f.src = location.href;
  f.setAttribute('allow', 'fullscreen; autoplay; encrypted-media');
  f.setAttribute('allowfullscreen', '');
  f.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;border:0;margin:0;z-index:2147483647;background:#F4F6F2';
  Array.prototype.forEach.call(d.body.children, function (c) { c.style.display = 'none'; });
  d.documentElement.style.overflow = 'hidden';
  d.body.style.overflow = 'hidden';
  d.body.appendChild(f);
  var last = null;
  setInterval(function () {
    var cd; try { cd = f.contentDocument; } catch (e) { return; }
    if (!cd || cd === last || !cd.documentElement || cd.URL === 'about:blank') return;
    last = cd;
    try {
      var cw = f.contentWindow;
      cw.__itpeForce = 1;
      cw.eval('(' + itpeMain.toString() + ')()');
      var go = function () { try { history.replaceState(null, '', cw.location.href); d.title = cd.title; } catch (e) {} };
      cd.readyState === 'loading' ? cd.addEventListener('DOMContentLoaded', go) : go();
    } catch (e) { console.warn('[ITPE 모바일]', e); }
  }, 30);
}
itpeShell();
