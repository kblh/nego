// Skript pro generování PNG ikon pro PWA
// Spusťte pomocí: node generate-icons.js
// Vyžaduje: npm install canvas (nebo použijte generate-icons.html v prohlížeči)

const fs = require('fs');
const { createCanvas } = require('canvas');

function generateIcon(size, filename) {
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext('2d');
    
    // Černé pozadí
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, size, size);
    
    // Bílý kruh (kamera)
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.25;
    
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fill();
    
    // Černý vnitřní kruh
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.65, 0, 2 * Math.PI);
    ctx.fill();
    
    // Bílý obdélník nahoře (flash)
    const flashWidth = size * 0.22;
    const flashHeight = size * 0.08;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(centerX - flashWidth / 2, centerY - radius - flashHeight * 1.5, flashWidth, flashHeight);
    
    // Uložení jako PNG
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filename, buffer);
    console.log(`Ikona ${filename} byla vytvořena (${size}x${size}px)`);
}

// Generování ikon
try {
    generateIcon(192, 'icon-192.png');
    generateIcon(512, 'icon-512.png');
    console.log('Všechny ikony byly úspěšně vygenerovány!');
} catch (error) {
    console.error('Chyba při generování ikon:', error.message);
    console.log('\nAlternativa: Otevřete generate-icons.html v prohlížeči a stáhněte ikony ručně.');
    console.log('Nebo nainstalujte canvas: npm install canvas');
}

