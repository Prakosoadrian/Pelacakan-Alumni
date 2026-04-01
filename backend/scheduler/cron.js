const cron = require('node-cron');
const db = require('../config/db');
const trackingService = require('../services/trackingService');

cron.schedule('0 0 * * 0', () => { // setiap minggu

    console.log("Scheduler jalan...");

    db.query("SELECT * FROM alumni WHERE status='Belum Dilacak'", async (err, rows) => {

        for (let alumni of rows) {
            await trackingService.trackAlumni(alumni);
        }
    });

});