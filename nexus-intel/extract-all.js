const pdf = require('pdf-parse');
const https = require('https');
const fs = require('fs');

async function extractAll() {
    try {
        const url = "https://cara.wcd.gov.in/PDF/m_DM_list_details03122021.pdf";
        const options = { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }};
        
        console.log("Downloading Full Registry...");
        const pdfBuffer = await new Promise((resolve, reject) => {
             https.get(url, options, (res) => {
                 const chunks = [];
                 res.on('data', (c) => chunks.push(c));
                 res.on('end', () => resolve(Buffer.concat(chunks)));
                 res.on('error', (e) => reject(e));
             });
        });

        const data = await pdf(pdfBuffer);
        const text = data.text;
        const lines = text.split('\n');
        
        const districtList = [];
        // The PDF has rows like "S.No | State | District | Name | Phone | Email"
        // Lines usually contain "State | District | Name ..." or similar
        for (let line of lines) {
            if (line.includes('|')) {
                const cells = line.split('|').map(c => c.trim());
                if (cells.length >= 4) {
                    districtList.push({
                       state: cells[1],
                       district: cells[2],
                       dmName: cells[3],
                       phone: line.match(/\d{3,5}-\d{6,8}|\d{10,12}/)?.[0] || 'N/A'
                    });
                }
            }
        }
        
        fs.writeFileSync('district_dm_registry.json', JSON.stringify(districtList.slice(0, 100), null, 2));
        console.log(`Extracted ${districtList.length} districts.`);
    } catch(e) { console.error(e); }
}
extractAll();
