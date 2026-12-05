export const contentType = 'image/svg+xml';
export const size = { width: 180, height: 180 };

export default function AppleIcon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
  <rect width="64" height="64" rx="14" fill="#1f266d"/>
  <path d="M22 10h20a6 6 0 0 1 6 6v30a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z" fill="#f7f5ef"/>
  <path d="M22 10a6 6 0 0 0-6 6v28a6 6 0 0 0 12 0V16a6 6 0 0 0-6-6z" fill="#dde1f6"/>
  <ellipse cx="22" cy="44" rx="6" ry="4.5" fill="#bcc3ec"/>
  <ellipse cx="22" cy="44" rx="3" ry="2" fill="#8e98da"/>
  <rect x="31" y="19" width="12" height="2.6" rx="1.3" fill="#262a80"/>
  <rect x="31" y="26" width="12" height="2.6" rx="1.3" fill="#262a80"/>
  <rect x="31" y="33" width="12" height="2.6" rx="1.3" fill="#262a80"/>
  <rect x="31" y="40" width="8" height="2.6" rx="1.3" fill="#f5b301"/>
</svg>`;
  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}
