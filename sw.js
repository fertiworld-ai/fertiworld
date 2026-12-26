var C='fw2';
var CORE=['./','index.html','contact.html','terms.html','privacy.html','refund.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var r=e.request;
 if(r.method!=='GET')return;
 var u=new URL(r.url);
 var same=u.origin===location.origin;
 var lib=(u.hostname==='www.gstatic.com'&&u.pathname.indexOf('/firebasejs/')===0)||u.hostname==='cdnjs.cloudflare.com';
 if(lib){
  e.respondWith(caches.match(r).then(function(m){
   return m||fetch(r).then(function(x){
    if(x&&x.ok){var c=x.clone();caches.open(C).then(function(k){k.put(r,c)})}
    return x;
   });
  }));
  return;
 }
 if(!same)return;
 e.respondWith(fetch(r).then(function(x){
  if(x&&x.ok){var c=x.clone();caches.open(C).then(function(k){k.put(r,c)})}
  return x;
 }).catch(function(){
  return caches.match(r).then(function(m){return m||caches.match('index.html')});
 }));
});
