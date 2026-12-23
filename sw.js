
const CACHE_NAME = "thoi-khoa-bieu-v1";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = {
      title: "THỜI KHÓA BIỂU",
      body: event.data ? event.data.text() : "Bạn có lịch học sắp tới."
    };
  }

  const title = data.title || "THỜI KHÓA BIỂU";
  const options = {
    body: data.body || "Bạn có lịch học sắp tới.",
    tag: data.tag || "thoi-khoa-bieu",
    renotify: true,
    data: {
      url: data.url || "./"
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const target = new URL(
    event.notification.data?.url || "./",
    self.location.href
  ).href;

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(windowClients => {
      for (const client of windowClients) {
        if (client.url.startsWith(self.registration.scope)) {
          return client.focus();
        }
      }
      return clients.openWindow(target);
    })
  );
});
