const express = require('express');
const router = express.Router();
const alumniModel = require('../models/alumniModel');

// =======================
// GET ALL ALUMNI
// =======================
router.get('/', (req, res) => {
    alumniModel.getAll((err, results) => {
        if (err) {
            console.error("GET ERROR:", err);
            return res.status(500).json({ error: "Gagal mengambil data" });
        }
        res.json(results);
    });
});

// =======================
// TAMBAH ALUMNI
// =======================
router.post('/', (req, res) => {

    console.log("DATA MASUK:", req.body); // DEBUG

    alumniModel.create(req.body, (err, result) => {

        if (err) {
            console.error("INSERT ERROR:", err);
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Alumni berhasil ditambahkan",
            insertedId: result.insertId
        });

    });
});

module.exports = router;