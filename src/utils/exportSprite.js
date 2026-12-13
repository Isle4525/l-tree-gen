import { drawTreeOnCanvas } from './lsystem';

export function downloadTreePng(config, { resolution = 256, pixelArt = false } = {}) {
  const offscreen = document.createElement('canvas');
  offscreen.width = resolution;
  offscreen.height = resolution;

  drawTreeOnCanvas(offscreen, config, {
    showGrid: false,
    pixelArt,
  });

  const dataUrl = offscreen.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `seedbranch-${config.id || 'custom'}-${resolution}px.png`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadTreeJson(config) {
  const jsonString = JSON.stringify(config, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `seedbranch-${config.id || 'custom'}.json`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}