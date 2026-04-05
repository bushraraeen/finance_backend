const router = require("express").Router();

const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");
const { verifyToken } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.post("/", verifyToken, allowRoles("admin"), createRecord);
router.get("/", verifyToken, allowRoles("viewer", "analyst", "admin"), getRecords);
router.get("/:id", verifyToken, allowRoles("viewer", "analyst", "admin"), getRecordById);
router.put("/:id", verifyToken, allowRoles("admin"), updateRecord);
router.delete("/:id", verifyToken, allowRoles("admin"), deleteRecord);

module.exports = router;