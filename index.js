const express = require("express");
require("dotenv").config();
const indexRoutes = require("./routes/index.routes");
const api = express();
api.use(express.json());

const PORT = process.env.PORT ?? 3030;

api.use("/api", indexRoutes);

api.listen(PORT, () =>
  console.log(`Server started at http://localhost:${PORT}`)
);
