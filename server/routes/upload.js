const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const pool = require("../db");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), (req, res) => {
  const students = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (row) => {
      students.push({
        roll_no: row["Roll. No."],
        adm_no: row["Adm No."],
        prn: row["PRN"],
        name: row["Name"],
        gender: row["Gender"],
        backlog: row["Back log"],
        status: row["Status"],
        remarks: row["Remarks"],
      });
    })
    .on("end", async () => {
      try {
        for (const s of students) {
          await pool.query(
            `INSERT INTO students 
            (roll_no, adm_no, prn, name, gender, backlog, status, remarks)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
            ON CONFLICT (prn) DO NOTHING`,
            [
              s.roll_no,
              s.adm_no,
              s.prn,
              s.name,
              s.gender,
              s.backlog,
              s.status,
              s.remarks,
            ]
          );
        }

        fs.unlinkSync(req.file.path);
        res.json({ message: "Student data uploaded successfully" });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });
});

module.exports = router;
