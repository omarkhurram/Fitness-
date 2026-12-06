const CACHE="training-hq-v31";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon.svg","./app.js","./cloud-sync.js","./ui-refinement.js"];

self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(
      keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;

  const url=new URL(request.url);

  // Never intercept third-party exercise media. In particular, do not turn a
  // failed Cloudflare R2 MP4 request into the cached app HTML document.
  if(url.origin!==self.location.origin)return;
  if(request.destination==="video"||request.destination==="audio"||
     /\\.(mp4|webm|ogv|gif)$/i.test(url.pathname))return;

  event.respondWith(
    caches.match(request).then(cached=>{
      if(cached)return cached;
      return fetch(request).then(response=>{
        if(response.ok){
          const copy=response.clone();
          caches.open(CACHE).then(cache=>cache.put(request,copy));
        }
        return response;
      }).catch(()=>{
        if(request.mode==="navigate")return caches.match("./index.html");
        return Response.error();
      });
    })
  );
});
