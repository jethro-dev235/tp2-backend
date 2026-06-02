const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const { getUsers, getUser, updateUser, deleteUser } = require("../controllers/userController");

// Route protégée - profil
router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Profil utilisateur",
    user: req.user
  });
});

// Routes CRUD protégées
router.get("/", authMiddleware, getUsers);
router.get("/:id", authMiddleware, getUser);
router.put("/:id", authMiddleware, updateUser);
router.delete("/:id", authMiddleware, deleteUser);

module.exports = router;