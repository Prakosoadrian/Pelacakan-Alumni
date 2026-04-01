const db = require('../config/db');

exports.saveResult = (data) => {
    db.query("INSERT INTO tracking_results SET ?", data);
};

exports.getStrongMatch = (alumni_id, callback) => {
    db.query(
        "SELECT * FROM tracking_results WHERE alumni_id=? AND label='Kemungkinan Kuat'",
        [alumni_id],
        callback
    );
};