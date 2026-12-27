import type { ExplainerTopic } from '../data/explainers';
import type { ShortScript } from '../data/shortScripts';
import type { SlideId } from './shortCanvas';

export interface SlideScriptCue {
  slideId: SlideId;
  file: string;
  label: string;
  timing: string;
  durationSec: number;
  text: string;
}

function estimateSeconds(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // Natural calm German speaking pace (~2.3 words/sec)
  return Math.max(4, Math.round(words / 2.3));
}

function formatRange(start: number, duration: number): string {
  const end = start + duration;
  const fmt = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s} s`;
  };
  return `${fmt(start)}–${fmt(end)}`;
}

function ensureSentenceEnd(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function buildSlideCues(topic: ExplainerTopic): SlideScriptCue[] {
  const raw: Array<{ slideId: SlideId; label: string; text: string }> = [];

  // Slide 1: Overview
  raw.push({
    slideId: 'overview',
    label: 'Übersicht',
    text: `${ensureSentenceEnd(topic.title)} ${ensureSentenceEnd(topic.intro)}`,
  });

  // Slides 2–5: Exact wording from the 4 hotspots or steps drawn on each PNG
  if (topic.kind === 'cutaway') {
    topic.hotspots.forEach((spot, idx) => {
      const slideNum = String(idx + 1) as SlideId;
      raw.push({
        slideId: slideNum,
        label: `Punkt ${spot.number}: ${spot.label}`,
        text: `Punkt ${spot.number}: ${ensureSentenceEnd(spot.label)} ${ensureSentenceEnd(spot.role)} Typisches Zeichen: ${ensureSentenceEnd(spot.symptom)} Prüftipp: ${ensureSentenceEnd(spot.checkTip)}`,
      });
    });
  } else {
    topic.steps.forEach((step, idx) => {
      const slideNum = String(idx + 1) as SlideId;
      raw.push({
        slideId: slideNum,
        label: `Punkt ${idx + 1}: ${step.title}`,
        text: `Punkt ${idx + 1}: ${ensureSentenceEnd(step.title)} ${ensureSentenceEnd(step.detail)} Typisches Zeichen: ${ensureSentenceEnd(step.symptom)} Prüftipp: ${ensureSentenceEnd(step.checkTip)}`,
      });
    });
  }

  // Slide 6: Fazit
  raw.push({
    slideId: 'fazit',
    label: 'Fazit',
    text: `Kurz gesagt: ${ensureSentenceEnd(topic.takeaway)} Mehr Praxistipps findest du auf schrauber-turke.de.`,
  });

  let cursor = 0;
  return raw.map((item) => {
    const durationSec = estimateSeconds(item.text);
    const cue: SlideScriptCue = {
      slideId: item.slideId,
      file: `${item.slideId}-9x16.png`,
      label: item.label,
      timing: formatRange(cursor, durationSec),
      durationSec,
      text: item.text,
    };
    cursor += durationSec;
    return cue;
  });
}

export function getTotalDurationLabel(cues: SlideScriptCue[]): string {
  const total = cues.reduce((sum, cue) => sum + cue.durationSec, 0);
  if (total < 60) return `ca. ${total} Sek.`;
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return secs > 0 ? `ca. ${mins}:${String(secs).padStart(2, '0')} Min.` : `ca. ${mins} Min.`;
}

export function buildSyncedScriptText(
  topic: ExplainerTopic,
  mode: 'slides' | 'clean'
): string {
  const cues = buildSlideCues(topic);
  if (mode === 'clean') {
    return cues.map((cue) => cue.text).join('\n\n');
  }
  return cues
    .map((cue) => `[${cue.file} · ${cue.timing} · ${cue.label}]\n${cue.text}`)
    .join('\n\n');
}

export function buildFullArchiveTxt(
  topic: ExplainerTopic,
  meta?: ShortScript
): string {
  const cues = buildSlideCues(topic);
  const totalDuration = getTotalDurationLabel(cues);

  const headerLines = [
    `TITEL: ${meta?.title ?? topic.title}`,
    `DAUER (bei ruhigem Lesen): ${totalDuration}`,
    `KATEGORIE: ${topic.group} · ${topic.engine}`,
    '',
    'BESCHREIBUNG:',
    meta?.description ?? topic.intro,
    '',
    'HASHTAGS:',
    meta?.hashtags ?? '#MercedesBenz #SchrauberTurke #DSTPerformance #KFZTechnik',
    '',
    '------------------------------------------------------------',
    '1. SPRECHTEXT SLIDE FÜR SLIDE (exakt passend zu den PNGs):',
    '------------------------------------------------------------',
    '',
    buildSyncedScriptText(topic, 'slides'),
    '',
    '------------------------------------------------------------',
    '2. FLIESSENDER SPRECHTEXT (ohne Bildnamen, zum Einsprechen):',
    '------------------------------------------------------------',
    '',
    buildSyncedScriptText(topic, 'clean'),
    '',
    '------------------------------------------------------------',
    'SO GEHST DU VOR:',
    '1. Alle 6 PNGs in Final Cut Pro, CapCut, YouTube Shorts oder TikTok laden.',
    '2. Jedes Bild exakt für die oben angegebene Dauer einblenden.',
    '3. Den passenden Absatz pro Bild einsprechen (100 % deckungsgleich).',
    '4. Titel, Beschreibung & Hashtags kopieren — fertig.',
    '',
    'HINWEIS:',
    topic.disclaimer,
    'Schematische Darstellung · Copyright by Schrauber-Türke (schrauber-turke.de)',
  ];

  return headerLines.join('\n');
}
