/* Firebase Cloud Messaging background handler for Girdhara Natural */
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyBKLTqxmtfnCFfLe-Ck1zdQObMPrfgWCQQ",
  authDomain: "girdhra-farm-dairy.firebaseapp.com",
  projectId: "girdhra-farm-dairy",
  storageBucket: "girdhra-farm-dairy.firebasestorage.app",
  messagingSenderId: "790112156842",
  appId: "1:790112156842:web:4031c7de4bdeb7716024d3"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title || "Girdhara Natural – Farm & Dairy";
  const options = {
    body: payload.notification?.body || "નવી માહિતી જોવા માટે અમારી વેબસાઇટ ખોલો.",
    icon: "/assets/girdhara-natural-logo.webp",
    data: { url: payload.data?.url || "/" }
  };
  self.registration.showNotification(title, options);
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/", self.location.origin).href;
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const client of list) if (client.url.startsWith(self.location.origin) && "focus" in client) return client.focus();
    return clients.openWindow(target);
  }));
});
