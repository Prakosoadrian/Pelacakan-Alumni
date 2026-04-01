const express = require("express");
const router = express.Router();
const alumniModel = require("../models/alumniModel");

router.post("/:id", (req,res)=>{

    const id = req.params.id;

    // simulasi hasil tracking
    const randomConfidence = Math.floor(Math.random()*100);

    let status = "Belum Ditemukan";
    if(randomConfidence > 80) status = "Teridentifikasi";
    else if(randomConfidence > 50) status = "Perlu Verifikasi Manual";

    alumniModel.updateStatus(id, status, randomConfidence);

    res.json({
        status: status,
        confidence: randomConfidence
    });

});

module.exports = router;