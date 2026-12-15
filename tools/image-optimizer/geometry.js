'use strict';
// Use normalized focal coordinates on the orientation-corrected image.
function geometry(sw, sh, maxWidth, maxHeight, cover = false, x = .5, y = .5) {
  if (![sw, sh, maxWidth].every(n => Number.isFinite(n) && n > 0) ||
      !(maxHeight === Infinity || Number.isFinite(maxHeight) && maxHeight > 0) ||
      ![x, y].every(n => Number.isFinite(n) && n >= 0 && n <= 1) ||
      (cover && maxHeight === Infinity)) throw RangeError('Invalid dimensions or focal position.');
  const ratio = maxWidth / maxHeight;
  const cw = cover ? Math.min(sw, sh * ratio) : sw;
  const ch = cover ? Math.min(sh, sw / ratio) : sh;
  const clamp = (n, limit) => Math.max(0, Math.min(limit,n));
  const sx = clamp(sw*x-cw/2, sw-cw);
  const sy = clamp(sh*y-ch/2, sh-ch);
  const scale = Math.min(1,maxWidth/cw,maxHeight/ch);
  const width = Math.min(maxWidth, Math.max(1,Math.round(cw*scale)));
  const height = Math.min(maxHeight, Math.max(1,Math.round(ch*scale)));
  return {sx,sy,cw,ch,width,height};
}
