// 백산재고 알림용 서비스워커: 앱이 꺼져 있어도 휴대폰 상태표시줄에 알림을 띄움
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'백산재고',{body:d.body||'',icon:'icon-192.png',badge:'badge-96.png',tag:d.tag||'bk',renotify:true,data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data?.url||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)){return c.focus()}}return self.clients.openWindow(u)}))});
