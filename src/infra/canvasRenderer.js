export function renderSegments(ctx, segments, config, options = {}) {
  const { width, height } = ctx.canvas;
  const { pixelArt = false } = options;
  const scale = width / 320;
  const offsetX = width / 2;
  const offsetY = height * 0.94;
  ctx.lineCap = pixelArt ? 'butt' : 'round';
  for (const segment of segments) {
    if (segment.type === 'leaf') {
      const radius = Math.max(1.5, 2.6 * scale);
      const x = offsetX + segment.x * scale;
      const y = offsetY + segment.y * scale;
      ctx.fillStyle = config.leafColor;
      if (pixelArt) ctx.fillRect(Math.round(x - radius), Math.round(y - radius), Math.ceil(radius * 2), Math.ceil(radius * 2));
      else { ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill(); }
      continue;
    }
    ctx.strokeStyle = segment.depth >= 3 ? config.leafColor : config.trunkColor;
    ctx.lineWidth = Math.max(1, (6 - segment.depth * 0.85) * scale);
    ctx.beginPath();
    const point = (x) => pixelArt ? Math.round(x) : x;
    ctx.moveTo(point(offsetX + segment.x1 * scale), point(offsetY + segment.y1 * scale));
    ctx.lineTo(point(offsetX + segment.x2 * scale), point(offsetY + segment.y2 * scale));
    ctx.stroke();
  }
}
