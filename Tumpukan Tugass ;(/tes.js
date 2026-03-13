const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');

const targetDir = __dirname;

function fastSolve() {
    console.time("⏱️ Durasi Total");

    // Queue bisa berisi path ZIP dari disk atau buffer ZIP hasil ekstrak nested.
    const queue = fs
        .readdirSync(targetDir)
        .filter(f => f.toLowerCase().endsWith('.zip'))
        .map(fileName => ({
            source: 'disk',
            name: fileName,
            filePath: path.join(targetDir, fileName)
        }));

    while (queue.length > 0) {
        const currentZip = queue.shift();

        try {
            const zip = currentZip.source === 'disk'
                ? new AdmZip(currentZip.filePath)
                : new AdmZip(currentZip.buffer);
            const zipEntries = zip.getEntries();

            zipEntries.forEach(entry => {
                if (entry.isDirectory) {
                    return;
                }

                const entryName = entry.entryName.toLowerCase();

                if (entryName.includes('flag.txt')) {
                    const content = entry.getData().toString('utf8');
                    console.log(`\n🎉 FLAG DITEMUKAN: ${content.trim()}`);
                    console.timeEnd("⏱️ Durasi Total");
                    process.exit(0);
                }

                if (entryName.endsWith('.zip')) {
                    queue.push({
                        source: 'buffer',
                        name: entry.entryName,
                        buffer: entry.getData()
                    });
                }
            });

            console.log(`📦 Processed: ${currentZip.name}`);

        } catch (err) {
            console.error(`❌ Error pada ${currentZip.name}: ${err.message}`);
        }
    }

    console.log('⚠️ Flag tidak ditemukan.');
    console.timeEnd("⏱️ Durasi Total");
}

fastSolve();