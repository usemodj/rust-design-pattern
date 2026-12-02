(function () {
  var h = location.hostname;
  var local = h === 'localhost' || h === '127.0.0.1';
  var lan = /^\d{1,3}(\.\d{1,3}){3}$/.test(h);
  var url = window.COZYSOFT_STATS_URL ||
    (local ? 'http://127.0.0.1:6100/stats/collect' :
     lan ? 'http://' + h + ':6100/stats/collect' :
     location.protocol + '//cozysoft.kr/stats/collect');
  try {
    fetch(url, { method: 'POST', body: location.pathname, mode: 'no-cors', keepalive: true, credentials: 'omit' });
  } catch (e) {}
})();
