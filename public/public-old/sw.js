self.addEventListener("install", (event) => {
  console.log("Service Worker Installed");
  // Cache important files during installation
  event.waitUntil(
    caches.open("static-cache").then((cache) => {
      return cache.addAll([
        "/",
        "/offline.html",
        "/icons/icon-192x192.png",
        "/icons/icon-512x512.png",
        "/mest-navbar-logo.svg",
        "/notification-sound.mp3",
        "/favicon.ico",
        "/footer-logo.png",
        // Important CSS and JS files
        "/_next/static/css/app.css",
        // Content pages
        "/math",
        "/english",
        "/science",
        // Add other important routes
      ]);
    })
  );
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker Activated");
  // Clean up old caches if needed
  const cacheWhitelist = ["static-cache"];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Intercept requests and serve from cache first, then network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((cachedResponse) => {
        return (
          cachedResponse ||
          fetch(event.request).then((networkResponse) => {
            // Cache the network response for future use
            caches.open("dynamic-cache").then((cache) => {
              cache.put(event.request, networkResponse.clone());
            });
            return networkResponse;
          })
        );
      })
      .catch(() => {
        // If offline, return a fallback page
        return caches.match("/offline.html");
      })
  );
});

self.addEventListener("push", (event) => {
  console.log("Push event received:", event.data?.text());

  try {
    const payload = event.data ? JSON.parse(event.data.text()) : {};
    console.log("Parsed payload:", payload);

    // Trigger notification sound via BroadcastChannel
    const bc = new BroadcastChannel("notification-sound");
    bc.postMessage("play-sound");
    setTimeout(() => bc.close(), 1000); // Close the channel after sending

    const options = {
      body: payload.body || "No message",
      icon: payload.icon || "/icons/icon-192x192.png",
      badge: "/icons/favicon-32x32.png",
      vibrate: [200, 100, 200, 100, 200], // More noticeable vibration pattern
      requireInteraction: true, // Keep notification until user interacts
      silent: false, // Enable system sound
      sound: "/notification-sound.mp3", // Custom notification sound
      data: {
        dateOfArrival: Date.now(),
        primaryKey: 1,
        url: payload.url || "https://mest.tanjumart.com/admin/all-user",
      },
      actions: [
        {
          action: "explore",
          title: "অ্যাপ খুলুন",
        },
        {
          action: "close",
          title: "বন্ধ করুন",
        },
      ],
    };

    event.waitUntil(
      self.registration.showNotification(
        payload.title || "MEST School",
        options
      )
    );
  } catch (error) {
    console.error("Error showing notification:", error);
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "explore") {
    // Open specific URL from notification data
    const urlToOpen =
      event.notification.data?.url ||
      "https://mest.tanjumart.com/admin/all-user";

    event.waitUntil(
      clients
        .matchAll({
          type: "window",
          includeUncontrolled: true,
        })
        .then((windowClients) => {
          // Check if there is already a window/tab open with the target URL
          for (let client of windowClients) {
            if (client.url === urlToOpen && "focus" in client) {
              return client.focus();
            }
          }
          // If no window/tab is open, open a new one
          return clients.openWindow(urlToOpen);
        })
    );
  }
});
