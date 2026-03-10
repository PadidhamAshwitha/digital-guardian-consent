const router = require("express").Router();

const controller = require("../controllers/auth.controller");

/**
 * Register user
 */
router.post("/register", controller.register);

/**
 * Login user
 */
router.post("/login", controller.login);

/**
 * Verify MFA
 */
router.post("/verify-mfa", controller.verifyMFA);

module.exports = router;