import type { DiagramKind, ExplainerTopic, FlowStep } from '../data/explainers';

export const SHORT_WIDTH = 1080;
export const SHORT_HEIGHT = 1920;

export type SlideId = 'overview' | '1' | '2' | '3' | '4' | 'fazit';

export interface SlideOption {
  id: SlideId;
  label: string;
}

export const SLIDE_OPTIONS: SlideOption[] = [
  { id: 'overview', label: 'Übersicht' },
  { id: '1', label: 'Punkt 1' },
  { id: '2', label: 'Punkt 2' },
  { id: '3', label: 'Punkt 3' },
  { id: '4', label: 'Punkt 4' },
  { id: 'fazit', label: 'Fazit' },
];

const LOGO_URL = '/assets/web/dst_logo_compact.png';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 8
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawBackground(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#0B0E12';
  ctx.fillRect(0, 0, SHORT_WIDTH, SHORT_HEIGHT);

  const topGlow = ctx.createRadialGradient(540, 120, 40, 540, 260, 760);
  topGlow.addColorStop(0, 'rgba(220, 38, 38, 0.14)');
  topGlow.addColorStop(0.55, 'rgba(220, 38, 38, 0.03)');
  topGlow.addColorStop(1, 'rgba(11, 14, 18, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, SHORT_WIDTH, 980);

  ctx.fillStyle = '#DC2626';
  ctx.fillRect(72, 110, 96, 6);
}

function drawHeaderAndFooter(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  topic: ExplainerTopic,
  slideBadge: string
) {
  if (logoImg) {
    const targetH = 44;
    const scale = targetH / logoImg.height;
    const targetW = logoImg.width * scale;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.drawImage(logoImg, 72, 140, targetW, targetH);
    ctx.restore();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 42px "Archivo", system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('DST', 72, 178);
  }

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 24px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(slideBadge, SHORT_WIDTH - 72, 172);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#F87171';
  ctx.font = '600 25px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText(topic.engine, 72, 248);

  ctx.strokeStyle = '#232B38';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 1730);
  ctx.lineTo(SHORT_WIDTH - 72, 1730);
  ctx.stroke();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 26px "DM Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('schrauber-turke.de', 72, 1778);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 24px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('@Schrauber-turke', SHORT_WIDTH - 72, 1778);

  ctx.fillStyle = '#64748B';
  ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Schematische Darstellung · Copyright by Schrauber-Türke', 72, 1818);
}

function drawCoverImageInBox(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
): { dx: number; dy: number; dw: number; dh: number } {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let dw = w;
  let dh = h;
  let dx = x;
  let dy = y;

  if (imgRatio > boxRatio) {
    dw = h * imgRatio;
    dx = x - (dw - w) / 2;
  } else {
    dh = w / imgRatio;
    dy = y - (dh - h) / 2;
  }

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 24);
  ctx.clip();
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();

  ctx.strokeStyle = '#232B38';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, x, y, w, h, 24);
  ctx.stroke();

  return { dx, dy, dw, dh };
}

function drawFlowSchematic(
  ctx: CanvasRenderingContext2D,
  kind: DiagramKind,
  steps: FlowStep[],
  x: number,
  y: number,
  w: number,
  h: number,
  activeIdx: number | null
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 24);
  ctx.fillStyle = '#12171F';
  ctx.fill();
  ctx.strokeStyle = '#232B38';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (kind === 'dpf-cycle') {
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(x + 56, y + h - 86);
    ctx.bezierCurveTo(x + 220, y + h - 108, x + 390, y + 210, x + 610, y + 104);
    ctx.bezierCurveTo(x + 710, y + 104, x + 760, y + h - 98, x + w - 56, y + h - 98);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#F87171';
    ctx.font = '600 22px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ca. 600 °C Freibrennen', x + 600, y + 72);

    const nodes = [
      { cx: x + 135, cy: y + h - 150, label: 'Rußaufbau' },
      { cx: x + 365, cy: y + h - 190, label: 'Sensor-Check' },
      { cx: x + 600, cy: y + 160, label: 'Regeneration' },
      { cx: x + 815, cy: y + h - 165, label: 'Abbruch-Risiko' },
    ];

    steps.forEach((step, idx) => {
      const node = nodes[idx];
      if (!node) return;
      const isActive = activeIdx === idx;
      if (idx < nodes.length - 1) {
        const next = nodes[idx + 1];
        ctx.strokeStyle = idx === 2 ? '#DC2626' : '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(node.cx + 42, node.cy);
        ctx.lineTo(next.cx - 42, next.cy);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(node.cx, node.cy, 44, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#DC2626' : step.accent ? '#2B1114' : '#0B0E12';
      ctx.fill();
      ctx.strokeStyle = isActive ? '#FFFFFF' : idx === 3 ? '#7F1D1D' : '#475569';
      ctx.lineWidth = isActive ? 4 : 3;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 28px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(step.code, node.cx, node.cy + 10);
      ctx.fillStyle = isActive ? '#FFFFFF' : '#CBD5E1';
      ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
      ctx.fillText(node.label, node.cx, node.cy + 78);
    });
  } else {
    const headerText: Record<Exclude<DiagramKind, 'dpf-cycle'>, string> = {
      'oil-flow': 'Prüfreihenfolge: von einfach nach aufwendig',
      'cruise-control': 'Regelkreis: Vorrang immer beim Fahrer',
      'ride-height': '4 technische Grenzen beim Tieferlegen',
      'tuev-tuning': 'Recht & Abnahme beim Tuning (DE)',
      'tire-braking': 'Reifen & Bremsweg auf einen Blick',
      'drive-modes': 'Mercedes-Fahrmodi: C / S / M / A',
      'trailer-rules': 'Anhänger-Klassen: B / B96 / BE & Tempo 100',
      'reset-sequence': 'Schritt-für-Schritt-Reset ohne OBD',
      'quick-tips': '4 Praxis-Tipps ohne Werkzeug & OBD',
      'chain-reaction': 'Kettenreaktion: Ursache → Folgefehler',
      'sensor-compare': 'Profi-Abgleich: Werte & erlaubte Differenz',
      'search-routine': 'Suchroutine: Schritt für Schritt eingrenzen',
      'engine-guide': 'Technik-Überblick: Aufbau & Schwachstellen',
      'timing-chain': 'Steuerkette: Aufbau, Spanner & Risiken',
      'mirror-cones': 'Spiegel richtig einstellen · Toter Winkel',
      'chassis-overview': 'Fahrwerk & Verschleiß: Darauf achten',
      'driving-school': 'Fahrpraxis: Sicher & entspannt im Alltag',
      'traffic-rules': 'Regeln, Sicherheit & Rechte (DE)',
      'assist-tech': 'Moderne Technik & Assistenten erklärt',
      'hybrid-series': 'Hybrid-Serie (1–5): Aufbau, Plus & Minus',
      'ev-facts': 'E-Auto Faktencheck (1–6): Zahlen & Wahrheit',
      'used-car': 'Gebrauchtwagen-Serie (1–6): Technik-Check',
      'everyday-why': 'Alltags-Aha: Warum passiert das wirklich?',
      'oem-guide': 'Teile-Wahrheit: Original vs. OEM vs. Fake',
      'mb-timeline': 'Mercedes-Historie (1–12): Generationen & Technik',
    };

    const innerPad = 36;
    const gap = 22;
    const boxW = (w - innerPad * 2 - gap) / 2;
    const boxH = (h - innerPad * 2 - gap - 44) / 2;

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 22px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(headerText[kind], x + innerPad, y + 48);

    steps.forEach((step, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = x + innerPad + col * (boxW + gap);
      const by = y + 72 + row * (boxH + gap);
      const isActive = activeIdx === idx;
      const isWarn = Boolean(step.accent);

      drawRoundedRect(ctx, bx, by, boxW, boxH, 18);
      ctx.fillStyle = isActive ? '#221012' : '#0B0E12';
      ctx.fill();
      ctx.strokeStyle = isActive ? '#DC2626' : isWarn ? '#7F1D1D' : '#2D3748';
      ctx.lineWidth = isActive ? 4 : 2;
      ctx.stroke();

      ctx.fillStyle = isActive || isWarn ? '#F87171' : '#94A3B8';
      ctx.font = '700 24px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(step.code, bx + 24, by + 44);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 26px "Archivo", system-ui, sans-serif';
      const titleLines = wrapLines(ctx, step.title, boxW - 48, 2);
      titleLines.forEach((line, i) => {
        ctx.fillText(line, bx + 24, by + 84 + i * 32);
      });

      ctx.fillStyle = '#A3B1C6';
      ctx.font = '400 21px "DM Sans", system-ui, sans-serif';
      ctx.fillText(step.shortNote, bx + 24, by + boxH - 22);
    });
  }

  ctx.restore();
}

export async function renderShortCanvas(
  canvas: HTMLCanvasElement,
  topic: ExplainerTopic,
  slideId: SlideId
): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness issues
    }
  }

  canvas.width = SHORT_WIDTH;
  canvas.height = SHORT_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const [logoImg, cutawayImg] = await Promise.all([
    loadImage(LOGO_URL),
    topic.kind === 'cutaway' ? loadImage(topic.image) : Promise.resolve(null),
  ]);

  drawBackground(ctx);

  const badgeMap: Record<SlideId, string> = {
    overview: 'Übersicht · 9:16',
    '1': 'Schritt 1 / 4',
    '2': 'Schritt 2 / 4',
    '3': 'Schritt 3 / 4',
    '4': 'Schritt 4 / 4',
    fazit: 'Fazit · Merke',
  };

  drawHeaderAndFooter(ctx, logoImg, topic, badgeMap[slideId]);

  const contentX = 72;
  const contentW = SHORT_WIDTH - 144;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 52px "Archivo", system-ui, sans-serif';

  if (slideId === 'overview') {
    const titleLines = wrapLines(ctx, topic.title, contentW, 3);
    let ty = 322;
    titleLines.forEach((line) => {
      ctx.fillText(line, contentX, ty);
      ty += 62;
    });

    const imgY = ty + 18;
    const imgH = 526;
    if (topic.kind === 'cutaway' && cutawayImg) {
      const box = drawCoverImageInBox(ctx, cutawayImg, contentX, imgY, contentW, imgH);
      topic.hotspots.forEach((spot) => {
        const px = box.dx + (spot.x / 100) * box.dw;
        const py = box.dy + (spot.y / 100) * box.dh;
        if (px < contentX + 20 || px > contentX + contentW - 20) return;
        ctx.beginPath();
        ctx.arc(px, py, 26, 0, Math.PI * 2);
        ctx.fillStyle = '#DC2626';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 24px "IBM Plex Mono", ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(spot.number, px, py + 8);
      });
    } else if (topic.kind !== 'cutaway') {
      drawFlowSchematic(ctx, topic.kind, topic.steps, contentX, imgY, contentW, imgH, null);
    }

    let listY = imgY + imgH + 40;
    const items =
      topic.kind === 'cutaway'
        ? topic.hotspots.map((spot) => ({ num: spot.number, title: spot.label, desc: spot.role }))
        : topic.steps.map((step, i) => ({ num: String(i + 1), title: step.title, desc: step.symptom }));

    items.forEach((item) => {
      const cardH = 122;
      drawRoundedRect(ctx, contentX, listY, contentW, cardH, 16);
      ctx.fillStyle = '#12171F';
      ctx.fill();
      ctx.strokeStyle = '#232B38';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(contentX + 46, listY + cardH / 2, 23, 0, Math.PI * 2);
      ctx.fillStyle = '#DC2626';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 23px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(item.num, contentX + 46, listY + cardH / 2 + 8);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 27px "Archivo", system-ui, sans-serif';
      ctx.fillText(item.title, contentX + 92, listY + 44);

      ctx.fillStyle = '#A3B1C6';
      ctx.font = '400 22px "DM Sans", system-ui, sans-serif';
      const descLines = wrapLines(ctx, item.desc, contentW - 122, 2);
      descLines.forEach((dl, i) => {
        ctx.fillText(dl, contentX + 92, listY + 78 + i * 26);
      });

      listY += cardH + 16;
    });
  } else if (slideId === 'fazit') {
    const titleLines = wrapLines(ctx, topic.title, contentW, 3);
    let ty = 340;
    titleLines.forEach((line) => {
      ctx.fillText(line, contentX, ty);
      ty += 64;
    });

    const imgY = ty + 30;
    const imgH = 526;
    if (topic.kind === 'cutaway' && cutawayImg) {
      drawCoverImageInBox(ctx, cutawayImg, contentX, imgY, contentW, imgH);
    } else if (topic.kind !== 'cutaway') {
      drawFlowSchematic(ctx, topic.kind, topic.steps, contentX, imgY, contentW, imgH, null);
    }

    const boxY = imgY + imgH + 56;
    drawRoundedRect(ctx, contentX, boxY, contentW, 340, 24);
    ctx.fillStyle = '#12171F';
    ctx.fill();
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#F87171';
    ctx.font = '600 26px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Kurz gesagt', contentX + 44, boxY + 64);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 36px "DM Sans", system-ui, sans-serif';
    const takeawayLines = wrapLines(ctx, topic.takeaway, contentW - 88, 5);
    takeawayLines.forEach((line, i) => {
      ctx.fillText(line, contentX + 44, boxY + 126 + i * 48);
    });

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 26px "DM Sans", system-ui, sans-serif';
    ctx.fillText('Mehr Praxistipps & Checklisten: schrauber-turke.de', contentX + 44, boxY + 412);
  } else {
    const idx = Number(slideId) - 1;
    const item =
      topic.kind === 'cutaway'
        ? {
            num: topic.hotspots[idx].number,
            title: topic.hotspots[idx].label,
            role: topic.hotspots[idx].role,
            symptom: topic.hotspots[idx].symptom,
            tip: topic.hotspots[idx].checkTip,
          }
        : {
            num: String(idx + 1),
            title: topic.steps[idx].title,
            role: topic.steps[idx].detail,
            symptom: topic.steps[idx].symptom,
            tip: topic.steps[idx].checkTip,
          };

    ctx.fillStyle = '#DC2626';
    ctx.font = '700 32px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(`Punkt ${item.num} von 4`, contentX, 318);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 56px "Archivo", system-ui, sans-serif';
    const titleLines = wrapLines(ctx, item.title, contentW, 2);
    let ty = 390;
    titleLines.forEach((line) => {
      ctx.fillText(line, contentX, ty);
      ty += 66;
    });

    const imgY = ty + 22;
    const imgH = 526;
    if (topic.kind === 'cutaway' && cutawayImg) {
      const box = drawCoverImageInBox(ctx, cutawayImg, contentX, imgY, contentW, imgH);
      topic.hotspots.forEach((spot, sIdx) => {
        const px = box.dx + (spot.x / 100) * box.dw;
        const py = box.dy + (spot.y / 100) * box.dh;
        const isActive = sIdx === idx;
        ctx.beginPath();
        ctx.arc(px, py, isActive ? 34 : 22, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? '#DC2626' : 'rgba(11, 14, 18, 0.8)';
        ctx.fill();
        ctx.strokeStyle = isActive ? '#FFFFFF' : 'rgba(255,255,255,0.6)';
        ctx.lineWidth = isActive ? 4 : 2;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `${isActive ? 700 : 600} ${isActive ? 28 : 20}px "IBM Plex Mono", ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(spot.number, px, py + (isActive ? 10 : 7));
      });
    } else if (topic.kind !== 'cutaway') {
      drawFlowSchematic(ctx, topic.kind, topic.steps, contentX, imgY, contentW, imgH, idx);
    }

    let cardY = imgY + imgH + 42;
    const blocks = [
      { label: 'Funktion', text: item.role, highlight: false },
      { label: 'Typisches Zeichen', text: item.symptom, highlight: false },
      { label: 'Prüftipp', text: item.tip, highlight: true },
    ];

    blocks.forEach((block) => {
      ctx.font = '400 27px "DM Sans", system-ui, sans-serif';
      const lines = wrapLines(ctx, block.text, contentW - 76, 4);
      const bh = 80 + lines.length * 36;

      drawRoundedRect(ctx, contentX, cardY, contentW, bh, 20);
      ctx.fillStyle = block.highlight ? '#1B1113' : '#12171F';
      ctx.fill();
      ctx.strokeStyle = block.highlight ? '#DC2626' : '#232B38';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = block.highlight ? '#F87171' : '#94A3B8';
      ctx.font = '600 22px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText(block.label, contentX + 38, cardY + 40);

      ctx.fillStyle = '#F1F5F9';
      ctx.font = '400 27px "DM Sans", system-ui, sans-serif';
      lines.forEach((line, i) => {
        ctx.fillText(line, contentX + 38, cardY + 82 + i * 36);
      });

      cardY += bh + 20;
    });
  }
}

export function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
