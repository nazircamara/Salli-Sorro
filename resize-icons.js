const sharp = require('sharp');

const sizes = {
    'mdpi': 48,
    'hdpi': 72,
    'xhdpi': 96,
    'xxhdpi': 144,
    'xxxhdpi': 192
};

(async () => {
    for (const [density, size] of Object.entries(sizes)) {
        const iconPath = `android/app/src/main/res/mipmap-${density}/ic_launcher.png`;
        const roundPath = `android/app/src/main/res/mipmap-${density}/ic_launcher_round.png`;
        const foregroundPath = `android/app/src/main/res/mipmap-${density}/ic_launcher_foreground.png`;
        
        try {
            // Regular icon
            await sharp('icons/quran.png')
                .resize(size, size, { fit: 'cover' })
                .toFile(iconPath);
            
            // Round icon
            await sharp('icons/quran.png')
                .resize(size, size, { fit: 'cover' })
                .toFile(roundPath);
            
            // Foreground icon (108 DPI size for adaptive icons, then scaled down)
            // Adaptive icons use 108dp which includes the background safe zone
            const foregroundSize = Math.round(size * 1.08);
            await sharp('icons/quran.png')
                .resize(foregroundSize, foregroundSize, { fit: 'cover' })
                .toFile(foregroundPath);
            
            console.log(`✓ Created ${density}: ${size}x${size} + foreground ${foregroundSize}x${foregroundSize}`);
        } catch (err) {
            console.error(`Error processing ${density}:`, err);
        }
    }
    console.log('Icon resizing complete!');
})();
