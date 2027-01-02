/* 홈실 (HomeSeal) Service Worker — 오프라인 캐시 (homeseal-v2.9-2)
 * - 같은 출처(GitHub Pages)의 GET 요청만 처리한다.
 * - 캐시에 있으면 바로 보여 주고(cache-first), 뒤에서 최신 버전으로 조용히 갱신한다(stale-while-revalidate).
 * - 처음 방문한 적이 없는 파일은 네트워크에서 받아 캐시에 보관한다.
 * - 오프라인이면 캐시로 열리고, 페이지 이동 요청은 ./index.html로 대체한다.
 * - 앱은 외부 요청이 0개(아이콘·예시 사진까지 모두 인라인)라 오프라인에서도 그대로 동작한다.
 */
const CACHE_NAME = "homeseal-v2.9-2";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./privacy-policy.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
      )
      .then(() => self.clients.claim())
  );
});

function offlineResponse() {
  return new Response("오프라인 상태이고 캐시에 저장된 파일이 없습니다.", {
    status: 503,
    statusText: "Offline",
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        const network = fetch(req).then((res) => {
          if (res && res.ok && res.type === "basic") {
            cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        });
        if (cached) {
          // 캐시로 바로 응답하고, 네트워크 갱신은 뒤에서 진행한다.
          event.waitUntil(network.catch(() => {}));
          return cached;
        }
        return network.catch(() => {
          if (req.mode === "navigate") {
            return cache.match("./index.html").then((fallback) => fallback || offlineResponse());
          }
          return offlineResponse();
        });
      })
    )
  );
});
