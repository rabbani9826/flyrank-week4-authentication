const path = require("path");

const {
    initializeApp,
    cert,
    getApps,
} = require("firebase-admin/app");

const { getAuth } = require("firebase-admin/auth");

// Load Firebase service account
const serviceAccount = require(
    path.join(__dirname, "../../firebaseServiceAccountKey.json")
);

// Validate service account
if (!serviceAccount.project_id ||
    !serviceAccount.client_email ||
    !serviceAccount.private_key
) {
    throw new Error("Invalid Firebase service account credentials");
}

// Initialize Firebase
const app =
    getApps().length > 0 ?
    getApps()[0] :
    initializeApp({
        credential: cert(serviceAccount),
    });

// Initialize Authentication
const auth = getAuth(app);

// Compatibility with older admin.auth() usage
const admin = {
    auth: () => auth,
};

console.log("Firebase Admin connected successfully!");

module.exports = {
    app,
    auth,
    admin,
};