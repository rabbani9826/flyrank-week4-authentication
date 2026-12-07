const express = require("express");
const { auth } = require("../config/firebase");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

const FIREBASE_API_KEY = process.env.FIREBASE_API_KEY;

// ========================================
// SIGNUP
// ========================================
router.post("/signup", async(req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters",
            });
        }

        const user = await auth.createUser({
            displayName: name,
            email,
            password,
        });

        const token = await auth.createCustomToken(user.uid);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                uid: user.uid,
                name: user.displayName,
                email: user.email,
            },
            token,
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
});


// ========================================
// LOGIN
// ========================================
router.post("/login", async(req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        if (!FIREBASE_API_KEY) {
            return res.status(500).json({
                success: false,
                message: "Firebase API key is not configured",
            });
        }

        const response = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                    returnSecureToken: true,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(401).json({
                success: false,
                message:
                    (data.error && data.error.message) ||
                    "Login failed",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                uid: data.localId,
                email: data.email,
                idToken: data.idToken,
                refreshToken: data.refreshToken,
                expiresIn: data.expiresIn,
            },
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});


// ========================================
// PROTECTED PROFILE ROUTE
// ========================================
router.get("/profile", verifyToken, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Protected route accessed successfully",
        user: {
            uid: req.user.uid,
            email: req.user.email,
        },
    });
});


// ========================================
// EXPORT ROUTER
// ========================================
module.exports = router;