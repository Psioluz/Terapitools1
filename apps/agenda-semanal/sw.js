// Psicoluz Agenda Semanal - Service Worker
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', e => { /* passthrough: siempre red (datos viven en Supabase) */ });
