self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
if(e.request.method=="POST"&&new URL(e.request.url).pathname.endsWith("/share")){e.respondWith((async()=>{try{const files=(await e.request.formData()).getAll("photos"),c=await caches.open("wd-share"),t=Date.now();await Promise.all(files.map((f,i)=>c.put("./shared/"+t+"-"+i,new Response(f,{headers:{"content-type":f.type||"image/jpeg"}}))))}catch(x){}return Response.redirect("./?shared=1",303)})());return}
if(e.request.method!="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("wd1").then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
