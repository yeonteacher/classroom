/* ─────────────────────────────────────────────────────────────
   연티 클래스룸 서비스 워커
   - 웹 푸시 수신 → 알림 표시
   - 알림을 누르면 클래스룸 창 포커스(없으면 새로 열기)
   오프라인 캐시는 하지 않는다(강의실 화면은 항상 최신이어야 함).
   ───────────────────────────────────────────────────────────── */
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", function (event) {
  var d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (e) {
    try { d = { body: event.data ? event.data.text() : "" }; } catch (e2) { d = {}; }
  }
  var title = d.title || "연티 클래스룸";
  var opts = {
    body: d.body || "",
    icon: d.icon || "/icon-192.png",
    badge: d.badge || "/icon-192.png",
    tag: d.tag || "yeonti",
    renotify: true,
    data: { url: d.url || "https://class.yeonteacher.kr/" }
  };
  event.waitUntil(self.registration.showNotification(title, opts));
});

self.addEventListener("notificationclick", function (event) {
  var url = (event.notification && event.notification.data && event.notification.data.url) ||
    "https://class.yeonteacher.kr/";
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url && c.url.indexOf("class.yeonteacher.kr") >= 0 && "focus" in c) return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});

/* 구독이 브라우저 쪽에서 갱신된 경우: 새 구독을 조용히 저장해 둔다 */
self.addEventListener("pushsubscriptionchange", function (event) {
  event.waitUntil(
    self.registration.pushManager.getSubscription().then(function (sub) {
      if (!sub) return;
      /* 앱 화면이 다음에 열릴 때 upsert 로 갱신되므로 여기서는 아무 것도 보내지 않는다 */
      return sub;
    })
  );
});
