const { Jimp } = require('jimp'); // Perhatikan kurung kurawal { }
const jsQR = require('jsqr');
const fs = require('fs');
const path = require('path');

const directoryPath = './Absensi_Pagi';

async function scanFolder() {
  try {
    if (!fs.existsSync(directoryPath)) {
      console.error(`Folder ${directoryPath} tidak ditemukan!`);
      return;
    }

    const files = fs.readdirSync(directoryPath);
    console.log(`Memindai folder: ${directoryPath}...\n`);

    for (const file of files) {
      const filePath = path.join(directoryPath, file);
      
      if (file.match(/\.(jpg|jpeg|png|bmp)$/i)) {
        try {
          const image = await Jimp.read(filePath);
          
          // Mengambil bitmap data
          const { data, width, height } = image.bitmap;
          
          // Dekoding QR
          const code = jsQR(new Uint8ClampedArray(data), width, height);

          if (code) {
            console.log(`✅ [${file}]: ${code.data}`);
          } else {
            console.log(`❌ [${file}]: QR tidak terdeteksi.`);
          }
        } catch (imgErr) {
          console.error(`Error membaca file ${file}:`, imgErr.message);
        }
      }
    }
  } catch (err) {
    console.error('Terjadi kesalahan sistem:', err);
  }
}

scanFolder();