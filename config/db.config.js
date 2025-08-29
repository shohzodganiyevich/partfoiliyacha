const mysql2 = require("mysql2");

const connection = new mysql2.createConnection({
  host: process.env.HOST,
  database: process.env.DB,
  password: process.env.PASSWORD,
  user: process.env.USER_NAME,
});

module.exports = connection;
