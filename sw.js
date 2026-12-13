/* Ortopédiai Klinika Munkaszervező – értesítések (service worker) */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function bump() {
  return caches.open('msz-badge').then(function (c) {
    return c.match('n').then(function (r) { return r ? r.text() : '0'; }).then(function (t) {
      var n = (parseInt(t, 10) || 0) + 1;
      return c.put('n', new Response(String(n))).then(function () { return n; });
    });
  }).catch(function () { return 1; });
}

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(bump().then(function (n) {
    var opt = { body: d.body || '', icon: 'seokm-192.png', badge: 'seokm-192.png', data: { url: d.url || './' } };
    if (d.tag) opt.tag = d.tag;
    var jobs = [self.registration.showNotification(d.title || 'Munkaszervező', opt)];
    if (self.navigator && self.navigator.setAppBadge) jobs.push(self.navigator.setAppBadge(n).catch(function () {}));
    return Promise.all(jobs);
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if (list[i].url.indexOf(self.registration.scope) === 0 && 'focus' in list[i]) return list[i].focus();
    return self.clients.openWindow(url);
  }));
});
