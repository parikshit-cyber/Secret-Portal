const pdf = require('pdf-parse');
const https = require('https');

async function test() {
    try {
        const url = "https://cara.wcd.gov.in/PDF/m_DM_list_details03122021.pdf";
        const options = { headers: { 'User-Agent': 'Mozilla/5.0','Accept':'application/pdf' }};
        
        const pdfBuffer = await new Promise((resolve, reject) => {
             https.get(url, options, (res) => {
                 const chunks = [];
                 res.on('data', (c) => chunks.push(c));
                 res.on('end', () => resolve(Buffer.concat(chunks)));
                 res.on('error', (e) => reject(e));
             });
        });

        // Version 1.1.1 is just a function
        const data = await pdf(pdfBuffer);
        const txt = data.text;
        
        // Find Rewa
        const pos = txt.toUpperCase().indexOf("REWA");
        if(pos !== -1) {
            console.log("Chunk:", txt.substring(pos - 100, pos + 300));
        } else {
            console.log("REWA not found. Sample:", txt.substring(2000, 3000));
        }
    } catch(e) { console.error(e); }
}
test();
