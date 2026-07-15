const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "<DATABASE_PRIVATE_IP>",
  user: "appuser",
  password: "P@ssword",
  database: "appdb"
});

db.connect(err => {
  if (err) {
    console.log(err);
  } else {
    console.log("Database Connected");
  }
});

module.exports = db;