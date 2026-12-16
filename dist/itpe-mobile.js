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
  :root{--brand:#4A9418;--g900:#2D5A0E;--g800:#4A9418;--g600:#3B7D0F;--g500:#4A9418;--g100:#EDF6E4;--g50:#F5FAF0;
    --ink:#191F28;--ink2:#4E5968;--ink3:#8B95A1;--line:#E5E8EB;--bg:#F2F4F6;--pink:#F04452;--r:20px}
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
  html.itpeM.itpeM-fit #left_wrap > ul > li::before,html.itpeM.itpeM-fit #left_wrap > ul > li::after{display:none!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li{list-style:none!important;flex:none;border:0!important;margin:0!important;padding:0!important;width:auto!important;height:auto!important;background:none!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li > a{display:inline-flex!important;align-items:center;height:34px!important;line-height:1!important;padding:0 13px!important;border-radius:999px;background:#fff!important;border:1px solid var(--line)!important;font-size:13px!important;font-weight:600;color:var(--ink2)!important;white-space:nowrap;text-decoration:none!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li.active > a,html.itpeM.itpeM-fit #left_wrap > ul > li > a.active,html.itpeM.itpeM-fit #left_wrap > ul > li > a.m-on{background:var(--g800)!important;border-color:var(--g800)!important;color:#fff!important}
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

  /* 사이트 기본 스타일이 새 화면을 건드리지 않게 초기화 */
  #itpeM div,#itpeM p,#itpeM h1,#itpeM h2,#itpeM h3,#itpeM h4,#itpeM span,#itpeM b,#itpeM small,#itpeM a,#itpeM button,#itpeM nav,#itpeM img,#itpeM i{float:none;min-width:0;max-width:none;text-indent:0;letter-spacing:inherit;text-transform:none;box-shadow:none}
  #itpeM p,#itpeM h1,#itpeM h2,#itpeM h3,#itpeM h4{margin:0;padding:0;width:auto;height:auto;color:inherit;font-family:inherit;line-height:1.4;background:none;border:0;white-space:normal}
  #itpeM button{height:auto;width:auto;line-height:inherit;border-radius:0;box-sizing:border-box}
  #itpeM [role=button]{cursor:pointer;-webkit-tap-highlight-color:transparent}
  #itpeM .m-list a p{color:var(--ink)}
  #itpeM .m-subnav .m-chip,#itpeM .m-chips .m-chip{flex:none!important;width:auto!important;display:inline-flex!important}
  #itpeM .m-card{background:#fff}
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
  .m-seg a.m-on{background:#fff;color:var(--g800);box-shadow:0 1px 3px rgba(0,0,0,.08)}
  .m-ticker{margin:12px 16px 0;display:flex;align-items:center;gap:8px;height:42px;padding:0 12px;background:#fff;border-radius:12px;border:1px solid var(--line);font-size:13px}
  .m-ticker b{color:var(--pink);font-size:12px;flex:none}
  .m-ticker span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--ink2)}
  .m-hero{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 16px 0;scrollbar-width:none}
  .m-hero::-webkit-scrollbar{display:none}
  .m-hero a:only-child{width:100%}
  .m-hero a{flex:none;width:calc(100% - 20px);scroll-snap-align:center;border-radius:14px;overflow:hidden;background:#dfe6d9 center/100% 100% no-repeat;aspect-ratio:var(--r,1920/560)}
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
  .m-chip.m-on{background:var(--g800)!important;border-color:var(--g800)!important;color:#fff!important}
  .m-cs{margin:22px 16px 0;padding:18px;border-radius:var(--r);background:var(--g800);color:#fff;display:flex;align-items:center;gap:12px}
  .m-cs div{flex:1}.m-cs small{font-size:12px;opacity:.8}.m-cs b{display:block;font-size:20px;margin-top:2px}
  .m-cs a{background:#fff;color:var(--g800)!important;font-weight:700;font-size:13px;padding:10px 14px;border-radius:12px}
  .m-foot{padding:24px 16px 110px;font-size:11.5px;color:var(--ink3);line-height:1.7}
  .m-foot nav{display:flex;flex-wrap:wrap;gap:4px 12px;margin-bottom:8px;color:var(--ink2);font-weight:600}
  .m-foot button{margin-top:10px;font-size:12px;color:var(--g600)!important;font-weight:700;text-decoration:underline}
  .m-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:grid;grid-template-columns:repeat(5,1fr);background:rgba(255,255,255,.97);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:6px 4px calc(8px + env(safe-area-inset-bottom))}
  .m-tabbar a{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10.5px;font-weight:600;color:var(--ink3)!important;padding:4px 0}
  .m-tabbar a.m-on{color:var(--g800)!important}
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
  .m-subnav{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:12px 16px;background:#fff;border-bottom:1px solid var(--line)}
  .m-subnav::-webkit-scrollbar{display:none}
  .m-me{padding:18px 16px 0;display:flex;align-items:center;gap:12px}
  .m-me .av{width:46px;height:46px;border-radius:50%;background:var(--g100);display:grid;place-items:center;font-weight:800;color:var(--g800)}
  .m-me b{font-size:17px}.m-me p{margin:2px 0 0;font-size:12.5px;color:var(--ink3)}
  .m-stats{margin:14px 16px 0;display:grid;grid-template-columns:repeat(3,1fr)}
  .m-stats div{padding:13px 0;text-align:center;border-right:1px solid var(--line)}.m-stats div:last-child{border-right:0}
  .m-stats b{display:block;font-size:20px;color:var(--g800)}.m-stats span{font-size:11.5px;color:var(--ink3)}
  #itpeM .m-resume{display:block;box-sizing:border-box;width:calc(100% - 32px);text-align:left;margin:14px 16px 0;padding:18px;border-radius:20px;background:var(--g900);color:#fff}
  .m-resume small{font-size:12px;color:#B9D49F;font-weight:700}
  .m-resume h4{font-size:16px;line-height:1.4;margin:6px 0 0}
  .m-resume .bar{height:6px;border-radius:99px;background:rgba(255,255,255,.18);margin-top:14px;overflow:hidden}
  .m-resume .bar i{display:block;height:100%;background:#7CC242}
  .m-resume .row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px;font-size:12px}
  .m-play{flex:none;height:38px;padding:0 14px;border-radius:11px;background:#7CC242;color:var(--g900);font-weight:800;font-size:13px;display:inline-flex;align-items:center}
  .m-tabs{position:sticky;top:56px;z-index:5;display:flex;gap:18px;padding:0 16px;background:var(--bg);border-bottom:1px solid var(--line);margin-top:20px;overflow-x:auto;scrollbar-width:none}
  #itpeM .m-tabs button{flex:none;height:46px;white-space:nowrap;font-size:15px;font-weight:700;color:var(--ink3);position:relative}
  #itpeM .m-tabs button.m-on{color:var(--ink)}
  .m-tabs button.m-on::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--ink)}
  .m-tabs button span{font-size:12px;margin-left:3px;color:var(--g500)}
  #itpeM .m-mc{display:block;box-sizing:border-box;width:calc(100% - 32px);text-align:left;margin:12px 16px 0;padding:15px 16px}
  .m-mc.wait{background:#FAFBF8!important;border-style:dashed!important}
  .m-mc .top{display:flex;align-items:center;gap:6px}
  .m-st{display:inline-block;flex:none;width:auto;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:6px;background:#EEF0EC;color:var(--ink3)}
  .m-st.m-on{background:#FFF0E6;color:#E0681B}
  .m-mc .dd{margin-left:auto;white-space:nowrap;flex:none;font-size:12px;font-weight:700;color:var(--ink3)}.m-mc .dd.warn{color:var(--pink)}
  .m-mc h4{font-size:15px;line-height:1.4;margin:8px 0 0}
  .m-mc .meta,.m-meta{font-size:12px;color:var(--ink3);margin:4px 0 0}
  .m-meta{padding:8px 16px 0}
  .m-pbar{height:6px;border-radius:99px;background:#EDF0EA;margin-top:12px;overflow:hidden}
  .m-pbar i{display:block;height:100%;background:var(--g500);border-radius:99px}
  .m-mc .pi{display:flex;justify-content:space-between;font-size:12px;color:var(--ink2);margin-top:6px}.m-mc .pi b{color:var(--g800)}
  .m-empty{margin:12px 16px 0;padding:18px;text-align:center;font-size:13px;color:var(--ink3)}
  .m-sec .m-empty{margin:0}
  .m-list small.ok,.ok{color:var(--g600)!important;font-weight:700}
  .pink{color:var(--pink)!important}
  .m-ch{display:flex;gap:12px;align-items:flex-start;padding:18px 16px 0}
  .m-ch img{width:92px;height:auto;border-radius:10px;flex:none;border:1px solid var(--line)}
  .m-ch h3{font-size:17px;line-height:1.4;margin:0 0 6px;letter-spacing:-.02em}
  .m-dgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:14px 16px 0}
  .m-dgrid div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px}
  .m-dgrid span{display:block;font-size:11px;color:var(--ink3)}.m-dgrid b{font-size:16px;color:var(--g800)}
  .m-pmode{display:flex;gap:6px;padding:14px 16px 0;overflow-x:auto;scrollbar-width:none}
  #itpeM .m-pmode button{flex:none;height:32px;padding:0 12px;border-radius:999px;font-size:12.5px;font-weight:700;background:#fff;border:1px solid var(--line);color:var(--ink2)}
  #itpeM .m-pmode button.m-on{background:var(--g800);border-color:var(--g800);color:#fff}
  .m-phint{padding:8px 16px 0;margin:0;font-size:11.5px;color:var(--ink3)}
  .m-lesson{display:flex;gap:12px;align-items:flex-start;padding:14px;margin-bottom:8px}
  .m-lesson .no{width:28px;height:28px;border-radius:8px;background:var(--bg);display:grid;place-items:center;font-size:13px;font-weight:800;color:var(--ink2);flex:none}
  .m-lesson.done .no{background:var(--g100);color:var(--g600)}
  .m-lesson.now{border-color:var(--g500)!important;background:var(--g50)!important}
  .m-lesson .lb{flex:1;min-width:0}.m-lesson .lb b{font-size:14.5px}.m-lesson .lb p{font-size:12px;color:var(--ink3);margin:3px 0 0}
  .m-lesson .m-pbar{height:4px;margin-top:8px}
  .m-lesson .files{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
  .m-lesson .files a{font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:7px;background:#FDECEC;color:#C43434!important}
  #itpeM .m-lplay{width:40px;height:40px;border-radius:50%;background:var(--g800);color:#fff;flex:none;font-size:13px}
  .m-nextbar{position:sticky;bottom:62px;margin:16px 0 0;display:flex;align-items:center;gap:10px;padding:12px 16px;background:#fff;border-top:1px solid var(--line)}
  .m-nextbar div{flex:1;min-width:0}.m-nextbar small{font-size:11px;color:var(--ink3)}.m-nextbar b{display:block;font-size:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  #itpeM .m-btn{height:42px;padding:0 18px;border-radius:12px;background:var(--g800);color:#fff;font-weight:800}
  .m-fab{position:fixed;right:16px;bottom:16px;z-index:99999;background:#4A9418;color:#fff;font:700 13px/1 -apple-system,sans-serif;padding:12px 16px;border-radius:999px;border:0;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}
  /* ===== 디자인 다듬기: 넉넉한 여백, 굵은 제목, 테두리 없는 카드, 선명한 초록 ===== */
  #itpeM{font-size:15px;line-height:1.5}
  .m-appbar{border-bottom:0;background:rgba(255,255,255,.96)}
  .m-sec{padding:32px 16px 4px}
  .m-h{margin-bottom:14px;align-items:center}
  .m-h h3{font-size:20px;font-weight:700;color:var(--ink);letter-spacing:-.03em}
  .m-h a{font-size:14px;font-weight:500;color:var(--ink3)}
  .m-card{border:0;border-radius:var(--r)}
  .m-tag{font-size:12px;font-weight:600;padding:3px 8px;border-radius:6px;background:var(--g100);color:var(--g600)}
  .m-tag.pink{background:#FFEEF0;color:var(--pink)}
  .m-seg{background:#E5E8EB;border-radius:14px;padding:4px}
  .m-seg a{height:40px;border-radius:11px;font-size:15px;font-weight:600;color:var(--ink3)}
  .m-seg a.m-on{color:var(--ink);font-weight:700;box-shadow:0 1px 4px rgba(0,0,0,.08)}
  .m-ticker{border:0;height:48px;border-radius:14px;padding:0 16px;font-size:14px}
  .m-ticker b{color:var(--brand);font-size:13px;font-weight:700}
  .m-hero a{border-radius:18px}
  .m-cats{gap:18px 6px;padding:24px 16px 4px}
  .m-cat{font-size:12.5px;font-weight:500;color:var(--ink2);gap:8px}
  .m-cat i{width:56px;height:56px;border-radius:18px;border:0;font-size:13px;font-weight:700;color:var(--g600)}
  .m-course{width:220px}
  .m-course .th{height:124px}
  .m-course .b{padding:14px 16px 16px}
  .m-course h4{font-size:15px;font-weight:600;color:var(--ink);min-height:42px;margin-top:8px}
  .m-price{font-size:17px;font-weight:700;color:var(--ink);margin-top:10px}
  .m-price .off{color:var(--pink)}
  .m-list a{padding:16px 18px;border-bottom:0;font-size:15px}
  .m-list a p{color:var(--ink)}
  .m-list a small{font-size:13px}
  .m-chip{height:36px;padding:0 14px;font-size:14px;border:0!important;background:#fff}
  .m-cs{border-radius:var(--r);background:var(--brand);padding:20px}
  .m-cs a{color:var(--g600)!important;border-radius:12px;padding:12px 16px;font-size:14px}
  .m-foot{font-size:12.5px}
  .m-tabbar{border-top:1px solid #F2F4F6;padding:8px 4px calc(8px + env(safe-area-inset-bottom))}
  .m-tabbar a{font-size:11px;font-weight:500;color:#B0B8C1!important}
  .m-tabbar a.m-on{color:var(--ink)!important;font-weight:700}
  .m-tabbar a.m-on svg{color:var(--brand)}
  .m-dh{border-bottom:0}
  .m-search{border:0;height:52px;border-radius:16px}
  .m-search button{height:40px;border-radius:12px;background:var(--brand)!important;font-size:14px;padding:0 16px}
  .m-login{background:var(--brand);border-radius:var(--r);padding:20px}
  .m-login a{height:48px;border-radius:14px;font-size:15px}
  .m-login .p{color:var(--g600)!important}
  .m-quick a{border:0;border-radius:16px;font-size:12.5px;font-weight:500;padding:14px 4px}
  .m-quick a svg{color:var(--brand)}
  .m-acc summary{font-size:16px;font-weight:600;padding:18px 18px}
  .m-acc details{border-bottom:1px solid #F2F4F6}
  .m-acc details[open] summary{color:var(--g600)}
  .m-acc a.it{font-size:15px;padding:12px 28px}
  .m-mfoot a{border:0;border-radius:16px;font-size:14px;font-weight:500;padding:16px}
  .m-subnav{border-bottom:0}
  .m-me .av{width:52px;height:52px;font-size:18px;color:var(--g600)}
  .m-me b{font-size:20px;font-weight:700}
  .m-me p{font-size:14px}
  .m-stats{background:#fff;border-radius:var(--r)}
  .m-stats div{border-right:0;padding:16px 0}
  .m-stats b{font-size:22px;font-weight:700;color:var(--ink)}
  .m-stats span{font-size:13px}
  #itpeM .m-resume{background:#fff;color:var(--ink);padding:22px 20px;border-radius:var(--r)}
  .m-resume small{color:var(--g600);font-size:13px;font-weight:700}
  .m-resume h4{font-size:19px;font-weight:700;line-height:1.4;margin-top:8px;color:var(--ink)}
  .m-resume .bar{height:8px;background:#F2F4F6;margin-top:18px}
  .m-resume .bar i{background:var(--brand)}
  .m-resume .row{font-size:13px;color:var(--ink2);margin-top:14px}
  .m-play{height:48px;padding:0 20px;border-radius:14px;background:var(--brand);color:#fff;font-size:15px;font-weight:700}
  .m-tabs{background:var(--bg);border-bottom:0;margin-top:28px;gap:20px}
  #itpeM .m-tabs button{font-size:17px;font-weight:600;color:#B0B8C1}
  #itpeM .m-tabs button.m-on{color:var(--ink);font-weight:700}
  .m-tabs button.m-on::after{height:2px;background:var(--ink)}
  .m-tabs button span{font-size:14px;color:var(--brand)}
  #itpeM .m-mc{padding:20px 20px 18px}
  .m-mc.wait{background:#F9FAFB!important;border:1px dashed #D1D6DB!important}
  .m-st{font-size:12px;font-weight:600;padding:4px 8px;border-radius:6px;background:#F2F4F6;color:var(--ink2)}
  .m-st.m-on{background:var(--g100);color:var(--g600)}
  .m-mc .dd{font-size:13px;font-weight:600}
  .m-mc h4{font-size:17px;font-weight:700;line-height:1.45;margin-top:10px;color:var(--ink)}
  .m-mc .meta,.m-meta{font-size:13px}
  .m-pbar{height:8px;background:#F2F4F6;margin-top:16px}
  .m-pbar i{background:var(--brand)}
  .m-mc .pi{font-size:13px;margin-top:8px}
  .m-mc .pi b{color:var(--g600);font-weight:700}
  .m-ch img{border:0;border-radius:12px}
  .m-ch h3{font-size:20px;font-weight:700}
  .m-dgrid div{border:0;border-radius:16px;padding:12px 14px}
  .m-dgrid span{font-size:12px}
  .m-dgrid b{font-size:18px;font-weight:700;color:var(--ink)}
  #itpeM .m-pmode button{height:38px;padding:0 16px;font-size:14px;font-weight:600;border:0}
  #itpeM .m-pmode button.m-on{background:var(--ink);color:#fff}
  .m-phint{font-size:12.5px}
  .m-lesson{padding:18px;margin-bottom:10px;gap:14px}
  .m-lesson .no{width:30px;height:30px;border-radius:10px;background:#F2F4F6;font-size:14px;font-weight:700}
  .m-lesson.done .no{background:var(--g100);color:var(--g600)}
  .m-lesson.now{box-shadow:inset 0 0 0 2px var(--brand);background:#fff!important}
  .m-lesson .lb b{font-size:16px;font-weight:600}
  .m-lesson .lb p{font-size:13px;margin-top:4px}
  .m-lesson .files a{font-size:12.5px;font-weight:600;padding:5px 10px;border-radius:8px;background:#F2F4F6;color:var(--ink2)!important}
  #itpeM .m-lplay{width:44px;height:44px;background:var(--brand)}
  .m-nextbar{border-top:0;box-shadow:0 -1px 0 #F2F4F6;padding:12px 16px}
  .m-nextbar b{font-size:15px;font-weight:700}
  #itpeM .m-btn{height:50px;padding:0 22px;border-radius:14px;background:var(--brand);font-size:16px;font-weight:700}
  .m-empty{font-size:14px}
  /* 다시 그리지 않은 페이지(게시판 등) */
  html.itpeM.itpeM-fit .itpeM-cards tr{border:0!important;border-radius:18px!important;padding:16px 18px!important;margin-bottom:10px!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-title{font-size:16px!important;font-weight:600}
  html.itpeM.itpeM-fit .itpeM-cards td{font-size:13px!important;color:var(--ink3)!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-title,html.itpeM.itpeM-fit .itpeM-cards td.m-title a{color:var(--ink)!important;text-decoration:none!important}
  html.itpeM.itpeM-fit .itpeM-cards td.m-act a,html.itpeM.itpeM-fit .itpeM-cards td.m-act button,html.itpeM.itpeM-fit .itpeM-cards td.m-act input{height:48px!important;border-radius:14px!important;background:var(--brand)!important;color:#fff!important;border:0!important;font-size:15px!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li > a{border:0!important;height:38px!important;font-size:14px!important}
  html.itpeM.itpeM-fit #left_wrap > ul > li.active > a,html.itpeM.itpeM-fit #left_wrap > ul > li > a.active,html.itpeM.itpeM-fit #left_wrap > ul > li > a.m-on{background:var(--ink)!important;border-color:var(--ink)!important}
  html.itpeM.itpeM-fit .main_wrap_tlt{font-size:22px!important;font-weight:700!important;color:var(--ink)!important}
  /* ===== 지식관리 (/main/portal/) ===== */
  html.itpeM.itpeM-fit.itpeKM #left_wrap{display:none!important;position:fixed!important;inset:0!important;z-index:10050!important;margin:0!important;padding:0 0 40px!important;background:#fff!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;width:auto!important;height:auto!important}
  html.itpeM.itpeM-fit.itpeKM.itpeKM-open #left_wrap{display:block!important}
  html.itpeKM.itpeKM-open body{overflow:hidden!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .lnb_tlt{display:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul{display:block!important;overflow:visible!important;padding:0 0 20px!important;height:auto!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul > li{display:block!important;width:auto!important;border-bottom:1px solid var(--line)!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul > li > a{display:flex!important;align-items:center;gap:8px;height:52px!important;padding:0 18px!important;border:0!important;border-radius:0;background:#fff!important;color:var(--ink)!important;font-size:15.5px!important;font-weight:700}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul > li > a img{display:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul > li > a span{margin-left:auto;color:var(--ink3)}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul > li > a i{display:inline-block!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > ul > li.active > a{background:var(--g50)!important;color:var(--g800)!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .sublnb{display:block!important;position:static!important;width:auto!important;height:auto!important;padding:0 0 8px!important;margin:0!important;border:0!important;background:none!important;box-shadow:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .sublnb.none{display:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .sublnb.km-show{display:block!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap li.km-hide{display:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap a{text-decoration:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .sublnb li{display:block!important;list-style:none!important;width:auto!important;height:auto!important;float:none!important;border:0!important;margin:0!important;padding:0!important;background:none!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .sublnb li a{display:block!important;padding:11px 18px 11px 30px!important;font-size:14.5px!important;line-height:1.4!important;color:var(--ink2)!important;height:auto!important;white-space:normal!important;background:none!important;border:0!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap .sublnb li.active a{color:var(--g800)!important;font-weight:800;background:var(--g100)!important}
  html.itpeKM .km-head{position:sticky;top:0;z-index:2;background:#fff;padding:12px 14px 10px;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:10px}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > .km-head{display:flex!important}
  html.itpeM.itpeM-fit.itpeKM #left_wrap > .km-empty:not([style*="none"]){display:block!important}
  html.itpeKM .km-head .km-row{display:flex;align-items:center;gap:8px}
  html.itpeKM .km-head b{font-size:18px;font-weight:800;color:var(--ink);margin-right:auto}
  html.itpeKM .km-head a{font-size:13px;color:var(--g600);text-decoration:none}
  html.itpeKM .km-head button{-webkit-appearance:none;appearance:none;height:38px;padding:0 14px;border:0;border-radius:10px;background:var(--bg);color:var(--ink);font-size:14px;font-weight:700}
  html.itpeKM .km-head input{-webkit-appearance:none;appearance:none;width:100%;height:44px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font-size:16px;background:var(--bg);color:var(--ink);box-sizing:border-box}
  html.itpeKM .km-empty{padding:30px 18px;text-align:center;color:var(--ink3);font-size:14px}
  html.itpeKM .km-bar{display:flex;gap:8px;margin:12px 0 4px;overflow-x:auto;scrollbar-width:none}
  html.itpeKM .km-bar a,html.itpeKM .km-bar button{-webkit-appearance:none;appearance:none;flex:none;display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink2);font-size:13.5px;font-weight:700;text-decoration:none;white-space:nowrap}
  html.itpeKM .km-bar .km-open{background:var(--g800);border-color:var(--g800);color:#fff}
  /* 제목 + 검색 */
  html.itpeM.itpeM-fit.itpeKM .main_wrap_tlt{display:flex!important;flex-wrap:wrap;gap:10px;align-items:center;height:auto!important;margin:10px 0 14px!important;padding:0!important;border:0!important;background:none!important}
  html.itpeM.itpeM-fit.itpeKM .main_wrap_tlt .tlt{flex:1 0 100%;float:none!important;width:auto!important;font-size:21px!important;font-weight:800;line-height:1.35!important;white-space:normal!important;color:var(--ink)!important;letter-spacing:-.02em}
  html.itpeM.itpeM-fit.itpeKM .main_wrap_tlt .portal-title-edit{display:inline-flex!important;align-items:center;gap:4px;vertical-align:middle;margin-left:8px;height:32px;padding:0 14px!important;border-radius:999px;background:var(--g800)!important;color:#fff!important;font-size:13.5px!important;font-weight:700;text-decoration:none!important;position:static!important;width:auto!important}
  html.itpeM.itpeM-fit.itpeKM .main_wrap_tlt .portal-title-edit::before{content:"✎"}
  html.itpeM.itpeM-fit.itpeKM #searchTopic{flex:1;min-width:0;width:auto!important;height:44px!important;margin:0!important;padding:0 14px!important;border:1px solid var(--line)!important;border-radius:12px!important;font-size:16px!important;background:#fff!important;position:static!important}
  html.itpeM.itpeM-fit.itpeKM #userSearch{flex:none;width:44px!important;height:44px!important;margin:0!important;border:0!important;border-radius:12px!important;background:var(--g800)!important;color:#fff!important;position:static!important;font-size:16px}
  html.itpeM.itpeM-fit.itpeKM #userSearch i{color:#fff!important}
  /* 내용 보기 */
  html.itpeM.itpeM-fit.itpeKM .portal-view-meta{display:flex!important;align-items:center;gap:5px;font-size:12px!important;color:var(--ink3)!important;margin:0 0 6px!important;float:none!important;justify-content:flex-start!important}
  html.itpeM.itpeM-fit.itpeKM .course_view_wrap img{max-width:100%!important;height:auto!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_box{display:block!important;padding:0!important;margin:0!important;border:0!important;background:none!important;width:auto!important;height:auto!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_section{display:block!important;float:none!important;width:auto!important;height:auto!important;margin:18px 0 8px!important;padding:0!important;border:0!important;background:none!important;font-size:17px!important;font-weight:800;color:var(--ink)!important;text-align:left!important;line-height:1.4!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_text{display:flex!important;flex-wrap:wrap;align-items:baseline;gap:2px 4px;float:none!important;width:auto!important;height:auto!important;margin:10px 0 0!important;padding:16px 18px 4px!important;background:#fff!important;border:0!important;border-radius:18px 18px 0 0!important;line-height:1.5!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_text span{display:inline!important;float:none!important;width:auto!important;height:auto!important;padding:0!important;margin:0!important;border:0!important;background:none!important;font-size:12px!important;color:var(--ink3)!important;line-height:1.5!important;text-align:left!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_text span.subHeader{font-weight:800!important;color:var(--g800)!important;margin-right:10px!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_text_question{display:block!important;float:none!important;width:auto!important;height:auto!important;margin:0!important;padding:6px 18px 18px!important;background:#fff!important;border:0!important;border-radius:0 0 18px 18px!important;font-size:16px!important;line-height:1.6!important;color:var(--ink)!important;white-space:normal!important;text-align:left!important;overflow:visible!important}
  html.itpeM.itpeM-fit.itpeKM .curriculum_text_question > span:first-child{display:none!important}
  html.itpeM.itpeM-fit.itpeKM .divider-bold{margin:18px 0 0!important;border:0!important;height:0!important}
  html.itpeM.itpeM-fit.itpeKM .comment_box{margin-top:20px!important}
  html.itpeM.itpeM-fit.itpeKM .comment_box h3{font-size:16px!important;margin:0 0 10px!important}
  html.itpeM.itpeM-fit.itpeKM .comment_box .write_box{display:flex!important;gap:8px;float:none!important;width:auto!important;height:auto!important;margin:0 0 12px!important}
  html.itpeM.itpeM-fit.itpeKM .comment_box textarea{flex:1;width:auto!important;height:88px!important;padding:10px 12px!important;border:1px solid var(--line)!important;border-radius:12px!important;font-size:16px!important;background:#fff!important}
  html.itpeM.itpeM-fit.itpeKM .comment_box .write_box button{flex:none;width:68px!important;height:auto!important;border-radius:12px!important;font-size:14px!important;font-weight:700}
  html.itpeM.itpeM-fit.itpeKM .comment_box dl{display:block!important;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px!important;margin:0 0 8px!important}
  html.itpeM.itpeM-fit.itpeKM .comment_box dt,html.itpeM.itpeM-fit.itpeKM .comment_box dd{float:none!important;width:auto!important;margin:0!important;padding:0!important;font-size:14px!important;line-height:1.55}
  html.itpeM.itpeM-fit.itpeKM .comment_box dt .info{font-size:12px!important;color:var(--ink3)!important;margin-bottom:4px}
  html.itpeM.itpeM-fit.itpeKM .comment_box dt .info .bar{display:none!important}
  /* 검색 조건 · 수정 화면의 표 → 위아래로 쌓기 */
  html.itpeM.itpeM-fit.itpeKM .itpeM-tw:has(> table.board_tbl){overflow:visible!important;margin:0!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl,html.itpeM.itpeM-fit.itpeKM table.board_tbl > tbody,html.itpeM.itpeM-fit.itpeKM table.board_tbl > tbody > tr,html.itpeM.itpeM-fit.itpeKM table.board_tbl > tbody > tr > th,html.itpeM.itpeM-fit.itpeKM table.board_tbl > tbody > tr > td{display:block!important;width:auto!important;height:auto!important;border:0!important;background:none!important;padding:0!important;text-align:left!important}
  html.itpeM.itpeM-fit.itpeKM .itpeM-tw.km-tw{overflow:visible!important;margin:0!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl colgroup{display:none!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl > tbody > tr{margin:0 0 14px!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl > tbody > tr > th{font-size:13px!important;font-weight:700;color:var(--ink2)!important;margin:0 0 6px!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl td > div,html.itpeM.itpeM-fit.itpeKM table.board_tbl .maxw1000{display:flex!important;flex-wrap:wrap;gap:8px;width:auto!important;max-width:none!important;float:none!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl select,html.itpeM.itpeM-fit.itpeKM table.board_tbl input[type=text],html.itpeM.itpeM-fit.itpeKM table.board_tbl input:not([type]),html.itpeM.itpeM-fit.itpeKM table.board_tbl input[type=search]{flex:1 1 100%;width:100%!important;max-width:none!important;height:46px!important;margin:0!important;padding:0 12px!important;border:1px solid var(--line)!important;border-radius:12px!important;background-color:#fff!important;font-size:16px!important;color:var(--ink)!important}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl textarea{width:100%!important;min-height:160px!important;padding:12px!important;border:1px solid var(--line)!important;border-radius:12px!important;font-size:16px!important;line-height:1.6}
  html.itpeM.itpeM-fit.itpeKM table.board_tbl button,html.itpeM.itpeM-fit.itpeKM table.board_tbl input[type=button],html.itpeM.itpeM-fit.itpeKM table.board_tbl input[type=submit]{height:44px!important;padding:0 16px!important;border-radius:12px!important;font-size:14px!important;font-weight:700}
  html.itpeM.itpeM-fit.itpeKM .board_box .btn_box .left{font-size:13px!important;display:flex!important;align-items:center;gap:6px;flex-wrap:wrap}
  html.itpeM.itpeM-fit.itpeKM .board_box .btn_box select{height:34px!important;font-size:14px!important;border-radius:8px!important}
  /* CKEditor */
  html.itpeKM .ck.ck-editor{width:100%!important;max-width:100%!important}
  html.itpeKM .ck.ck-editor__editable{min-height:55vh!important;font-size:16px!important;line-height:1.65!important;padding:4px 14px!important}
  html.itpeKM .ck.ck-editor__editable img{max-width:100%!important;height:auto!important}
  html.itpeKM .ck.ck-editor__editable figure.table{overflow-x:auto;display:block}
  html.itpeKM .ck.ck-sticky-panel__content_sticky{top:56px!important}
  html.itpeKM .ck.ck-toolbar .ck-button{min-width:36px;min-height:36px}
  /* 수정 화면: 저장 버튼을 아래에 고정 */
  html.itpeKM-edit .m-tabbar{display:none!important}
  html.itpeM.itpeM-fit.itpeKM-edit #container{padding-bottom:110px!important}
  html.itpeM.itpeM-fit.itpeKM-edit form .btn_box,html.itpeM.itpeM-fit.itpeKM-edit .board_box > .btn_box,html.itpeM.itpeM-fit.itpeKM-edit .km-save{position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:9995!important;display:flex!important;gap:10px;margin:0!important;padding:10px 14px calc(10px + env(safe-area-inset-bottom))!important;background:rgba(255,255,255,.97)!important;border-top:1px solid var(--line)!important;width:auto!important;height:auto!important;float:none!important}
  html.itpeM.itpeM-fit.itpeKM-edit #container form .btn_box,html.itpeM.itpeM-fit.itpeKM-edit #container .board_box > .btn_box{padding-left:14px!important;padding-right:14px!important;margin:0!important}
  html.itpeM.itpeM-fit.itpeKM-edit form .btn_box > div,html.itpeM.itpeM-fit.itpeKM-edit .board_box > .btn_box > div{display:flex!important;gap:8px;float:none!important;margin:0!important;width:auto!important}
  html.itpeM.itpeM-fit.itpeKM-edit form .btn_box .right,html.itpeM.itpeM-fit.itpeKM-edit .board_box > .btn_box .right{flex:1}
  html.itpeM.itpeM-fit.itpeKM-edit form .btn_box button,html.itpeM.itpeM-fit.itpeKM-edit .board_box > .btn_box button,html.itpeM.itpeM-fit.itpeKM-edit form .btn_box input[type=button],html.itpeM.itpeM-fit.itpeKM-edit form .btn_box a{-webkit-appearance:none;appearance:none;height:50px!important;padding:0 18px!important;border-radius:14px!important;font-size:16px!important;font-weight:800;border:1px solid var(--line)!important;background:#fff!important;color:var(--ink)!important;width:auto!important;display:inline-flex!important;align-items:center;justify-content:center}
  html.itpeM.itpeM-fit.itpeKM-edit form .btn_box .right button,html.itpeM.itpeM-fit.itpeKM-edit .board_box > .btn_box .right button,html.itpeM.itpeM-fit.itpeKM-edit form .btn_box .right a{flex:1;width:100%!important;background:var(--g800)!important;border-color:var(--g800)!important;color:#fff!important}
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
    const name = loggedIn ? (($$('.mem_list li').map(txt).find(t => t && !/로그아웃|회원가입|로그인|마이페이지/.test(t))) || '').replace(/\s*님$/, '') : '';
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
      mypage: (findA(/^마이페이지$/) && href(findA(/^마이페이지$/))) || '/mypage/main.do',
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
    const tab = (k, h, ic, t) => `<a class="${active === k ? 'm-on' : ''}" href="${esc(h)}" ${h === '#menu' ? 'data-open="menu"' : ''}>${ic}${t}</a>`;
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
      <div class="m-seg"><a class="${S.mode === 'on' ? 'm-on' : ''}" href="/Main.do?menuType=on">온라인 강의</a><a class="${S.mode === 'off' ? 'm-on' : ''}" href="/Main.do?menuType=off">오프라인 강의</a></div>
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
      <div class="m-seg"><a class="${S.mode === 'on' ? 'm-on' : ''}" href="/Main.do?menuType=on">온라인 강의</a><a class="${S.mode === 'off' ? 'm-on' : ''}" href="/Main.do?menuType=off">오프라인 강의</a></div>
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


  // ---------- 마이페이지 (내 강의실) ----------
  // 표의 머리글(제목, 학습기간, 진도율 …)을 기준으로 읽어서 클래스 이름이 바뀌어도 버티게 합니다.
  const headsOf = t => $$('thead th', t).map(txt);
  const tablesWith = (...words) => $$('#container table').filter(t => { const h = headsOf(t).join('|'); return words.every(w => h.indexOf(w) >= 0); });
  const col = (heads, re) => heads.findIndex(h => re.test(h));
  const ddayOf = s => {
    const m = String(s).match(/(\d{4})[-.](\d{2})[-.](\d{2})\s*$/);
    if (!m) return null;
    const end = new Date(+m[1], +m[2] - 1, +m[3]); const now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.round((end - now) / 864e5);
  };
  const clickProxy = new Map(); let proxyId = 0; let lessonsNow = [];
  const proxy = el => { if (!el) return ''; const id = 'p' + (++proxyId); clickProxy.set(id, el); return id; };
  const sideMenu = () => {
    const links = $$('#left_wrap ul li a');
    if (!links.length) return '';
    return `<div class="m-subnav">${links.map(a => `<a class="m-chip ${a.closest('li.active') || a.classList.contains('active') || a.classList.contains('on') ? 'm-on' : ''}" href="${esc(href(a))}">${esc(txt(a))}</a>`).join('')}</div>`;
  };

  function mypage(S) {
    const courseTables = tablesWith('진도율');
    if (!courseTables.length) return '';
    const tabNames = $$('#main_wrap a, #main_wrap li, #main_wrap button').map(txt).filter(t => /과정$/.test(t) && t.length < 30);
    const uniqTabs = tabNames.filter((t, i) => tabNames.indexOf(t) === i).map(t => t.replace(/\s*▪\s*/g, ' · '));
    const groups = courseTables.map((t, gi) => {
      const h = headsOf(t);
      const iT = col(h, /제목|과정/), iP = col(h, /학습기간|기간/), iR = col(h, /진도/), iS = col(h, /상태/);
      const rows = $$('tbody tr', t).map(tr => {
        const td = $$(':scope > td', tr);
        if (td.length < 3) return null;
        const btn = $('button, a[onclick], input[type=button]', td[td.length - 1]) || $('button, a[onclick]', tr);
        const period = txt(td[iP]);
        return { t: txt(td[iT]), period, rate: parseFloat(txt(td[iR])) || 0, rateTxt: txt(td[iR]), st: txt(td[iS]), dday: ddayOf(period), go: proxy(btn) };
      }).filter(Boolean);
      return { name: uniqTabs[gi] || (gi ? '모의고사 · 기출 · FR' : '이론 과정'), rows, hidden: $$('tbody tr', t).map(tr => getComputedStyle(tr).display === 'none') };
    });
    // 한 표에 두 탭의 줄이 같이 들어 있고 숨김으로 나누는 경우: 숨겨진 줄을 두 번째 탭으로
    if (groups.length && groups[0].hidden.some(Boolean) && groups[0].hidden.some(h => !h) && (!groups[1] || !groups[1].rows.length)) {
      const g0 = groups[0]; const vis = [], hid = [];
      $$('tbody tr', courseTables[0]).forEach((tr, i) => { const r = g0.rows[i]; if (r) (getComputedStyle(tr).display === 'none' ? hid : vis).push(r); });
      g0.rows = vis;
      if (groups[1]) groups[1].rows = hid; else groups.push({ name: uniqTabs[1] ? uniqTabs[1] : '모의고사 · 기출 · FR', rows: hid });
    }
    const all = groups.reduce((a, g) => a.concat(g.rows), []);
    const ing = all.filter(r => /학습중/.test(r.st));
    const wait = all.filter(r => /대기/.test(r.st));
    const resume = ing.filter(r => r.rate > 0 && r.rate < 100).sort((a, b) => b.rate - a.rate)[0] || ing[0];

    const qnaT = tablesWith('분류', '등록일')[0] || tablesWith('제목', '등록일', '상태')[0];
    const qna = qnaT ? $$('tbody tr', qnaT).map(tr => {
      const h = headsOf(qnaT), td = $$(':scope > td', tr); if (td.length < 3) return null;
      const a = $('a', td[col(h, /제목/)]) || $('a', tr);
      return { t: txt(td[col(h, /제목/)]), d: txt(td[col(h, /등록일/)]), st: txt(td[col(h, /상태/)]), h: a ? href(a) : '', go: a ? '' : proxy(tr) };
    }).filter(Boolean) : [];
    const cbtHead = $$('#main_wrap h1, #main_wrap h2, #main_wrap h3, #main_wrap h4, #main_wrap strong, #main_wrap .tlt').find(e => /CBT/.test(txt(e)));
    let cbtRows = [];
    if (cbtHead) {
      let n = cbtHead; let t = null;
      for (let i = 0; i < 8 && n && !t; i++) { n = n.nextElementSibling || (n.parentElement && n.parentElement.nextElementSibling); if (n) t = n.tagName === 'TABLE' ? n : $('table', n); }
      if (t) cbtRows = $$('tbody tr', t).filter(tr => $$('td', tr).length > 2).map(tr => ({ t: txt($$('td', tr)[1] || tr), go: proxy($('button, a', tr)) }));
    }

    const card = r => `<div role="button" tabindex="0" class="m-card m-mc ${/대기/.test(r.st) ? 'wait' : ''}" data-proxy="${r.go}">
      <div class="top"><span class="m-st ${/학습중/.test(r.st) ? 'm-on' : ''}">${esc(r.st || '수강')}</span>${r.dday != null ? `<span class="dd ${r.dday <= 7 ? 'warn' : ''}">${r.dday >= 0 ? 'D-' + r.dday : '종료'}</span>` : ''}</div>
      <h4>${esc(r.t)}</h4><p class="meta">${esc(r.period)}</p>
      ${/대기/.test(r.st) ? '' : `<div class="m-pbar"><i style="width:${Math.min(100, r.rate)}%"></i></div><div class="pi"><span>${r.rate ? '진도율' : '아직 시작 전이에요'}</span><b>${esc(r.rateTxt)}</b></div>`}
    </div>`;
    const tabs = groups.length > 1 ? `<div class="m-tabs">${groups.map((g, i) => `<button type="button" class="${i ? '' : 'm-on'}" data-tab="${i}">${esc(g.name)}<span>${g.rows.length}</span></button>`).join('')}</div>` : '<div class="m-tabs"><button class="m-on" type="button">수강중인 과정</button></div>';

    return `${sideMenu()}
      <div class="m-me"><div class="av">${esc((S.name || '나')[0])}</div><div><b>${esc(S.name || '내 강의실')}</b><p>수강중인 과정 ${all.length}개</p></div></div>
      <div class="m-card m-stats"><div><b>${ing.length}</b><span>학습중</span></div><div><b>${wait.length}</b><span>학습대기</span></div><div><b>${qna.length}</b><span>내 문의</span></div></div>
      ${resume ? `<div role="button" tabindex="0" class="m-resume" data-proxy="${resume.go}"><small>이어서 학습하기</small><h4>${esc(resume.t)}</h4>
        <div class="bar"><i style="width:${Math.min(100, resume.rate)}%"></i></div>
        <div class="row"><span>진도율 ${esc(resume.rateTxt)}${resume.dday != null ? ' · 종료까지 ' + resume.dday + '일' : ''}</span><span class="m-play">▶ 강의실 입장</span></div></div>` : ''}
      ${tabs}
      ${groups.map((g, i) => `<div class="m-tabpane" data-pane="${i}" ${i ? 'hidden' : ''}>${g.rows.length ? g.rows.map(card).join('') : '<div class="m-card m-empty">수강중인 과정이 없어요.</div>'}</div>`).join('')}
      ${cbtHead ? `<div class="m-sec"><div class="m-h"><h3>CBT 테스트</h3></div>${cbtRows.length ? `<div class="m-card m-list">${cbtRows.map(r => `<a href="#" data-proxy="${r.go}"><p>${esc(r.t)}</p></a>`).join('')}</div>` : '<div class="m-card m-empty">신청한 CBT 테스트가 없어요.</div>'}</div>` : ''}
      ${qna.length ? `<div class="m-sec"><div class="m-h"><h3>내 Q&amp;A</h3><a href="${esc(S.qna)}">문의하기 ›</a></div><div class="m-card m-list">${qna.map(q => `<a href="${esc(q.h || '#')}" ${q.go ? `data-proxy="${q.go}"` : ''}><p>${esc(q.t)}</p><small class="${/완료/.test(q.st) ? 'ok' : ''}">${esc(q.st || q.d)}</small></a>`).join('')}</div></div>` : ''}
    `;
  }

  // ---------- 강의실 입장 (차시 목록) ----------
  function classroom(S) {
    const lt = tablesWith('차시')[0];
    if (!lt) return '';
    const h = headsOf(lt);
    const iN = col(h, /^차시$/), iT = col(h, /강의명|제목/), iF = col(h, /교안|자료/), iTm = col(h, /학습시간|시간/), iB = [/학습수강/, /수강|강의듣기|보기/].map(r => col(h, r)).find(i => i >= 0), iS = col(h, /상태/);
    const lessons = $$('tbody tr', lt).map(tr => {
      const td = $$(':scope > td', tr); if (td.length < 3) return null;
      const btns = iB != null && iB >= 0 ? $$('button, a[onclick], input[type=button]', td[iB]) : $$('button', tr);
      const files = iF >= 0 ? $$('a', td[iF]).map((a, k) => { const img = $('img', a); const lab = (img && (img.alt || img.src.split('/').pop())) || txt(a) || '교안'; return { lab: /pdf/i.test(lab) ? 'PDF' : /hwp|한글/i.test(lab) ? '한글' : /ppt/i.test(lab) ? 'PPT' : '교안 ' + (k + 1), go: proxy(a) }; }) : [];
      const tm = txt(td[iTm]); const m = tm.match(/(\d+)분\s*(\d+)초\s*\/\s*(\d+)분/);
      const pct = m ? Math.min(100, Math.round(((+m[1]) * 60 + (+m[2])) / ((+m[3]) * 60) * 100)) : 0;
      return { no: txt(td[iN]), t: txt(td[iT]), tm, pct, st: txt(td[iS]), files, btns: btns.map(b => ({ lab: txt(b) || b.value || '재생', go: proxy(b) })) };
    }).filter(Boolean);
    const modes = []; lessons.forEach(l => l.btns.forEach(b => { if (modes.indexOf(b.lab) < 0) modes.push(b.lab); }));
    const saved = localStorage.getItem('itpePlayer');
    const mode = modes.indexOf(saved) >= 0 ? saved : (modes.indexOf('모바일') >= 0 ? '모바일' : modes[0]);
    const label = { '웹기반': '웹 플레이어', '모바일': '모바일 저화질', '학습하기': '유튜브', '설치': '앱(구간반복)' };
    const head = $$('#main_wrap h1, #main_wrap h2, #main_wrap h3, #main_wrap .tlt').map(txt).find(t => t.length > 8 && !/마이페이지/.test(t)) || '강의실';
    const info = k => { const el = $$('#main_wrap th, #main_wrap dt, #main_wrap span, #main_wrap strong, #main_wrap td').find(e => txt(e) === k); return el && el.nextElementSibling ? txt(el.nextElementSibling) : ''; };
    const total = info('총차시'), prog = info('나의 진도'), start = info('시작일'), end = info('종료일');
    const thumb = $$('#main_wrap img').find(i => i.naturalWidth > 80 || i.width > 80);
    const next = lessons.find(l => !/완료/.test(l.st)) || lessons[0];
    lessonsNow = lessons;
    const playFor = l => { const b = l.btns.find(x => x.lab === mode) || l.btns[0]; return b ? b.go : ''; };
    const back = $$('#left_wrap ul li a').find(a => /수강과정|메인/.test(txt(a)));
    return `
      <div class="m-ch">
        ${thumb ? `<img src="${esc(thumb.getAttribute('src'))}" alt="">` : ''}
        <div><h3>${esc(head.replace(/^\[[^\]]+\]\s*/, ''))}</h3>${/^\[/.test(head) ? `<span class="m-tag">${esc(head.match(/^\[([^\]]+)\]/)[1])}</span>` : ''}</div>
      </div>
      <div class="m-dgrid"><div><span>나의 진도</span><b>${esc(prog || '-')}</b></div><div><span>총 차시</span><b>${esc(total || lessons.length + '차시')}</b></div><div><span>종료일</span><b class="${/D-\d{1,2}\]/.test(end) ? 'pink' : ''}">${esc((end.match(/D-\d+/) || [end])[0] || '-')}</b></div></div>
      ${start || end ? `<p class="m-meta">${esc(start)} 시작 · ${esc(end.replace(/\[.*\]/, '').trim())} 종료</p>` : ''}
      ${modes.length > 1 ? `<div class="m-pmode">${modes.map(x => `<button type="button" class="${x === mode ? 'm-on' : ''}" data-mode="${esc(x)}">${esc(label[x] || x)}</button>`).join('')}</div><p class="m-phint">어느 플레이어로 보셔도 같은 내용이에요. 데이터가 느리면 모바일 저화질을 고르세요.</p>` : ''}
      <div class="m-sec"><div class="m-h"><h3>차시 목록</h3>${back ? `<a href="${esc(href(back))}">내 강의 목록 ›</a>` : ''}</div>
      ${lessons.map(l => `<div class="m-card m-lesson ${/완료/.test(l.st) ? 'done' : ''} ${l === next ? 'now' : ''}">
        <div class="no">${esc(l.no)}</div>
        <div class="lb"><b>${esc(l.t)}</b><p>${esc(l.tm)}${l.st ? ` · <span class="${/완료/.test(l.st) ? 'ok' : 'pink'}">${esc(l.st)}</span>` : ''}</p>
          <div class="m-pbar"><i style="width:${l.pct}%"></i></div>
          ${l.files.length ? `<div class="files">${l.files.map(f => `<a href="#" data-proxy="${f.go}">${esc(f.lab)}</a>`).join('')}</div>` : ''}</div>
        <button type="button" class="m-lplay" aria-label="재생" data-proxy="${playFor(l)}" data-lesson="${lessons.indexOf(l)}">▶</button>
      </div>`).join('')}</div>
      ${next ? `<div class="m-nextbar"><div><small>${/완료/.test(next.st) ? '다시 보기' : '다음 차시'}</small><b>${esc(next.t)}</b></div><button type="button" class="m-btn" data-proxy="${playFor(next)}" data-lesson="${lessons.indexOf(next)}">재생</button></div>` : ''}
    `;
  }


  // ---------- 화면 구조 복사 (개발용) ----------
  // 주소 끝에 #itpedump 를 붙이면 이 페이지의 HTML 뼈대(태그, id, class, 짧은 글자)를 복사할 수 있습니다.
  // 입력창에 적힌 값은 넣지 않습니다.
  function dumpTool() {
    if (!/itpedump/.test(location.hash)) return;
    const sig = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 4).join('.') : '');
    const out = [];
    const walk = (e, d) => {
      if (d > 16 || out.length > 1800 || /^(itpeM|itpeDump|itpeBar|gnb|footer_wrap|quick_gnb)$/.test(e.id) || (e.classList && /header_wrap|menu_wrap2|all_category_container|mem_list/.test(e.className))) return;
      const kids = Array.from(e.children).filter(k => !/^(SCRIPT|STYLE|LINK|META|NOSCRIPT|BR|PATH|DEFS|G)$/i.test(k.tagName));
      let extra = '';
      if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.tagName)) extra = ' [' + ['type', 'name', 'placeholder', 'onclick'].map(a => e.getAttribute(a) ? a + '=' + e.getAttribute(a).slice(0, 40) : '').filter(Boolean).join(' ') + ']';
      if (e.tagName === 'A') extra = ' →' + (e.getAttribute('href') || '').slice(0, 60) + (e.getAttribute('onclick') ? ' onclick=' + e.getAttribute('onclick').slice(0, 40) : '');
      if (e.tagName === 'IFRAME') extra = ' src=' + (e.getAttribute('src') || '').slice(0, 80);
      const own = Array.from(e.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').replace(/\s+/g, ' ').slice(0, 24);
      out.push('  '.repeat(d) + sig(e) + (kids.length ? ' [' + kids.length + ']' : '') + extra + (own && !/^(TEXTAREA)$/.test(e.tagName) ? ' "' + own + '"' : ''));
      const seen = {};
      kids.forEach(k => { const s = sig(k); seen[s] = (seen[s] || 0) + 1; if (seen[s] <= 2) walk(k, d + 1); else if (seen[s] === 3) out.push('  '.repeat(d + 1) + '… ' + s + ' 반복'); });
    };
    const text = location.pathname + location.search.replace(/(mKey|pswd)=[^&]*/g, '$1=…') + '\n' + (() => { walk(document.body, 0); return out.join('\n'); })();
    const box = document.createElement('div'); box.id = 'itpeDump';
    box.style.cssText = 'position:fixed;inset:auto 8px 80px 8px;z-index:2147483646;background:#fff;border:2px solid #37512F;border-radius:14px;padding:10px;font:13px sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3)';
    box.innerHTML = '<b>화면 구조 복사</b> <span style="color:#888">(' + out.length + '줄)</span><textarea readonly style="display:block;width:100%;height:120px;margin:8px 0;font:11px monospace"></textarea><button type="button" style="height:40px;padding:0 16px;border-radius:10px;border:0;background:#37512F;color:#fff;font-weight:700">복사하기</button> <button type="button" data-x style="height:40px;padding:0 12px;border:0;background:none">닫기</button>';
    box.querySelector('textarea').value = text;
    box.querySelector('button').onclick = () => {
      const ta = box.querySelector('textarea');
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).catch(() => { ta.select(); document.execCommand('copy'); })
        .finally(() => { box.querySelector('button').textContent = '복사됨'; });
    };
    box.querySelector('[data-x]').onclick = () => box.remove();
    document.body.appendChild(box);
  }


  // ---------- 지식관리 (/main/portal/) ----------
  // 왼쪽 토픽 트리는 "목차" 시트로, 검색·제목·기출 카드·수정 화면은 휴대폰 크기로.
  function knowledge() {
    const html = document.documentElement;
    html.classList.add('itpeKM');
    const edit = /modify|insert|write|regist/i.test(P) || !!$('.ck-editor, .ck-body-wrapper, textarea[name*="cnte" i]');
    if (edit && /modify|insert|write|regist/i.test(P)) html.classList.add('itpeKM-edit');
    const left = $('#left_wrap'), main = $('#main_wrap');
    if (!left || !main) return;
    // 목차 시트 머리
    const head = document.createElement('div'); head.className = 'km-head';
    head.innerHTML = '<div class="km-row"><b>지식관리 목차</b><a href="/main/portal/managePortal.do?first=true">내 지식관리</a><button type="button" data-km-close>닫기</button></div>'
      + '<input type="search" placeholder="토픽 이름으로 찾기 (예: HPA, AI Act)" autocomplete="off" aria-label="토픽 찾기">';
    left.insertBefore(head, left.firstChild);
    const empty = document.createElement('div'); empty.className = 'km-empty'; empty.textContent = '일치하는 토픽이 없어요.'; empty.style.display = 'none';
    left.appendChild(empty);
    const open = () => {
      html.classList.add('itpeKM-open');
      const act = $('.sublnb li.active', left) || $('#lnb > li.active', left);
      if (act) setTimeout(() => { left.scrollTop = Math.max(0, act.offsetTop - 140); }, 30);
    };
    const close = () => html.classList.remove('itpeKM-open');
    head.querySelector('[data-km-close]').onclick = close;
    // 토픽 이름으로 걸러 보기
    const q = head.querySelector('input');
    q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase();
      let any = false;
      $$('#lnb > li', left).forEach(cat => {
        const sub = $('.sublnb', cat);
        let hit = 0;
        if (sub) $$('li', sub).forEach(li => { const ok = !v || txt(li).toLowerCase().includes(v); li.classList.toggle('km-hide', !ok); if (ok) hit++; });
        cat.classList.toggle('km-hide', !!v && !hit);
        if (sub) sub.classList.toggle('km-show', !!v && !!hit);
        if (v && hit) any = true;
      });
      empty.style.display = v && !any ? '' : 'none';
    });
    q.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const first = $$('#lnb .sublnb li', left).find(li => !li.classList.contains('km-hide') && txt(li).toLowerCase().includes(q.value.trim().toLowerCase()));
      const a = first && $('a', first); if (a) location.href = a.href;
    });
    // 본문 위: 목차 / 검색 / 내 지식관리 바로가기
    const bar = document.createElement('div'); bar.className = 'km-bar';
    bar.innerHTML = '<button type="button" class="km-open">☰ 목차</button>'
      + '<a href="/main/portal/managePortal.do?first=true">내 지식관리</a>'
      + '<a href="/main/portal/managePortalKeyword.do?first=true">토픽관리</a>';
    bar.querySelector('.km-open').onclick = open;
    main.insertBefore(bar, main.firstChild);
    // 검색창: 엔터로 바로 검색
    const st = $('#searchTopic');
    if (st) { st.setAttribute('placeholder', '키워드 검색'); st.setAttribute('enterkeyhint', 'search'); }
    // 수정 화면: 표 안 입력칸이 옆으로 넘치지 않게 래퍼 해제
    $$('.itpeM-tw > table.board_tbl').forEach(t => t.parentElement.classList.add('km-tw'));
  }

  // ---------- 페이지별 처리 ----------
  const routes = [
    { test: () => /^\/($|Main\.do|index)/i.test(P), full: true, active: 'home', render: home },
    { test: () => /^\/mypage\/main\.do/i.test(P), full: true, active: 'my', render: mypage },
    { test: () => /^\/mypage\/classRoom\.do/i.test(P), full: true, active: 'my', render: classroom },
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
      if (e.target.closest('[data-pc]')) { e.preventDefault(); setPref('0'); return; }
      const px = e.target.closest('[data-proxy]');
      if (px && px.dataset.proxy && clickProxy.has(px.dataset.proxy)) { e.preventDefault(); clickProxy.get(px.dataset.proxy).click(); return; }
      const tb = e.target.closest('[data-tab]');
      if (tb) {
        $$('[data-tab]', root).forEach(b => b.classList.toggle('m-on', b === tb));
        $$('[data-pane]', root).forEach(p => { p.hidden = p.dataset.pane !== tb.dataset.tab; });
        return;
      }
      const md = e.target.closest('[data-mode]');
      if (md) {
        const m = md.dataset.mode; localStorage.setItem('itpePlayer', m);
        $$('[data-mode]', root).forEach(b => b.classList.toggle('m-on', b === md));
        $$('[data-lesson]', root).forEach(b => { const l = lessonsNow[+b.dataset.lesson]; const x = l && (l.btns.find(y => y.lab === m) || l.btns[0]); if (x) b.dataset.proxy = x.go; });
      }
    });
  }


  // 사이트 CSS가 우리 화면을 덮어쓰지 않도록 .m-* 규칙을 모두 #itpeM 안으로 한정 (우선순위를 높임)
  function scopeCSS(css) {
    return css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[{}])(\s*)([^{}@]+?)\{/g, (m, a, b, sel) =>
      a + b + sel.split(',').map(x => { x = x.trim(); return /^\.m-|^\.itpe(?!M-)/.test(x) ? ':is(#itpeM,#itpeBar) ' + x : x; }).join(',') + '{');
  }
  // 사이트의 a / nav / ul 기본 스타일을 무력화 (우리 클래스 규칙이 이것보다 우선함)
  const BASE = `
  #itpeM a,#itpeBar a{position:static;width:auto;height:auto;min-height:0;margin:0;padding:0;border:0;background-color:transparent;font-size:inherit;font-weight:inherit;line-height:inherit;color:inherit;text-decoration:none;text-indent:0;overflow:visible;float:none;box-shadow:none;letter-spacing:inherit}
  #itpeM a::before,#itpeM a::after,#itpeM nav::before,#itpeM nav::after,#itpeM li::before,#itpeM li::after{content:none}
  #itpeM nav,#itpeM ul,#itpeM ol,#itpeM li{position:static;inset:auto;overflow:visible;margin:0;padding:0;list-style:none;width:auto;height:auto;float:none;border:0;background:none}
  #itpeM span,#itpeM small,#itpeM b,#itpeM strong,#itpeM em,#itpeM i,#itpeBar span{display:inline;width:auto;height:auto;margin:0;padding:0;border:0;background:none;position:static;font-size:inherit;line-height:inherit;color:inherit;overflow:visible}
  #itpeBar{display:contents}
  #itpeBar button{-webkit-appearance:none;appearance:none;background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;height:auto;width:auto;border-radius:0;box-shadow:none}
  `;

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
      const bw = document.createElement('div'); bw.id = 'itpeBar'; bw.appendChild(bar);
      document.body.insertBefore(bw, root);
    }
    bind(document.body);
    if (window.top !== window) $$('a[href^="tel:"]').forEach(a => a.target = '_top');
    $$('.layer_box.pop').forEach(p => p.style.display = 'none');
    if (/^\/main\/portal\//i.test(P)) try { knowledge(); } catch (e) { console.warn('[ITPE 모바일] 지식관리', e); }
    try { dumpTool(); } catch (e) {}
    addEventListener('hashchange', () => { if (!$('#itpeDump')) try { dumpTool(); } catch (e) {} });
    try { fitHero(); } catch (e) {}
  }

  // 홈 배너: 원래 이미지 비율 그대로 (글자가 잘리지 않게 이미지를 통째로 보여 줌)
  function fitHero() {
    $$('#itpeM .m-hero a').forEach(a => {
      const m = /url\(['"]?(.*?)['"]?\)/.exec(a.style.backgroundImage || '');
      if (!m) return;
      const im = new Image();
      im.onload = () => { if (im.naturalWidth && im.naturalHeight) a.style.setProperty('--r', im.naturalWidth + '/' + im.naturalHeight); };
      im.src = m[1];
    });
  }

  // ---------- 시작 ----------
  if (!ON) {
    if (!isPlayer) {
      const add = () => {
        if (!document.body || $('.m-fab')) return;
        const st = document.createElement('style'); st.textContent = CSS.split('/* 메뉴 서랍 */')[0].replace(/html\.itpeM[^{]*\{[^}]*\}/g, '') + '.m-fab{position:fixed;right:16px;bottom:16px;z-index:99999;background:#4A9418;color:#fff;font:700 13px/1 sans-serif;padding:12px 16px;border-radius:999px;border:0;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}';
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
    const st = document.createElement('style'); st.id = 'itpeM-css'; st.textContent = scopeCSS(CSS) + BASE; head.appendChild(st);
    document.documentElement.classList.add('itpeM');
  };
  if (isPlayer) {
    // ---------- 동영상 플레이어 ----------
    // 원래 플레이어(진도 저장 등)는 그대로 두고, 영상만 화면에 꽉 차게 보이게 합니다.
    // 가로로 돌리면 전체 화면, 세로일 때는 위에 영상, 아래에 큰 조작 버튼을 둡니다.
    const head = document.head || document.documentElement;
    let vp = document.querySelector('meta[name=viewport]');
    if (!vp) { vp = document.createElement('meta'); vp.name = 'viewport'; head.appendChild(vp); }
    vp.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    const PCSS = `
      html.itpeP,html.itpeP body{margin:0!important;min-width:0!important;width:100%!important;height:100%!important;overflow:hidden!important;background:#000!important}
      #itpeP{position:fixed;inset:0;z-index:2147483000;background:#0b0d0a;color:#fff;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;display:flex;flex-direction:column}
      #itpeP *{box-sizing:border-box}
      #itpeP .pt{display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;min-height:52px}
      #itpeP .pt b{flex:1;font-size:14px;font-weight:700;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      #itpeP button{font:inherit;color:#fff;background:rgba(255,255,255,.1);border:0;border-radius:12px;cursor:pointer;-webkit-tap-highlight-color:transparent;width:auto!important;height:auto!important;min-width:0!important;line-height:1.2!important;white-space:nowrap!important;margin:0!important;float:none!important;display:inline-flex!important;align-items:center;justify-content:center}
      #itpeP .pt button{height:34px!important;padding:0 12px;font-size:12.5px;font-weight:700}
      #itpeP .stage{width:100vw;aspect-ratio:16/9;background:#000;flex:none}
      #itpeP .ctl{padding:16px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:14px}
      #itpeP .seek{display:flex;align-items:center;gap:10px;font-size:12px;color:#B9C2B3;font-variant-numeric:tabular-nums}
      #itpeP .seek input{flex:1;accent-color:#7CC242;height:28px}
      #itpeP .row{display:flex;align-items:center;justify-content:center;gap:14px}
      #itpeP .row button{width:56px!important;height:56px!important;border-radius:50%;font-size:13px;font-weight:800}
      #itpeP .row .pp{width:76px!important;height:76px!important;background:#7CC242;color:#16210f;font-size:26px}
      #itpeP .opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
      #itpeP .opts button{height:40px!important;padding:0 14px;font-size:13px;font-weight:700}
      #itpeP .opts button.m-on{background:#7CC242;color:#16210f}
      #itpeP .hint{font-size:12px;color:#8C9688;text-align:center;margin:0}
      video.itpeP-v{position:fixed!important;z-index:2147483001!important;left:0!important;top:var(--itpeP-top,60px)!important;width:100vw!important;height:56.25vw!important;max-width:none!important;max-height:none!important;margin:0!important;transform:none!important;background:#000!important;object-fit:contain!important;display:block!important;visibility:visible!important;opacity:1!important}
      @media (orientation:landscape){
        #itpeP .pt,#itpeP .ctl{display:none}
        video.itpeP-v{top:0!important;height:100vh!important;height:100dvh!important}
      }
      #itpeP-off{position:fixed;right:10px;bottom:10px;z-index:2147483002;font:700 12px sans-serif;background:#37512F;color:#fff;border:0;border-radius:999px;padding:10px 14px}
    `;
    const fmt = t => { t = Math.max(0, Math.floor(t || 0)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
    const findVideo = () => {
      let best = null, area = 0;
      document.querySelectorAll('video').forEach(v => { const r = v.getBoundingClientRect(); const a = Math.max(1, r.width * r.height); if (a >= area) { area = a; best = v; } });
      return best;
    };
    const build = v => {
      if (document.getElementById('itpeP')) return;
      const st = document.createElement('style'); st.textContent = PCSS; head.appendChild(st);
      document.documentElement.classList.add('itpeP');
      const title = (document.querySelector('h1,h2,.title,.tlt') || {}).textContent || document.title || '강의';
      const root = document.createElement('div'); root.id = 'itpeP';
      root.innerHTML = `
        <div class="pt"><b></b><button type="button" data-a="close">닫기</button></div>
        <div class="stage"></div>
        <div class="ctl">
          <div class="seek"><span class="cur">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="재생 위치"><span class="dur">0:00</span></div>
          <div class="row"><button type="button" data-a="back">-10초</button><button type="button" class="pp" data-a="pp" aria-label="재생">▶</button><button type="button" data-a="fwd">+10초</button></div>
          <div class="opts">${[1, 1.25, 1.5, 1.75, 2].map(r => `<button type="button" data-rate="${r}">${r}x</button>`).join('')}<button type="button" data-a="full">⛶ 전체화면</button></div>
          <p class="hint">휴대폰을 가로로 돌리면 화면에 꽉 차게 보여요.</p>
        </div>`;
      root.querySelector('.pt b').textContent = title.replace(/\s+/g, ' ').trim();
      document.body.appendChild(root);
      v.classList.add('itpeP-v');
      v.controls = true;
      // 아이폰: playsinline이 없으면 재생할 때 시스템 전체화면으로 열림
      const place = () => { const s = root.querySelector('.stage'); document.documentElement.style.setProperty('--itpeP-top', s.getBoundingClientRect().top + 'px'); };
      place(); addEventListener('resize', place); addEventListener('orientationchange', () => setTimeout(place, 300));
      const rate = parseFloat(localStorage.getItem('itpeRate')) || 1;
      const setRate = r => { v.playbackRate = r; v.defaultPlaybackRate = r; localStorage.setItem('itpeRate', r); root.querySelectorAll('[data-rate]').forEach(b => b.classList.toggle('m-on', +b.dataset.rate === r)); };
      setRate(rate);
      v.addEventListener('loadedmetadata', () => setRate(parseFloat(localStorage.getItem('itpeRate')) || 1));
      v.addEventListener('ratechange', () => { if (Math.abs(v.playbackRate - (parseFloat(localStorage.getItem('itpeRate')) || 1)) > .01 && v.playbackRate > 0) localStorage.setItem('itpeRate', v.playbackRate); });
      const range = root.querySelector('input'), cur = root.querySelector('.cur'), dur = root.querySelector('.dur'), pp = root.querySelector('.pp');
      let dragging = false;
      const sync = () => {
        cur.textContent = fmt(v.currentTime); dur.textContent = fmt(v.duration);
        if (!dragging && v.duration) range.value = Math.round(v.currentTime / v.duration * 1000);
        pp.textContent = v.paused ? '▶' : '❚❚';
      };
      ['timeupdate', 'play', 'pause', 'durationchange', 'loadedmetadata'].forEach(e => v.addEventListener(e, sync)); sync();
      range.addEventListener('input', () => { dragging = true; if (v.duration) cur.textContent = fmt(range.value / 1000 * v.duration); });
      range.addEventListener('change', () => { if (v.duration) v.currentTime = range.value / 1000 * v.duration; dragging = false; });
      const full = () => {
        if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen && v.webkitEnterFullscreen());
        else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
      };
      root.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        const a = b.dataset.a;
        if (b.dataset.rate) setRate(+b.dataset.rate);
        else if (a === 'pp') { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }
        else if (a === 'back') v.currentTime = Math.max(0, v.currentTime - 10);
        else if (a === 'fwd') v.currentTime = Math.min(v.duration || 1e9, v.currentTime + 10);
        else if (a === 'full') full();
        else if (a === 'close') { if (history.length > 1) history.back(); else window.close(); }
      });
      const off = document.createElement('button'); off.id = 'itpeP-off'; off.textContent = '원래 플레이어';
      off.style.display = 'none';
      off.onclick = () => { root.remove(); v.classList.remove('itpeP-v'); document.documentElement.classList.remove('itpeP'); off.remove(); };
      document.body.appendChild(off);
      root.querySelector('.hint').insertAdjacentHTML('afterend', '<p class="hint"><a href="#" style="color:#7CC242" data-off>원래 플레이어로 보기</a></p>');
      root.querySelector('[data-off]').onclick = e => { e.preventDefault(); off.onclick(); };
    };
    const fallback = () => {
      // video 태그가 없는 플레이어(유튜브 등): 영상 영역만 폭에 맞춥니다.
      const st = document.createElement('style');
      st.textContent = 'html,body{min-width:0!important;width:100%!important;overflow-x:hidden!important;margin:0!important;background:#000}'
        + 'body *{max-width:100vw!important;box-sizing:border-box}'
        + 'iframe,embed,object{width:100vw!important;height:auto!important;aspect-ratio:16/9;display:block}'
        + 'img{height:auto!important}'
        + 'h1,h2,.title,.tlt{font-size:15px!important;line-height:1.4!important;padding:10px 12px!important;margin:0!important;color:#fff!important;background:#111!important;white-space:normal!important}';
      head.appendChild(st);
      document.querySelectorAll('iframe').forEach(f => { f.setAttribute('allowfullscreen', ''); f.setAttribute('allow', ((f.getAttribute('allow') || '') + '; fullscreen; autoplay').replace(/^; /, '')); });
    };
    let tries = 0;
    const look = () => {
      const v = findVideo();
      if (v) { try { build(v); } catch (e) { console.warn('[ITPE 모바일]', e); fallback(); } return; }
      if (++tries < 40) setTimeout(look, 250); else fallback();
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', look) : look();
    return;
  }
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
