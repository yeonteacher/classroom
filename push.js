/* ─────────────────────────────────────────────────────────────
   연티 클래스룸 · 웹 푸시(PWA) 클라이언트
   - 서비스워커(/sw.js) 등록, 알림 권한 요청, push 구독/해제, 구독 저장
   - 화면의 [data-pushcard] 카드 상태를 그리고, [data-push-act] 버튼을 처리
   - 관리자 패널은 이 모듈의 refresh()/testLocal() 을 그대로 쓴다
   ───────────────────────────────────────────────────────────── */
window.PUSH = (function () {
  "use strict";

  var CFG = window.CONFIG || {};
  /* 알림이 차단됐을 때 기기에 맞는 설정 위치 */
  function deniedHelp() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) return "아이폰 설정 > 알림 > 연티 클래스룸";
    if (/Android/i.test(ua)) return "브라우저 주소창 왼쪽 자물쇠 > 권한 > 알림";
    return "브라우저 주소창 왼쪽 자물쇠(사이트 설정) > 알림";
  }

  var S = {
    supported: false,
    ios: false,
    standalone: false,
    permission: "default",
    subscribed: false,
    busy: false,
    reg: null,
    err: ""
  };

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true;
    } catch (e) { return false; }
  }
  function hasKey() {
    return String(CFG.VAPID_PUBLIC_KEY || "").length > 80;
  }
  function b64uToU8(s) {
    var b64 = String(s).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function subKeys(sub) {
    if (!sub) return { p256dh: "", auth: "" };
    try {
      var j = sub.toJSON ? sub.toJSON() : null;
      if (j && j.keys) return { p256dh: j.keys.p256dh || "", auth: j.keys.auth || "" };
    } catch (e) { /* noop */ }
    try {
      return {
        p256dh: btoa(String.fromCharCode.apply(null, new Uint8Array(sub.getKey("p256dh"))))
          .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
        auth: btoa(String.fromCharCode.apply(null, new Uint8Array(sub.getKey("auth"))))
          .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
      };
    } catch (e) { return { p256dh: "", auth: "" }; }
  }

  /* ── 서비스워커 ── */
  function register() {
    if (S.reg) return Promise.resolve(S.reg);
    return navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(function (reg) {
      S.reg = reg;
      return reg;
    });
  }

  /* ── 현재 상태 읽기 ── */
  function refresh() {
    S.ios = isIOS();
    S.standalone = isStandalone();
    S.supported = !!(navigator.serviceWorker && window.PushManager && window.Notification && hasKey());
    S.permission = (window.Notification && window.Notification.permission) || "default";
    if (!S.supported) { S.subscribed = false; paint(); return Promise.resolve(S); }
    return register().then(function (reg) {
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      S.sub = sub || null;
      S.subscribed = !!sub;
      paint();
      return S;
    }).catch(function (e) {
      S.sub = null; S.subscribed = false;
      if (!S.err) S.err = "";
      paint();
      return S;
    });
  }

  /* ── 구독 저장 ── */
  function save(sb, sub) {
    if (!sb) return Promise.reject(new Error("로그인 후 알림을 켤 수 있어요."));
    return sb.auth.getSession().then(function (r) {
      var sess = r && r.data && r.data.session;
      if (!sess) throw new Error("로그인 후 알림을 켤 수 있어요.");
      var u = sess.user;
      var k = subKeys(sub);
      var row = {
        user_id: u.id,
        email: (u.email || "").toLowerCase(),
        endpoint: sub.endpoint,
        p256dh: k.p256dh,
        auth: k.auth,
        platform: S.ios ? "ios-pwa" : (/Android/i.test(navigator.userAgent) ? "android" : "desktop"),
        user_agent: String(navigator.userAgent || "").slice(0, 250),
        last_seen_at: new Date().toISOString()
      };
      return sb.from("push_subscriptions").upsert(row, { onConflict: "endpoint" });
    }).then(function (res) {
      if (res && res.error) throw new Error("구독을 저장하지 못했어요: " + res.error.message);
    });
  }

  /* ── 켜기 ── */
  function enable(sb) {
    if (S.busy) return Promise.resolve(false);
    S.busy = true; S.err = ""; paint();
    return Promise.resolve().then(function () {
      if (!S.supported) throw new Error("이 브라우저에서는 알림을 지원하지 않아요.");
      if (S.ios && !S.standalone) {
        throw new Error("아이폰은 사파리 공유 → '홈 화면에 추가' 후 홈 화면 아이콘으로 열어야 알림을 받을 수 있어요.");
      }
      return register();
    }).then(function () {
      if (window.Notification.permission === "granted") return null;
      return Notification.requestPermission();
    }).then(function (perm) {
      if (perm && perm !== "granted") {
        throw new Error(perm === "denied"
          ? "알림이 차단되어 있어요. " + deniedHelp() + "에서 허용으로 바꿔 주세요."
          : "알림 권한을 허용해야 켤 수 있어요.");
      }
      return S.reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (sub) return sub;
      return S.reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: b64uToU8(CFG.VAPID_PUBLIC_KEY)
      });
    }).then(function (sub) {
      S.sub = sub;
      return save(sb, sub).then(function () {
        S.subscribed = true;
        S.permission = "granted";
        return local("알림을 켰어요", "수업·숙제 안내가 이 기기로 도착합니다.");
      });
    }).then(function () {
      S.busy = false; paint(); resolve(true);
    }).catch(function (e) {
      S.busy = false;
      S.err = e && e.message ? e.message : String(e);
      paint(); resolve(false);
    });
  }

  /* ── 끄기 ── */
  function disable(sb) {
    if (S.busy) return Promise.resolve(false);
    S.busy = true; S.err = ""; paint();
    return Promise.resolve().then(function () {
      return S.reg || navigator.serviceWorker.getRegistration("/");
    }).then(function (reg) {
      if (!reg) return null;
      S.reg = reg;
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) return null;
      var del = (sb && sb.from)
        ? sb.from("push_subscriptions").delete().eq("endpoint", sub.endpoint).then(function () {}, function () {})
        : Promise.resolve();
      return del.then(function () { return sub.unsubscribe(); });
    }).then(function () {
      S.sub = null; S.subscribed = false; S.busy = false; paint();
      return true;
    }).catch(function (e) {
      S.busy = false;
      S.err = e && e.message ? e.message : String(e);
      paint(); return false;
    });
  }

  /* ── 이 기기에만 확인용 알림 (서버 없이 권한만 확인) ── */
  function local(title, body) {
    if (!S.reg) return Promise.resolve(false);
    return S.reg.showNotification(title || "연티 클래스룸", {
      body: body || "알림이 잘 도착해요.",
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: "yeonti-local-" + Date.now(),
      data: { url: location.origin + "/" }
    }).then(function () { return true; }, function () { return false; });
  }

  /* ── 카드 그리기 ── */
  function paint() {
    var cards = document.querySelectorAll("[data-pushcard]");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var ctx = card.getAttribute("data-pushcard") || "acct";
      var tEl = card.querySelector("[data-push-title]");
      var sEl = card.querySelector("[data-push-sub]");
      var onBtn = card.querySelector('[data-push-act="enable"]');
      var offBtn = card.querySelector('[data-push-act="disable"]');
      var testBtn = card.querySelector('[data-push-act="test"]');
      var eEl = card.querySelector("[data-push-err]");
      var title = "수업 알림", sub = "";

      card.hidden = false;
      card.classList.toggle("on", !!S.subscribed);

      if (S.ios && !S.standalone) {
        title = "아이폰 알림 켜는 방법";
        sub = "사파리 공유 → '홈 화면에 추가' 후 홈 화면 아이콘으로 열어야 알림을 받을 수 있어요.";
      } else if (!S.supported) {
        title = "수업 알림";
        sub = "이 브라우저에서는 알림을 지원하지 않아요. 홈 화면에 추가한 아이콘으로 열어 보세요.";
      } else if (S.permission === "denied") {
        title = "알림이 차단되어 있어요";
        sub = deniedHelp() + "에서 허용으로 바꾼 뒤 다시 열어 주세요.";
      } else if (S.subscribed) {
        title = "알림 켜짐";
        sub = "수업·숙제 안내가 이 기기로 도착해요.";
      } else if (S.busy) {
        title = "알림 설정 중…";
        sub = "잠시만 기다려 주세요.";
      } else {
        title = "수업 알림 받기";
        sub = ctx === "guest"
          ? "구글 로그인 후 이 기기에서 알림을 켤 수 있어요."
          : "수업 시작·숙제 안내를 휴대폰 알림으로 받아요.";
      }

      if (tEl) tEl.textContent = title;
      if (sEl) sEl.textContent = sub;
      var canAct = S.supported && !(S.ios && !S.standalone) && S.permission !== "denied" && ctx !== "guest";
      if (onBtn) onBtn.hidden = !(canAct && !S.subscribed) || S.busy;
      if (offBtn) offBtn.hidden = !(canAct && S.subscribed) || S.busy;
      if (testBtn) testBtn.hidden = !(S.subscribed) || S.busy;
      if (eEl) {
        eEl.hidden = !S.err;
        eEl.textContent = S.err || "";
      }
    }
  }

  /* ── 버튼 처리 (문서 단위 위임) ── */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-push-act]") : null;
    if (!b) return;
    e.preventDefault();
    var act = b.getAttribute("data-push-act");
    var sb = window.__SB || null;
    if (act === "enable") {
      enable(sb).then(function (ok) {
        if (ok && window.__pushToast) window.__pushToast("이 기기에서 알림을 켰어요.");
        else if (!ok && S.err && window.__pushToast) window.__pushToast(S.err);
      });
    } else if (act === "disable") {
      disable(sb).then(function (ok) {
        if (ok && window.__pushToast) window.__pushToast("알림을 껐어요.");
      });
    } else if (act === "test") {
      local("연티 클래스룸 테스트 알림", "이렇게 알림이 도착해요. 실제 수업·숙제 안내도 같은 방식으로 옵니다.");
    }
  });

  /* 첫 진입 시 상태 확인 (권한만 있고 구독은 로그인 뒤에 켠다) */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { refresh(); });
  } else {
    setTimeout(refresh, 0);
  }

  return {
    refresh: refresh,
    enable: enable,
    disable: disable,
    local: local,
    state: function () { return S; }
  };
})();
