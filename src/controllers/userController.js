const User = require("../models/user");

// GET ALL USERS (Admin)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GENERAL UPDATE (optional - keep if needed)
exports.updateUser = async (req, res) => {
  try {
    const { role, status } = req.body;

    const allowedRoles = ["viewer", "analyst", "admin"];
    const allowedStatus = ["active", "inactive"];

    if (role && !allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role value" });
    }

    if (status && !allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (role) user.role = role;
    if (status) user.status = status;

    await user.save();

    res.json({
      message: "User updated",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE ROLE ONLY (Best Practice ⭐)
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const allowedRoles = ["viewer", "analyst", "admin"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role value" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Role updated successfully",
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// TOGGLE USER STATUS (active ↔ inactive)
exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.status = user.status === "active" ? "inactive" : "active";

    await user.save();

    res.json({
      message: "User status updated",
      user: {
        id: user._id,
        name: user.name,
        status: user.status
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};