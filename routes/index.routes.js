const allRoutes = require("express").Router();
const adminRoutes = require("./admin.routes");
const districtRoutes = require("./district.route");

allRoutes.use("/admin", adminRoutes);
allRoutes.use("/district", districtRoutes);

module.exports = allRoutes;
