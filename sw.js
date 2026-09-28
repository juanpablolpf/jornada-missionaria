// Service worker mínimo: só existe para o navegador oferecer "Instalar app".
// Não guarda nada em cache, então o sistema sempre abre atualizado.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
