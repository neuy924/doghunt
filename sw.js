const root=self.registration.scope,prefix='baygl:'+root+':',key=prefix+'2.86.0'
const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','maskable.png','apple-touch-icon.png','stella.webp','edie.webp','actions.webp','dino.webp','aggie.webp'].map(f=>new URL(f,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 try{
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
 const page=await cache.match(assets[0])
 if(!(await page.text()).includes('name="baygl-build" content="2.86.0"'))throw Error('Incomplete deployment')
 }catch(error){await caches.delete(key);throw error}
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())})
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url);url.search='';url.hash=''
 const target=url.href===root?assets[0]:url.href
 if(assets.includes(target))e.respondWith(caches.open(key).then(c=>c.match(target)).then(hit=>hit||fetch(e.request)))
})
