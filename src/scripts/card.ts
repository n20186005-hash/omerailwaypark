type CardSize = 'square' | 'postcard' | 'story';
type CardStyle = 'classic' | 'blueprint' | 'mono';

type Palette = {
  paper: string;
  ink: string;
  accent: string;
  sub: string;
  overlay: string;
};

const sizeMap: Record<CardSize, { label: string; width: number; height: number }> = {
  square: { label: '1:1', width: 1080, height: 1080 },
  postcard: { label: 'はがき縦版', width: 1080, height: 1620 },
  story: { label: '9:16', width: 1080, height: 1920 },
};

const paletteMap: Record<CardStyle, Palette> = {
  classic: { paper: '#f7ead4', ink: '#1c1916', accent: '#e6541a', sub: '#7d4c2f', overlay: 'rgba(20, 18, 15, 0.52)' },
  blueprint: { paper: '#e7f0f4', ink: '#0c2f46', accent: '#0b4a78', sub: '#416577', overlay: 'rgba(7, 41, 63, 0.55)' },
  mono: { paper: '#f1eee7', ink: '#1f1f1c', accent: '#343434', sub: '#68635d', overlay: 'rgba(17, 17, 15, 0.58)' },
};

const canvas = document.querySelector<HTMLCanvasElement>('#memory-card-canvas');
const titleInput = document.querySelector<HTMLInputElement>('#card-title');
const dateInput = document.querySelector<HTMLInputElement>('#card-date');
const sizeSelect = document.querySelector<HTMLSelectElement>('#card-size');
const styleSelect = document.querySelector<HTMLSelectElement>('#card-style');
const fileInputs = Array.from(document.querySelectorAll<HTMLInputElement>('[data-card-file]'));
const downloadButton = document.querySelector<HTMLButtonElement>('#card-download');
const resetButton = document.querySelector<HTMLButtonElement>('#card-reset-photo');
const statusNode = document.querySelector<HTMLElement>('#card-status');

let loadedImage: HTMLImageElement | null = null;
let objectUrl: string | null = null;

const getContext = () => canvas?.getContext('2d') ?? null;

const formatDate = () => {
  const today = new Date();
  return `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;
};

const setStatus = (text: string) => {
  if (statusNode) statusNode.textContent = text;
};

const drawCoverImage = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, width: number, height: number) => {
  const imageRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imageRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / canvasRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
};

const drawPlaceholder = (ctx: CanvasRenderingContext2D, width: number, height: number, palette: Palette) => {
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, palette.paper);
  grad.addColorStop(1, '#d8c3a4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(28,25,22,0.15)';
  ctx.lineWidth = Math.max(8, width * 0.012);
  for (let y = height * 0.14; y < height; y += height * 0.13) {
    ctx.beginPath();
    ctx.moveTo(width * 0.1, y);
    ctx.lineTo(width * 0.9, y + width * 0.04);
    ctx.stroke();
  }

  ctx.fillStyle = palette.accent;
  ctx.beginPath();
  ctx.arc(width * 0.68, height * 0.34, width * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath();
  ctx.arc(width * 0.68, height * 0.34, width * 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(28,25,22,0.78)';
  ctx.fillRect(width * 0.18, height * 0.48, width * 0.62, height * 0.08);
  ctx.fillStyle = palette.paper;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(width * (0.25 + i * 0.1), height * 0.57, width * 0.035, 0, Math.PI * 2);
    ctx.fill();
  }
};

const drawCard = () => {
  if (!canvas) return;
  const ctx = getContext();
  if (!ctx) return;

  const selectedSize = (sizeSelect?.value ?? 'square') as CardSize;
  const selectedStyle = (styleSelect?.value ?? 'classic') as CardStyle;
  const size = sizeMap[selectedSize] ?? sizeMap.square;
  const palette = paletteMap[selectedStyle] ?? paletteMap.classic;
  const title = titleInput?.value.trim() || '青梅鉄道公園';
  const date = dateInput?.value.trim() || formatDate();

  canvas.width = size.width;
  canvas.height = size.height;

  if (loadedImage) {
    drawCoverImage(ctx, loadedImage, size.width, size.height);
  } else {
    drawPlaceholder(ctx, size.width, size.height, palette);
  }

  const overlayHeight = Math.max(330, size.height * 0.27);
  const grad = ctx.createLinearGradient(0, size.height - overlayHeight, 0, size.height);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(0.45, palette.overlay);
  grad.addColorStop(1, palette.overlay);
  ctx.fillStyle = grad;
  ctx.fillRect(0, size.height - overlayHeight, size.width, overlayHeight);

  const margin = size.width * 0.08;
  ctx.fillStyle = '#fffaf0';
  ctx.font = `900 ${Math.round(size.width * 0.072)}px -apple-system, BlinkMacSystemFont, "Yu Gothic", sans-serif`;
  ctx.textBaseline = 'alphabetic';
  wrapText(ctx, title, margin, size.height - margin * 1.95, size.width - margin * 2, size.width * 0.085);

  ctx.font = `700 ${Math.round(size.width * 0.032)}px -apple-system, BlinkMacSystemFont, "Yu Gothic", sans-serif`;
  ctx.fillStyle = 'rgba(255,250,240,0.86)';
  ctx.fillText(date, margin, size.height - margin * 0.85);

  ctx.strokeStyle = '#fffaf0';
  ctx.lineWidth = Math.max(5, size.width * 0.006);
  ctx.beginPath();
  ctx.moveTo(margin, size.height - margin * 1.35);
  ctx.lineTo(size.width - margin, size.height - margin * 1.35);
  ctx.stroke();

  ctx.fillStyle = palette.accent;
  ctx.fillRect(0, 0, size.width, Math.max(20, size.height * 0.016));
  ctx.fillStyle = 'rgba(255,250,240,0.92)';
  ctx.font = `800 ${Math.round(size.width * 0.026)}px -apple-system, BlinkMacSystemFont, "Yu Gothic", sans-serif`;
  ctx.fillText(`OME RAILWAY PARK / ${size.label}`, margin, Math.max(64, size.height * 0.055));

  setStatus('プレビューを更新しました。写真・文字は端末内だけで処理されています。');
};

const wrapText = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
  const chars = Array.from(text);
  let line = '';
  const lines: string[] = [];
  chars.forEach((char) => {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  const startY = y - lineHeight * Math.max(0, lines.length - 1);
  lines.slice(0, 2).forEach((lineText, index) => {
    ctx.fillText(lineText, x, startY + index * lineHeight);
  });
};

const loadFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    setStatus('画像ファイルを選択してください。');
    return;
  }
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    loadedImage = image;
    drawCard();
    setStatus('写真を読み込みました。写真はアップロードされません。');
  };
  image.onerror = () => setStatus('写真を読み込めませんでした。別の画像を選んでください。');
  image.src = objectUrl;
};

fileInputs.forEach((input) => {
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (file) loadFile(file);
    input.value = '';
  });
});

[titleInput, dateInput, sizeSelect, styleSelect].forEach((el) => {
  el?.addEventListener('input', drawCard);
  el?.addEventListener('change', drawCard);
});

downloadButton?.addEventListener('click', () => {
  if (!canvas) return;
  drawCard();
  const link = document.createElement('a');
  link.download = 'ome-railway-park-memory-card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  setStatus('記念カードを端末に保存しました。');
});

resetButton?.addEventListener('click', () => {
  loadedImage = null;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = null;
  drawCard();
  setStatus('写真を外しました。');
});

if (dateInput && !dateInput.value) dateInput.value = formatDate();
drawCard();
