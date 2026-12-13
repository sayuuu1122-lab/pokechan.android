// インストール条件を満たすための最小のサービスワーカー。
// 何も保存せず、通信はそのまま通す。
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () {});
