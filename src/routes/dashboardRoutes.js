const router = require("express").Router();
const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const {
  getSummary,
  categoryWise,
  monthlyTrends,
  recentActivity
} = require("../controllers/dashboardController");

router.get("/summary", verifyToken, allowRoles("viewer", "analyst", "admin"), getSummary);
router.get("/category", verifyToken, allowRoles("viewer", "analyst", "admin"), categoryWise);
router.get("/monthly", verifyToken, allowRoles("viewer", "analyst", "admin"), monthlyTrends);
router.get("/recent", verifyToken, allowRoles("viewer", "analyst", "admin"), recentActivity);

module.exports = router;