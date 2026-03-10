const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/consent.controller");
const audit = require("../middleware/audit.middleware");


router.post(
  "/",
  auth,
  role("DOCTOR"),
  controller.createConsent
);

router.get(
  "/guardian",
  auth,
  role("GUARDIAN"),
  controller.getGuardianConsents
);

router.patch(
  "/:id",
  auth,
  role("GUARDIAN"),
  controller.updateConsentStatus
);

module.exports = router;