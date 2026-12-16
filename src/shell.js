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
