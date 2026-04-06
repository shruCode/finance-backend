const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const { updateUserRole, getUsers } = require("../controllers/userController");


router.patch(
  "/:id/role",
  auth,
  authorize("admin"),
  updateUserRole
);

router.get(
  "/",
  auth,
  authorize("admin"),
  getUsers
);

module.exports = router;