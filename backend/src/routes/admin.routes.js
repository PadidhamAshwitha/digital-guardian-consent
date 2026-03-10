const router = require("express").Router();

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const controller = require("../controllers/admin.controller");

router.get(
  "/pending-users",
  auth,
  role("ADMIN"),
  controller.getPendingUsers
);

router.patch(
  "/verify/:id",
  auth,
  role("ADMIN"),
  controller.verifyUser
);

module.exports = router;