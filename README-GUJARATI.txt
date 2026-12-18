GIRDHARA NATURAL – FARM & DAIRY
GitHub Pages + Firebase starter files

1) Upload all files to the ROOT folder of this repository:
   https://github.com/girdhara/girdhara-dairy-and-farm-

2) Open firebase.js and replace:
   PASTE_YOUR_FIREBASE_API_KEY
   PASTE_YOUR_MESSAGING_SENDER_ID
   PASTE_YOUR_FIREBASE_APP_ID
   Use the Web App config from Firebase Console > Project settings > Your apps.
   Existing project values in this starter:
   projectId: girdhra-farm-dairy
   authDomain: girdhra-farm-dairy.firebaseapp.com
   storageBucket: girdhra-farm-dairy.firebasestorage.app
   Verify these match the actual Firebase project before publishing.

3) Open script.js and replace 91XXXXXXXXXX with your WhatsApp number,
   country code included, digits only. Example format: 919876543210.

4) Firebase Console:
   - Authentication > Sign-in method > Email/Password: Enable.
   - Authentication > Users: create your admin user.
   - Firestore Database: create database, then publish firestore.rules.
   - Storage: enable only if you plan to add image upload; publish storage.rules.
   IMPORTANT: These starter rules allow any authenticated account to write products.
   For a live store, restrict write access to a specific admin UID/email before launch.

5) GitHub Pages:
   Repository > Settings > Pages > Deploy from branch > main > /(root).
   Wait for deployment, then open:
   https://girdhara.github.io/girdhara-dairy-and-farm-/

6) Admin:
   https://girdhara.github.io/girdhara-dairy-and-farm-/admin.html

Notes:
- This is a starter site, not a verified production store.
- WhatsApp checkout sends an order message; it does not take online payment.
- Product listing reads Firestore collection "products".
- Add product fields: name, gu, price, image, description, active (true).
- Never publish passwords or private service-account keys in GitHub.
- Before public launch, lock Firestore writes to your own admin UID and test all pages.
