self.addEventListener("push", function (event) {
  if (event.data) {
    try {
      const data = event.data.json();
      const options = {
        body: data.body,
        icon: data.icon || "/notification-icon.png",
        badge: data.icon || "/notification-icon.png",
        vibrate: data.vibrate || [200, 100, 200, 100, 200],
        data: {
          dateOfArrival: Date.now(),
          primaryKey: "2",
          url: data.url || "/admin/all-user",
        },
      };
      event.waitUntil(self.registration.showNotification(data.title, options));
    } catch (e) {
      console.error("Error parsing push payload:", e);
    }
  }
});

self.addEventListener("notificationclick", function (event) {
  console.log("Notification click received.");
  event.notification.close();
  const urlToOpen = event.notification.data?.url || "/admin/all-user";
  event.waitUntil(clients.openWindow(urlToOpen));
});
