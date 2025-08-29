const {
  getAllAdmin,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  getOneAdmin,
} = require("./../controllers/admin.controller");
const adminRoutes = require("express").Router();

adminRoutes.get("/", getAllAdmin);
adminRoutes.post("/", createAdmin);
adminRoutes.patch("/:id", updateAdmin);
adminRoutes.delete("/:id", deleteAdmin);
adminRoutes.get("/:id", getOneAdmin);

module.exports = adminRoutes;
