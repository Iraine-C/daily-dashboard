/* Service Worker - 个人工作台 */
const CACHE_NAME = 'workbuddy-v2';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

// 安装：预缓存
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

// 激活：清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// fetch 策略：
// 1) 跨域 API（华尔街见闻、uapis.cn、腾讯股票）：network-first，失败时返回缓存
// 2) 同源静态资源：network-first（保证代码更新即时生效，离线时回退缓存）
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 跨域 API
  if (url.hostname === 'api-one.wallstcn.com' || url.hostname === 'uapis.cn' || url.hostname === 'qt.gtimg.cn' || url.hostname === 'vip.stock.finance.sina.com.cn') {
    event.respondWith(networkFirst(event.request));
    return;
  }

  // 同源资源 network-first（代码更新即时生效）
  if (url.origin === self.location.origin) {
    event.respondWith(networkFirstStatic(event.request));
  }
});

async function networkFirst(request) {
  try {
    const res = await fetch(request);
    if (res.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, res.clone());
    }
    return res;
  } catch (e) {
    const cached = await caches.match(request);
    if (cached) return cached;
    return new Response(JSON.stringify({ error: 'offline', message: '网络断开，请稍后重试' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

async function networkFirstStatic(request) {
  try {
    const res = await fetch(request);
    if (res.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, res.clone());
    }
    return res;
  } catch (e) {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const fallback = await caches.match('./index.html');
      if (fallback) return fallback;
    }
    return new Response('offline', { status: 503 });
  }
}
