const {
  getAllDistrict,
  createDistrict,
  updateDistrict,
  deleteDistrict,
  getOneDistrict,
} = require("./../controllers/district.controller");
const districtRoutes = require("express").Router();

districtRoutes.get("/", getAllDistrict);
districtRoutes.post("/", createDistrict);
districtRoutes.patch("/:id", updateDistrict);
districtRoutes.delete("/:id", deleteDistrict);
districtRoutes.get("/:id", getOneDistrict);

module.exports = districtRoutes;
