import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

// Keep the sharing card reproducible and its text easy to update.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#17232f"/>
  <rect x="76" y="84" width="56" height="5" rx="2" fill="#80c6bd"/>
  <text x="76" y="156" font-family="Arial, Helvetica, sans-serif" font-size="20" letter-spacing="3" fill="#a9b9c7">RESEARCH &amp; TEACHING</text>
  <text x="72" y="280" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="80" letter-spacing="-2" fill="#f5f7fa">Jeroen Grigioni</text>
  <text x="76" y="344" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="#80c6bd">Biomedical Engineer</text>
  <text x="76" y="418" font-family="Arial, Helvetica, sans-serif" font-size="25" fill="#c9d3dc">Biomechanics · Medical Imaging · Machine Learning</text>
  <path d="M76 496 H1124" stroke="#3a4855" stroke-width="1"/>
  <text x="76" y="551" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#a9b9c7">jeroeng44.github.io</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/jeroen-grigioni-social.png', import.meta.url)));
