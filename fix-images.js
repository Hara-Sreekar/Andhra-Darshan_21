
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'images');

fs.readdir(imagesDir, (err, files) => {
  if (err) {
    console.error('Error reading directory:', err);
    return;
  }

  files.forEach(file => {
    const filePath = path.join(imagesDir, file);
    
    // Skip if not a file
    if (!fs.lstatSync(filePath).isFile()) return;

    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        console.error(`Error reading ${file}:`, err);
        return;
      }

      // Check if it looks like base64 (simple check)
      // Base64 often ends with = and has no whitespace if it's pure data, 
      // but the `file` command said "very long lines", so it's likely just one huge string.
      // We'll try to decode it.
      
      try {
        // Remove any whitespace just in case
        const cleanData = data.trim();
        const buffer = Buffer.from(cleanData, 'base64');
        
        // Write back as binary
        fs.writeFile(filePath, buffer, (err) => {
          if (err) {
            console.error(`Error writing ${file}:`, err);
          } else {
            console.log(`Successfully converted ${file}`);
          }
        });
      } catch (e) {
        console.error(`Error converting ${file}:`, e);
      }
    });
  });
});
