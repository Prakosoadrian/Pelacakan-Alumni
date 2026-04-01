const db = require('../config/db');

// Ambil semua data alumni
exports.getAll = (callback) => {
    db.query("SELECT * FROM alumni", (err, results) => {
        if (err) {
            console.error("Error getAll:", err);
            return callback(err, null);
        }
        callback(null, results);
    });
};


// Tambah alumni baru
exports.create = (data, callback) => {

    // Set default jika tidak ada
    const alumniData = {
        nama_lengkap: data.nama_lengkap,
        prodi: data.prodi,
        tahun_lulus: data.tahun_lulus,
        kota: data.kota,
        bidang: data.bidang,
        status: "Belum Dilacak",
        confidence: 0
    };

    db.query("INSERT INTO alumni SET ?", alumniData, (err, result) => {
        if (err) {
            console.error("Error create:", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


// Update status alumni
exports.updateStatus = (id, status, confidence, callback) => {
    db.query(
        "UPDATE alumni SET status=?, confidence=? WHERE id=?",
        [status, confidence, id],
        (err, result) => {
            if (err) {
                console.error("Error updateStatus:", err);
                return callback(err, null);
            }
            callback(null, result);
        }
    );
};