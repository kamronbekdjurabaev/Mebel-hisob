var CK='mebel-v16';
var FILES=['./','index.html','app.js?v=16','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CK).then(function(c){return c.addAll(FILES)}).catch(function(){}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CK}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  e.respondWith(
    fetch(r,{cache:'no-cache'}).then(function(res){
      var cp=res.clone();
      caches.open(CK).then(function(c){c.put(r,cp)});
      return res;
    }).catch(function(){
      return caches.match(r).then(function(m){return m||caches.match('index.html')});
    })
  );
});
