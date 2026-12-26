self.XS_APP={nom:'the',version:'0.1.4',anciens:['the-'],fichiers:['icon-192.png', 'icon-512.png', 'mesure.js', 'icon.svg', 'icon-180.png', 'thes.js', 'voix.js']};
importScripts('kit/sw-fichiers.js','kit/sw-socle.js');
if(self.addEventListener)self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
