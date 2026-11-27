export function normalizeYouTubeUrl(input) {
  const s = String(input ?? '').trim();
  // Blank / "null" / "pending" means: no video yet -> stored as empty
  if (!s || ['null', 'none', 'n/a', 'na', '-', 'pending'].includes(s.toLowerCase())) return '';
  try {
    const u = new URL(s);
    let id = '';
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
    else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(u.hostname)) {
      if (u.pathname === '/watch') id = u.searchParams.get('v') || '';
      else if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2] || '';
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2] || '';
    }
    if (!/^[\w-]{11}$/.test(id)) return null;
    return `https://www.youtube.com/watch?v=${id}`;
  } catch { return null; }
}