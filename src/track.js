(function () {
  var h = location.hostname;
  var local = h === 'localhost' || h === '127.0.0.1';
  var lan = /^\d{1,3}(\.\d{1,3}){3}$/.test(h);
  var url = window.COZYSOFT_STATS_URL ||
    (local ? 'http://127.0.0.1:6100/stats/collect' :
     lan ? 'http://' + h + ':6100/stats/collect' :
     location.protocol + '//cozysoft.kr/stats/collect');
  function text(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  try {
    var para = document.querySelector('article p, .markdown p, main p');
    var summary = text(para).slice(0, 200);
    var title = (document.title || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    fetch(url, { method: 'POST', body: location.pathname + '\n' + title + '\n' + summary, mode: 'no-cors', keepalive: true, credentials: 'omit' });
  } catch (e) {}
})();
