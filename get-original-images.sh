#!/bin/sh
# Optional: replaces the photos in public/images with the full-size originals from the live site.
set -e
cd "$(dirname "$0")/public/images"
B=https://kp.amulya.tech/images
for f in hero-parliament.jpg kp-khanal-session.jpg kp-portrait-cutout.png gallery-baitadi-airport.png gallery-geta-university.png; do curl -fL -o "$f" "$B/$f"; done
cd ../..
sed -i.bak 's/gallery-baitadi-airport.jpg/gallery-baitadi-airport.png/; s/gallery-geta-university.jpg/gallery-geta-university.png/' lib/content.ts && rm lib/content.ts.bak
echo Done
