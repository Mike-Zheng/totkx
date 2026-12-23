/*! Zonai+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Tears of the Kingdom is a trademark of Nintendo. */
const BUILD = { "tiles": "e1373a86e0894525", "files": "285f028447365f8e" };
const SCOPE = self.registration.scope;
const PREFIX = `zonai-plus|${SCOPE}|`;
const CACHES = BUILD && {
  page: `${PREFIX}page`,
  versioned: `${PREFIX}versioned`,
  tiles: `${PREFIX}tiles-${BUILD.tiles}`,
  files: `${PREFIX}files-${BUILD.files}`
};
let removed = !BUILD;
const PAGE_TIMEOUT = 4e3;
const SEED_WORKERS = 6;
self.addEventListener("install", () => {
  self.skipWaiting();
});
async function deleteCaches(but = []) {
  for (const name of await caches.keys()) {
    if (name.startsWith(PREFIX) && !but.includes(name))
      await caches.delete(name);
  }
}
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    if (!BUILD) {
      await deleteCaches();
      await self.registration.unregister();
      return;
    }
    await deleteCaches(Object.values(CACHES));
    await self.clients.claim();
  })());
});
function pathOf(url) {
  return url.href.startsWith(SCOPE) ? url.pathname.slice(new URL(SCOPE).pathname.length) : null;
}
function kindOf(url, navigation) {
  const path = pathOf(url);
  if (path === null)
    return "";
  if (navigation || path === "" || path.endsWith("/") || path.endsWith(".html"))
    return "page";
  if (url.searchParams.has("v"))
    return "versioned";
  if (path.startsWith("assets/img/tiles/"))
    return "tiles";
  if (path === "sw.js" || path.startsWith("assets/data/") && path.endsWith(".dat"))
    return "";
  return "files";
}
async function keep(kind, key, response) {
  if (removed || response.status !== 200 || response.type !== "basic")
    return;
  try {
    const cache = await caches.open(CACHES[kind]);
    await cache.put(key, response);
    if (kind === "versioned") {
      for (const other of await cache.keys(key, { ignoreSearch: true })) {
        if (other.url !== key)
          await cache.delete(other);
      }
    }
  } catch {
  }
}
function fromServer(request, kind) {
  return fetch(kind === "versioned" ? request : new Request(request, { cache: "no-cache" }));
}
async function fileResponse(event, url, kind) {
  const cache = await caches.open(CACHES[kind]);
  const kept = await cache.match(url.href, { ignoreVary: true });
  if (kept)
    return kept;
  const response = await fromServer(event.request, kind);
  event.waitUntil(keep(kind, url.href, response.clone()));
  return response;
}
async function pageResponse(event, url) {
  const key = url.origin + url.pathname;
  const kept = async () => (await caches.open(CACHES.page)).match(key, { ignoreVary: true });
  const fresh = (async () => {
    const response = await fetch(url.href, { cache: "no-cache" });
    if (response.redirected)
      return Response.redirect(response.url);
    event.waitUntil(keep("page", key, response.clone()));
    return response;
  })();
  const late = new Promise((resolve) => setTimeout(resolve, PAGE_TIMEOUT, null));
  try {
    const first = await Promise.race([fresh, late]);
    if (first)
      return first;
    fresh.catch(() => {
    });
    return await kept() || fresh;
  } catch (error) {
    const response = await kept();
    if (response)
      return response;
    throw error;
  }
}
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (removed || request.method !== "GET" || request.headers.has("range") || request.cache === "only-if-cached")
    return;
  const url = new URL(request.url);
  const kind = kindOf(url, request.mode === "navigate");
  if (kind === "page")
    event.respondWith(pageResponse(event, url));
  else if (kind)
    event.respondWith(fileResponse(event, url, kind));
});
async function seed(addresses) {
  const queue = [...new Set(addresses)];
  const work = async () => {
    for (let address = queue.shift(); address !== void 0; address = queue.shift()) {
      try {
        const url = new URL(address);
        url.hash = "";
        const kind = kindOf(url, false);
        if (!kind)
          continue;
        const key = kind === "page" ? url.origin + url.pathname : url.href;
        if (await (await caches.open(CACHES[kind])).match(key, { ignoreVary: true }))
          continue;
        await keep(kind, key, await fetch(url.href, kind === "versioned" ? {} : { cache: "no-cache" }));
      } catch {
      }
    }
  };
  await Promise.all(Array.from({ length: SEED_WORKERS }, work));
}
self.addEventListener("message", (event) => {
  if (event.data?.type === "remove") {
    removed = true;
    event.waitUntil((async () => {
      await deleteCaches();
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await deleteCaches();
    })());
  } else if (!removed && event.data?.type === "keep" && Array.isArray(event.data.addresses)) {
    event.waitUntil(seed(event.data.addresses.filter((a) => typeof a === "string")));
  }
});
