const express = require("express");
const router = express.Router();
const db = require("../config/db"); // koneksi MySQL
const jwt = require("jsonwebtoken");

const SECRET = "secret123"; // nanti bisa pakai .env

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM admin WHERE username=? AND password=?";
  
  db.query(sql, [username, password], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    if (result.length > 0) {
      const token = jwt.sign(
        { id: result[0].id, username: result[0].username },
        SECRET,
        { expiresIn: "1h" }
      );

      res.json({ token });
    } else {
      res.json({ message: "Login gagal" });
    }
  });
});

module.exports = router;