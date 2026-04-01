const searchEngine = require('../scraper/searchEngine');
const trackingModel = require('../models/trackingModel');
const alumniModel = require('../models/alumniModel');

exports.trackAlumni = async (alumni) => {

    const queries = [
        `${alumni.nama_lengkap} Universitas Muhammadiyah Malang`,
        `${alumni.nama_lengkap} ${alumni.prodi} UMM`,
        `${alumni.nama_lengkap} ORCID`,
        `${alumni.nama_lengkap} ${alumni.kota}`
    ];

    for (let query of queries) {
        const results = await searchEngine.search(query);

        for (let result of results) {

            let score = calculateScore(alumni, result.snippet);
            let label = labelScore(score);

            trackingModel.saveResult({
                alumni_id: alumni.id,
                sumber: result.source,
                link: result.link,
                snippet: result.snippet,
                score: score,
                label: label
            });
        }
    }

    updateFinalStatus(alumni.id);
};

function calculateScore(alumni, snippet) {
    let score = 0;

    if (snippet.includes(alumni.nama_lengkap)) score += 40;
    if (snippet.includes("UMM")) score += 20;
    if (alumni.kota && snippet.includes(alumni.kota)) score += 20;
    if (alumni.prodi && snippet.includes(alumni.prodi)) score += 20;

    return score;
}

function labelScore(score) {
    if (score > 80) return "Kemungkinan Kuat";
    if (score > 50) return "Perlu Verifikasi";
    return "Tidak Cocok";
}

function updateFinalStatus(alumni_id) {
    trackingModel.getStrongMatch(alumni_id, (err, rows) => {

        if (rows.length > 0) {
            alumniModel.updateStatus(alumni_id, "Teridentifikasi", 90);
        } else {
            alumniModel.updateStatus(alumni_id, "Belum Ditemukan", 30);
        }
    });
}