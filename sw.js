self.addEventListener('install',()=>self.skipWaiting());

self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('push',e=>{
    let d={};
    try{
        d=e.data?.json()||{}
    }catch{}

    e.waitUntil(self.registration.showNotification(
        String(d.title||'ScoreZone+'),
        {
            body:String(d.body||'Nowe powiadomienie'),
            icon:'/favicon.png',
            badge:'/favicon.png',
            data:{url:'/main.html'}
        }
    ));
});

self.addEventListener('notificationclick',e=>{
    e.notification.close();

    e.waitUntil((async()=>{
        const list=await self.clients.matchAll({
            type:'window',
            includeUncontrolled:true
        });

        for(const c of list){
            if(new URL(c.url).origin===self.location.origin){
                await c.focus();
                return;
            }
        }

        await self.clients.openWindow('/main.html');
    })());
});
