// 駅伝記録：通知を表示するためのファイル（index.html と同じフォルダに置く）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || '駅伝記録', {
    body: d.body || '',
    tag: d.tag || undefined,
    icon: 'icon-192.png?v=5',
    badge: 'icon-192.png?v=5',
    vibrate: [200, 100, 200],
    data: { url: './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) if (c.url.includes('/ekiden/') && 'focus' in c) return c.focus();
    return self.clients.openWindow('./');
  })());
});
