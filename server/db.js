const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "studentdb",
  password: "2006@Mufeeda",
  port: 5432,
});

module.exports = pool;
