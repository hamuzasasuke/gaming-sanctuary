// Versi web Gaming Sanctuary sudah dihentikan. Berkas ini hanya membersihkan salinan yang masih terpasang.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(K){return Promise.all(K.map(function(k){return caches.delete(k)}))}).then(function(){return self.registration.unregister()}).then(function(){return self.clients.matchAll({type:'window'})}).then(function(C){C.forEach(function(c){c.navigate(c.url).catch(function(){})})}))});
