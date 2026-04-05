const router = require("express").Router();

const {
  getUsers,
  updateUserRole,
  toggleUserStatus
} = require("../controllers/userController");

const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

// Get all users (Admin only)
router.get("/", verifyToken, allowRoles("admin"), getUsers);

// Update user role
router.put("/role/:id", verifyToken, allowRoles("admin"), updateUserRole);

// Activate / Deactivate user
router.put("/status/:id", verifyToken, allowRoles("admin"), toggleUserStatus);

module.exports = router;