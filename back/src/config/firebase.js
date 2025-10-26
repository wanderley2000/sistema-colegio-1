const admin = require('firebase-admin');
const path = require('path');

const serviceAccount = require(path.resolve(__dirname, 'firebase-key.json'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Exportamos Firestore
const db = admin.firestore();

module.exports = { admin, db };