const puppeteer = require("puppeteer");

async function scrapeAlumni(nama) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.goto(`https://www.google.com/search?q=${nama}+linkedin`);

    const hasil = await page.evaluate(() => {
        let data = [];
        document.querySelectorAll("h3").forEach(el => {
            data.push(el.innerText);
        });
        return data;
    });

    await browser.close();

    return hasil[0] || "Tidak ditemukan";
}

module.exports = scrapeAlumni;