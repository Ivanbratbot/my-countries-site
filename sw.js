// ===== КОНФИГУРАЦИЯ КЭША =====
const CACHE_NAME = 'countries-encyclopedia-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/map.html',
    '/compare.html',
    '/country-of-day.css',
    '/country-of-day.js'
];

// ===== УСТАНОВКА SERVICE WORKER =====
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('✅ Кэш открыт');
                return cache.addAll(urlsToCache);
            })
            .catch(err => console.log('Ошибка кэша:', err))
    );
});

// ===== ПЕРЕХВАТ ЗАПРОСОВ =====
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Если файл есть в кэше — возвращаем его
                if (response) {
                    return response;
                }
                
                // Иначе загружаем из сети и сохраняем в кэш
                return fetch(event.request).then(
                    response => {
                        // Проверяем, что ответ валидный
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Клонируем ответ (его можно прочитать только один раз)
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    }
                );
            })
            .catch(() => {
                // Если нет интернета и файла в кэше — показываем офлайн-страницу
                return caches.match('/index.html');
            })
    );
});

// ===== ОБНОВЛЕНИЕ КЭША =====
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
