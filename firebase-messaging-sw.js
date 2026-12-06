// Shows push notifications for the web app (also on iPhone when the app is added to the home screen).
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if ('focus' in list[i]) return list[i].focus();
    return clients.openWindow('/');
  }));
});
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: 'AIzaSyCGmG3a3xVrYg1Ivg1EQok3eZO1D0y0qkc',
  authDomain: 'the-core-46741.firebaseapp.com',
  projectId: 'the-core-46741',
  storageBucket: 'the-core-46741.firebasestorage.app',
  messagingSenderId: '523634496428',
  appId: '1:523634496428:web:d774862b4ea236df556009'
});
firebase.messaging(); // notifications with a title/body are shown automatically
