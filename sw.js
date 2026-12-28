// Keeps the page on the phone. The saved copy is ALWAYS used first, so opening never waits for the internet.
// If there is internet, a newer version is fetched quietly and used the next time the page is opened.
const CACHE = "fridge-2", PAGE = "./index.html";
const pageUrl = new URL(PAGE, self.registration.scope).href;
const fresh = async () => {
  const r = await fetch(PAGE, { cache: "no-cache" });
  if (!r.ok || r.redirected || !(await r.clone().text()).includes("</html>")) throw new Error("bad copy");      // never save a broken or half page
  return r;
};
self.addEventListener("install", e => e.waitUntil((async () => {
  await (await caches.open(CACHE)).put(pageUrl, await fresh());
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));
async function update() {
  try {
    const cache = await caches.open(CACHE), r = await fresh(), old = await cache.match(pageUrl, { ignoreVary: true });
    const changed = !old || (await old.text()) !== (await r.clone().text());
    if (!changed) return;
    await cache.put(pageUrl, r);
    for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage("updated");
  } catch { /* no internet: keep what we have */ }
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), scope = new URL(self.registration.scope);
  if (e.request.mode !== "navigate" || u.origin !== scope.origin || (u.pathname !== scope.pathname && u.pathname !== scope.pathname + "index.html")) return;
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(pageUrl, { ignoreVary: true });
    return saved || fetch(e.request);
  })());
  e.waitUntil(update());
});
