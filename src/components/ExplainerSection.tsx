import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  LayoutGrid,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  EXPLAINER_CATEGORIES,
  EXPLAINER_TOPICS,
  type ExplainerCategory,
  type FlowStep,
} from '../data/explainers';

function OilFlowDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 230"
        className="w-full h-auto"
        role="img"
        aria-label="Ablaufdiagramm: Reihenfolge der Ölverlust-Prüfung am OM642 von der Stirnseite bis zum V-Raum"
      >
        <defs>
          <marker
            id="arrow-steel"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569" />
          </marker>
          <marker
            id="arrow-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Einfach &amp; günstig vorne
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Aufwendig tief im V-Raum
        </text>
        <line
          x1="20"
          y1="40"
          x2="860"
          y2="40"
          stroke="#232B38"
          strokeWidth="1"
        />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 66;
          const isActive = activeIndex === idx;
          const isLast = idx === steps.length - 1;
          const strokeColor = isActive
            ? '#DC2626'
            : step.accent
              ? '#7F1D1D'
              : '#232B38';
          const fillColor = isActive ? '#171E28' : '#12171F';

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="122"
                rx="10"
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={isActive ? 2 : 1.25}
              />
              <text
                x={x + 18}
                y={y + 32}
                fill={isActive || step.accent ? '#F87171' : '#7A889E'}
                fontSize="13"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              <text
                x={x + 18}
                y={y + 56}
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {idx === 0 && (
                  <>
                    <tspan x={x + 18} dy="0">Vordere</tspan>
                    <tspan x={x + 18} dy="18">Unterdruckpumpe</tspan>
                  </>
                )}
                {idx === 1 && (
                  <>
                    <tspan x={x + 18} dy="0">Ölfiltergehäuse-</tspan>
                    <tspan x={x + 18} dy="18">Dichtungen</tspan>
                  </>
                )}
                {idx === 2 && (
                  <>
                    <tspan x={x + 18} dy="0">Entlüftung &amp;</tspan>
                    <tspan x={x + 18} dy="18">rote Turbodichtung</tspan>
                  </>
                )}
                {idx === 3 && (
                  <>
                    <tspan x={x + 18} dy="0">Erst zuletzt:</tspan>
                    <tspan x={x + 18} dy="18">Ölkühler V-Raum</tspan>
                  </>
                )}
              </text>
              <text
                x={x + 18}
                y={y + 94}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={y + 111}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Details klicken'}
              </text>

              {!isLast && (
                <line
                  x1={x + 194}
                  y1={y + 61}
                  x2={x + 214}
                  y2={y + 61}
                  stroke={idx === 2 ? '#DC2626' : '#475569'}
                  strokeWidth="2"
                  markerEnd={
                    idx === 2 ? 'url(#arrow-red)' : 'url(#arrow-steel)'
                  }
                />
              )}
            </g>
          );
        })}

        <text
          x="440"
          y="214"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Nur wenn ein Schritt trocken bleibt, weiter zum nächsten Punkt gehen.
        </text>
      </svg>
    </div>
  );
}

function DpfCycleDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 260"
        className="w-full h-auto"
        role="img"
        aria-label="Funktionsdiagramm: DPF-Regeneration und Auswirkung von Kurzstreckenfahrten"
      >
        <defs>
          <marker
            id="dpf-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748B" />
          </marker>
          <marker
            id="dpf-arrow-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        <path
          d="M 40 198 C 160 185, 290 155, 420 140 C 500 130, 520 68, 595 68 C 660 68, 695 190, 840 190"
          fill="none"
          stroke="#232B38"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <text
          x="595"
          y="46"
          textAnchor="middle"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          ca. 600 °C Freibrenntemperatur
        </text>
        <line
          x1="40"
          y1="215"
          x2="840"
          y2="215"
          stroke="#232B38"
          strokeWidth="1"
        />
        <text
          x="40"
          y="238"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Fahrtbeginn &amp; Rußsammlung
        </text>
        <text
          x="840"
          y="238"
          textAnchor="end"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Zyklus abgeschlossen / oder abgebrochen
        </text>

        {steps.map((step, idx) => {
          const cx = 120 + idx * 213;
          const cy = idx === 2 ? 112 : 142;
          const isActive = activeIndex === idx;
          const isWarn = idx === 3;
          const circleFill = isActive
            ? '#DC2626'
            : step.accent
              ? '#2B1114'
              : '#12171F';
          const circleStroke = isActive
            ? '#F87171'
            : isWarn
              ? '#7F1D1D'
              : '#3A465B';

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              {idx < steps.length - 1 && (
                <line
                  x1={cx + 38}
                  y1={cy}
                  x2={cx + 172}
                  y2={idx + 1 === 2 ? 112 : 142}
                  stroke={idx === 2 ? '#DC2626' : '#475569'}
                  strokeWidth="2"
                  markerEnd={
                    idx === 2 ? 'url(#dpf-arrow-red)' : 'url(#dpf-arrow)'
                  }
                />
              )}

              <circle
                cx={cx}
                cy={cy}
                r="34"
                fill={circleFill}
                stroke={circleStroke}
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>

              <text
                x={cx}
                y={cy + 56}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#CBD5E1'}
                fontSize="13"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CruiseControlDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 265"
        className="w-full h-auto"
        role="img"
        aria-label="Regelkreis-Diagramm: Wie der Tempomat die Geschwindigkeit konstant hält und bei Bremspedal sofort abbricht"
      >
        <defs>
          <marker
            id="cc-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748B" />
          </marker>
          <marker
            id="cc-arrow-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Regelkreis im Hintergrund
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Vorrang immer beim Fahrer
        </text>
        <line
          x1="20"
          y1="40"
          x2="860"
          y2="40"
          stroke="#232B38"
          strokeWidth="1"
        />

        {/* Feedback loop line */}
        <path
          d="M 548 168 L 548 214 L 332 214 L 332 172"
          fill="none"
          stroke="#334155"
          strokeWidth="2"
          strokeDasharray="6 6"
          markerEnd="url(#cc-arrow)"
        />
        <text
          x="440"
          y="236"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="11.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          Dauerhafter Ist-/Soll-Vergleich während der Fahrt
        </text>

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 66;
          const isActive = activeIndex === idx;
          const labels = [
            ['Wunschtempo', 'speichern'],
            ['Raddrehzahl', 'vergleichen'],
            ['Sanft Gas /', 'Bremse regeln'],
            ['Pedaltritt =', 'Sofort-Abbruch'],
          ];

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="104"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={
                  isActive ? '#DC2626' : idx === 3 ? '#7F1D1D' : '#232B38'
                }
                strokeWidth={isActive ? 2 : 1.25}
              />
              <text
                x={x + 18}
                y={y + 28}
                fill={isActive || idx === 2 ? '#F87171' : '#7A889E'}
                fontSize="12"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              <text
                x={x + 18}
                y={y + 54}
                fill="#FFFFFF"
                fontSize="14.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                <tspan x={x + 18} dy="0">
                  {labels[idx][0]}
                </tspan>
                <tspan x={x + 18} dy="19">
                  {labels[idx][1]}
                </tspan>
              </text>

              {idx < 3 && (
                <line
                  x1={x + 194}
                  y1={y + 52}
                  x2={x + 214}
                  y2={y + 52}
                  stroke={idx === 2 ? '#DC2626' : '#475569'}
                  strokeWidth="2"
                  markerEnd={
                    idx === 2 ? 'url(#cc-arrow-red)' : 'url(#cc-arrow)'
                  }
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function RideHeightDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 265"
        className="w-full h-auto"
        role="img"
        aria-label="Schematische Seitenansicht: Warum ein Auto nur eine bestimmte Tiefe fahren darf"
      >
        {/* Road surface */}
        <line
          x1="30"
          y1="212"
          x2="850"
          y2="212"
          stroke="#475569"
          strokeWidth="2"
        />
        <text
          x="36"
          y="236"
          fill="#7A889E"
          fontSize="11.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          Fahrbahnoberfläche · Bodenwellen / Einfahrten
        </text>

        {/* Minimalist car side silhouette */}
        <path
          d="M 150 156 L 192 146 L 265 112 Q 360 94 490 96 L 605 114 L 690 132 L 718 156 L 714 172 L 154 172 Z"
          fill="#12171F"
          stroke="#3A465B"
          strokeWidth="2"
        />
        {/* Window line */}
        <path
          d="M 285 118 Q 370 104 480 105 L 555 120 L 285 120 Z"
          fill="#0B0E12"
          stroke="#232B38"
          strokeWidth="1.5"
        />
        {/* Headlight glow dot */}
        <rect x="698" y="138" width="16" height="8" rx="3" fill="#F87171" />

        {/* Wheels */}
        <g>
          <circle
            cx="255"
            cy="176"
            r="35"
            fill="#0B0E12"
            stroke="#64748B"
            strokeWidth="3"
          />
          <circle cx="255" cy="176" r="18" fill="#171E28" stroke="#475569" />
          <circle
            cx="605"
            cy="176"
            r="35"
            fill="#0B0E12"
            stroke="#64748B"
            strokeWidth="3"
          />
          <circle cx="605" cy="176" r="18" fill="#171E28" stroke="#475569" />
        </g>

        {/* Ground clearance indicator line */}
        <line
          x1="430"
          y1="173"
          x2="430"
          y2="210"
          stroke="#DC2626"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <line x1="422" y1="173" x2="438" y2="173" stroke="#DC2626" strokeWidth="2" />
        <line x1="422" y1="210" x2="438" y2="210" stroke="#DC2626" strokeWidth="2" />

        {/* Headlight height dashed line */}
        <line
          x1="736"
          y1="142"
          x2="736"
          y2="210"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* 4 Interactive pins on car */}
        {[
          { cx: 430, cy: 191, label: 'Bodenfreiheit' },
          { cx: 255, cy: 132, label: 'Restfederweg' },
          { cx: 605, cy: 176, label: 'Achswinkel' },
          { cx: 736, cy: 142, label: 'Lichthöhe' },
        ].map((pin, idx) => {
          const isActive = activeIndex === idx;
          return (
            <g
              key={pin.label}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <circle
                cx={pin.cx}
                cy={pin.cy}
                r={isActive ? 17 : 14}
                fill={isActive ? '#DC2626' : '#0B0E12'}
                stroke="#FFFFFF"
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <text
                x={pin.cx}
                y={pin.cy + 5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {idx + 1}
              </text>
              <text
                x={pin.cx}
                y={idx === 0 ? 156 : idx === 1 ? 82 : idx === 2 ? 78 : 118}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#94A3B8'}
                fontSize="12"
                fontWeight={isActive ? '600' : '400'}
                fontFamily="DM Sans, sans-serif"
              >
                {pin.label}
              </text>
            </g>
          );
        })}

        <text
          x="844"
          y="236"
          textAnchor="end"
          fill="#F87171"
          fontSize="11.5"
          fontFamily="IBM Plex Mono, monospace"
        >
          Tippe 1–4 für die Grenzen
        </text>
        {steps.length === 0 && null}
      </svg>
    </div>
  );
}

function TuevTuningDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 230"
        className="w-full h-auto"
        role="img"
        aria-label="Übersicht: TÜV und Eintragung bei Tuning-Änderungen (ABE, Teilegutachten, Einzelabnahme, Versicherung)"
      >
        <text x="20" y="28" fill="#7A889E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          Einfacher Einbau (Papiere prüfen)
        </text>
        <text x="860" y="28" textAnchor="end" fill="#F87171" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          Strenge Prüfung &amp; Meldepflicht
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 64;
          const isActive = activeIndex === idx;
          const labels = [
            ['ABE / ECE', 'Eintragungsfrei*'],
            ['Teilegutachten', 'Abnahme §19 (3)'],
            ['Einzelabnahme', '§21 StVZO'],
            ['Versicherung', 'BE absichern'],
          ];

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="122"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : step.accent ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2 : 1.25}
              />
              <text
                x={x + 18}
                y={y + 30}
                fill={isActive || step.accent ? '#F87171' : '#7A889E'}
                fontSize="12.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              <text
                x={x + 18}
                y={y + 58}
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {labels[idx][0]}
              </text>
              <text
                x={x + 18}
                y={y + 82}
                fill="#A3B1C6"
                fontSize="12.5"
                fontFamily="DM Sans, sans-serif"
              >
                {labels[idx][1]}
              </text>
              <text
                x={x + 18}
                y={y + 106}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Details klicken'}
              </text>
            </g>
          );
        })}

        <text
          x="440"
          y="214"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          * Bei Kombination mehrerer Änderungen greift häufig trotzdem eine Abnahmepflicht.
        </text>
      </svg>
    </div>
  );
}

function TireBrakingDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 245"
        className="w-full h-auto"
        role="img"
        aria-label="Schematischer Vergleich: Profiltiefe, Unterdruck, Überdruck und Reifenalter"
      >
        <text x="20" y="28" fill="#7A889E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          Vier Faktoren auf handflächengroßer Aufstandsfläche
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const isActive = activeIndex === idx;
          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={60}
                width="192"
                height="156"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : step.accent ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2 : 1.25}
              />

              {/* Mini visual contact patch schematic per box */}
              {idx === 0 && (
                <g>
                  <rect x={x + 42} y={84} width="108" height="32" rx="4" fill="#0B0E12" stroke="#475569" />
                  <rect x={x + 54} y={102} width="14" height="14" fill="#DC2626" />
                  <rect x={x + 89} y={96} width="14" height="20" fill="#64748B" />
                  <rect x={x + 124} y={92} width="14" height="24" fill="#94A3B8" />
                </g>
              )}
              {idx === 1 && (
                <g>
                  <path
                    d={`M ${x + 44} 114 Q ${x + 96} 102 ${x + 148} 114`}
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="5"
                  />
                  <line x1={x + 36} y1={116} x2={x + 156} y2={116} stroke="#475569" strokeWidth="2" />
                </g>
              )}
              {idx === 2 && (
                <g>
                  <path
                    d={`M ${x + 44} 104 Q ${x + 96} 122 ${x + 148} 104`}
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="5"
                  />
                  <line x1={x + 36} y1={116} x2={x + 156} y2={116} stroke="#475569" strokeWidth="2" />
                </g>
              )}
              {idx === 3 && (
                <g>
                  <rect x={x + 42} y={88} width="108" height="28" rx="6" fill="#0B0E12" stroke="#64748B" />
                  <text
                    x={x + 96}
                    y={107}
                    textAnchor="middle"
                    fill="#F87171"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    DOT WWJJ
                  </text>
                </g>
              )}

              <text
                x={x + 18}
                y={148}
                fill={isActive || step.accent ? '#F87171' : '#7A889E'}
                fontSize="12"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              <text
                x={x + 18}
                y={173}
                fill="#FFFFFF"
                fontSize="14.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={196}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Details klicken'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function DriveModesDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 235"
        className="w-full h-auto"
        role="img"
        aria-label="Schematische Wahlschalter-Übersicht der Mercedes-Fahrmodi: C Comfort, S Sport, M Manuell und A/I Zusatzprogramme"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Dynamic Select / Getriebe-Wahlschalter
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Schaltpunkte · Gas · Lenkung · ADS
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const isActive = activeIndex === idx;
          const modeSub = [
            'Sparsam & weich',
            'Direkt & straff',
            'Schaltwippen',
            'Modellabhängig',
          ];

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={60}
                width="192"
                height="146"
                rx="12"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : step.accent ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.5 : 1.25}
              />

              {/* Circular mode dial button graphic */}
              <circle
                cx={x + 96}
                cy={106}
                r="26"
                fill={isActive ? '#DC2626' : step.accent ? '#2B1114' : '#0B0E12'}
                stroke={isActive ? '#FFFFFF' : step.accent ? '#F87171' : '#475569'}
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <text
                x={x + 96}
                y={113}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={step.code.length > 2 ? '13' : '18'}
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>

              <text
                x={x + 96}
                y={158}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {idx === 0
                  ? 'Comfort'
                  : idx === 1
                    ? 'Sport'
                    : idx === 2
                      ? 'Manuell'
                      : 'Agility / Offroad'}
              </text>
              <text
                x={x + 96}
                y={180}
                textAnchor="middle"
                fill={isActive ? '#F87171' : '#94A3B8'}
                fontSize="11.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {modeSub[idx]}
              </text>
            </g>
          );
        })}

        <text
          x="440"
          y="224"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Die Motorleistung bleibt unverändert — geregelt werden Ansprechverhalten, Schaltlogik &amp; Fahrwerk.
        </text>
      </svg>
    </div>
  );
}

function TrailerRulesDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 250"
        className="w-full h-auto"
        role="img"
        aria-label="Schematischer Gewichtsvergleich der Anhänger-Führerscheinklassen B, B96, BE und Tempo-100-Regel"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Zulässige Gesamtmasse (zG) laut Fahrzeugpapieren
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Anhängelast &amp; Stützlast immer extra prüfen
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const isActive = activeIndex === idx;
          const barWidth = idx === 0 ? 78 : idx === 1 ? 104 : idx === 2 ? 156 : 124;
          const barLabel =
            idx === 0
              ? 'max. 3.500 kg zG'
              : idx === 1
                ? 'max. 4.250 kg zG'
                : idx === 2
                  ? 'max. 7.000 kg zG'
                  : 'Reifen ≤ 6 Jahre';
          const shortTitle =
            idx === 0
              ? 'Klasse B'
              : idx === 1
                ? 'Klasse B96'
                : idx === 2
                  ? 'Klasse BE'
                  : '100 km/h & Stützlast';

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={60}
                width="192"
                height="156"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : step.accent ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2 : 1.25}
              />

              {/* Weight scale bar */}
              <rect
                x={x + 18}
                y={90}
                width="156"
                height="16"
                rx="4"
                fill="#0B0E12"
                stroke="#2D3748"
              />
              <rect
                x={x + 18}
                y={90}
                width={barWidth}
                height="16"
                rx="4"
                fill={isActive || step.accent ? '#DC2626' : '#475569'}
              />
              <text
                x={x + 18}
                y={128}
                fill={isActive || step.accent ? '#F87171' : '#94A3B8'}
                fontSize="12"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {barLabel}
              </text>

              <text
                x={x + 18}
                y={160}
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {shortTitle}
              </text>
              <text
                x={x + 18}
                y={184}
                fill="#A3B1C6"
                fontSize="12"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={202}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Details klicken'}
              </text>
            </g>
          );
        })}

        <text
          x="440"
          y="238"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Unverbindliche Kurzübersicht (DE) — maßgeblich sind immer Fahrzeugpapiere &amp; StVZO/FeV.
        </text>
      </svg>
    </div>
  );
}

function ResetSequenceDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 230"
        className="w-full h-auto"
        role="img"
        aria-label="Schritt-für-Schritt-Diagramm für Reset und Anlernen ohne OBD-Diagnosegerät"
      >
        <defs>
          <marker
            id="rst-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569" />
          </marker>
          <marker
            id="rst-arrow-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Ablauf exakt der Reihe nach durchführen
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Komplett ohne OBD &amp; Werkzeug
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 64;
          const isActive = activeIndex === idx;
          const isLast = idx === steps.length - 1;

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="124"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : step.accent ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2 : 1.25}
              />

              <circle
                cx={x + 30}
                cy={y + 30}
                r="14"
                fill={isActive || step.accent ? '#DC2626' : '#0B0E12'}
                stroke={isActive ? '#FFFFFF' : '#475569'}
                strokeWidth="1.5"
              />
              <text
                x={x + 30}
                y={y + 34}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>

              <text
                x={x + 18}
                y={y + 70}
                fill="#FFFFFF"
                fontSize="13.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={y + 92}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 26 ? `${step.title.slice(0, 24)}…` : step.title}
              </text>
              <text
                x={x + 18}
                y={y + 111}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Schritt öffnen'}
              </text>

              {!isLast && (
                <line
                  x1={x + 194}
                  y1={y + 62}
                  x2={x + 214}
                  y2={y + 62}
                  stroke={step.accent ? '#DC2626' : '#475569'}
                  strokeWidth="2"
                  markerEnd={step.accent ? 'url(#rst-arrow-red)' : 'url(#rst-arrow)'}
                />
              )}
            </g>
          );
        })}

        <text
          x="440"
          y="214"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Wichtig: Echte technische Defekte verschwinden nicht durch Resets — bei Dauerfehler bitte auslesen.
        </text>
      </svg>
    </div>
  );
}

function QuickTipsDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 225"
        className="w-full h-auto"
        role="img"
        aria-label="Übersicht: Vier praktische Auto-Tipps ohne Werkzeug und ohne OBD"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Alltags-Tricks &amp; Schnell-Checks
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          0 € · Ohne OBD &amp; Werkzeug
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 62;
          const isActive = activeIndex === idx;

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="136"
                rx="12"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : step.accent ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2 : 1.25}
              />
              <rect
                x={x + 18}
                y={y + 18}
                width="36"
                height="6"
                rx="3"
                fill={isActive || step.accent ? '#DC2626' : '#475569'}
              />
              <text
                x={x + 18}
                y={y + 48}
                fill={isActive || step.accent ? '#F87171' : '#7A889E'}
                fontSize="12"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                Tipp {step.code}
              </text>
              <text
                x={x + 18}
                y={y + 76}
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={y + 98}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 26 ? `${step.title.slice(0, 24)}…` : step.title}
              </text>
              <text
                x={x + 18}
                y={y + 120}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Details klicken'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ChainReactionDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const stageLabels = ['Ursache', 'Falscher Wert', 'Symptom', 'Folgefehler'];

  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 238"
        className="w-full h-auto"
        role="img"
        aria-label="Ursache-Wirkungs-Diagramm: Wie ein kleiner Fehler eine Kettenreaktion mit teuren Folgefehlern auslöst"
      >
        <defs>
          <marker
            id="cr-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748B" />
          </marker>
          <marker
            id="cr-arrow-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#DC2626" />
          </marker>
        </defs>

        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Kleine Ursache vorne
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Teure Kettenreaktion hinten
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 62;
          const isActive = activeIndex === idx;
          const isLast = idx === steps.length - 1;
          const isDanger = Boolean(step.accent) || idx === 3;

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="136"
                rx="10"
                fill={isActive ? '#1B1113' : isDanger ? '#140F12' : '#12171F'}
                stroke={isActive ? '#DC2626' : isDanger ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />

              <text
                x={x + 18}
                y={y + 28}
                fill={isActive || isDanger ? '#F87171' : '#7A889E'}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code} · {stageLabels[idx] ?? 'Stufe'}
              </text>

              <text
                x={x + 18}
                y={y + 60}
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={y + 84}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 26 ? `${step.title.slice(0, 24)}…` : step.title}
              </text>

              <line
                x1={x + 18}
                y1={y + 100}
                x2={x + 174}
                y2={y + 100}
                stroke={isActive || isDanger ? '#7F1D1D' : '#232B38'}
                strokeWidth="1"
              />
              <text
                x={x + 18}
                y={y + 120}
                fill={isActive ? '#F87171' : '#64748B'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {isActive ? 'Ausgewählt' : 'Details klicken'}
              </text>

              {!isLast && (
                <line
                  x1={x + 194}
                  y1={y + 68}
                  x2={x + 214}
                  y2={y + 68}
                  stroke={idx >= 1 ? '#DC2626' : '#64748B'}
                  strokeWidth="2"
                  markerEnd={idx >= 1 ? 'url(#cr-arrow-red)' : 'url(#cr-arrow)'}
                />
              )}
            </g>
          );
        })}

        <text
          x="440"
          y="222"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Nicht blind das teuerste Bauteil tauschen — erst die Ursache am Anfang der Kette prüfen.
        </text>
      </svg>
    </div>
  );
}

function SensorCompareDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 242"
        className="w-full h-auto"
        role="img"
        aria-label="Schematischer Live-Daten-Abgleich: Typische Sensor-Richtwerte und erlaubte Differenzen"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Live-Daten-Richtwerte &amp; erlaubte Differenz
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Modellabhängig · immer Sollwert prüfen
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 62;
          const isActive = activeIndex === idx;
          const isHighlight = Boolean(step.accent);

          return (
            <g
              key={step.code + idx}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="144"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : isHighlight ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />

              {/* Prominent numeric tolerance readout */}
              <rect
                x={x + 16}
                y={y + 16}
                width="160"
                height="44"
                rx="7"
                fill="#0B0E12"
                stroke={isActive || isHighlight ? '#DC2626' : '#2D3748'}
                strokeWidth="1"
              />
              <text
                x={x + 96}
                y={y + 46}
                textAnchor="middle"
                fill={isActive || isHighlight ? '#F87171' : '#FFFFFF'}
                fontSize={step.code.length > 5 ? '17' : '22'}
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>

              <text
                x={x + 18}
                y={y + 84}
                fill="#FFFFFF"
                fontSize="13.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
              <text
                x={x + 18}
                y={y + 105}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 26 ? `${step.title.slice(0, 24)}…` : step.title}
              </text>

              {/* Subtle tolerance bar */}
              <rect
                x={x + 18}
                y={y + 120}
                width="156"
                height="6"
                rx="3"
                fill="#232B38"
              />
              <rect
                x={x + (isHighlight ? 116 : 56)}
                y={y + 120}
                width={isHighlight ? 58 : 80}
                height="6"
                rx="3"
                fill={isHighlight ? '#DC2626' : '#64748B'}
              />
            </g>
          );
        })}

        <text
          x="440"
          y="228"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Profi-Regel: Erst Plausibilität prüfen (Soll vs. Ist), dann gezielt messen — niemals blind tauschen.
        </text>
      </svg>
    </div>
  );
}

function SearchRoutineDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 246"
        className="w-full h-auto"
        role="img"
        aria-label="Schematische Suchroutine in vier aufeinanderfolgenden Prüfschritten"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Suchroutine · Schritt-für-Schritt-Ausschluss
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Erst prüfen · dann reparieren
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 218;
          const y = 62;
          const cardW = 186;
          const isActive = activeIndex === idx;
          const isHighlight = Boolean(step.accent);
          const progressFillW = Math.round(((idx + 1) / Math.max(steps.length, 1)) * 150);

          return (
            <g
              key={step.code + idx}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width={cardW}
                height="146"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : isHighlight ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />

              {/* Step badge */}
              <rect
                x={x + 16}
                y={y + 16}
                width="82"
                height="24"
                rx="5"
                fill="#0B0E12"
                stroke={isActive || isHighlight ? '#DC2626' : '#2D3748'}
                strokeWidth="1"
              />
              <text
                x={x + 57}
                y={y + 32}
                textAnchor="middle"
                fill={isActive || isHighlight ? '#F87171' : '#A3B1C6'}
                fontSize="11"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {`CHECK 0${idx + 1}`}
              </text>

              <text
                x={x + cardW - 16}
                y={y + 32}
                textAnchor="end"
                fill="#64748B"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code.length > 8 ? `${step.code.slice(0, 7)}…` : step.code}
              </text>

              <text
                x={x + 16}
                y={y + 68}
                fill="#FFFFFF"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 22 ? `${step.title.slice(0, 20)}…` : step.title}
              </text>

              <text
                x={x + 16}
                y={y + 92}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote.length > 25 ? `${step.shortNote.slice(0, 23)}…` : step.shortNote}
              </text>

              {/* Progress indicator */}
              <text
                x={x + 16}
                y={y + 114}
                fill={isActive || isHighlight ? '#F87171' : '#7A889E'}
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {idx === steps.length - 1 ? 'ERGEBNIS / AKTION' : `WEITER ZU 0${idx + 2}`}
              </text>
              <rect
                x={x + 16}
                y={y + 123}
                width="150"
                height="5"
                rx="2.5"
                fill="#232B38"
              />
              <rect
                x={x + 16}
                y={y + 123}
                width={progressFillW}
                height="5"
                rx="2.5"
                fill={isActive || isHighlight ? '#DC2626' : '#475569'}
              />

              {/* Connector arrow to next check */}
              {idx < steps.length - 1 && (
                <g>
                  <line
                    x1={x + cardW + 4}
                    y1={y + 73}
                    x2={x + cardW + 24}
                    y2={y + 73}
                    stroke={activeIndex >= idx ? '#DC2626' : '#475569'}
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${x + cardW + 28},${y + 73} ${x + cardW + 21},${y + 68} ${x + cardW + 21},${y + 78}`}
                    fill={activeIndex >= idx ? '#DC2626' : '#475569'}
                  />
                </g>
              )}
            </g>
          );
        })}

        <text
          x="440"
          y="232"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Systematisch prüfen statt blind tauschen — jeder Check schließt gezielt eine Fehlerquelle aus.
        </text>
      </svg>
    </div>
  );
}

function EngineGuideDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 246"
        className="w-full h-auto"
        role="img"
        aria-label="Schematischer Technik-Überblick der wichtigsten Motor-Schwachstellen"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Technik-Überblick · Aufbau &amp; Schwachstellen
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Praxiswissen für Kauf &amp; Pflege
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 62;
          const isActive = activeIndex === idx;
          const isHighlight = Boolean(step.accent);

          return (
            <g
              key={step.code + idx}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="192"
                height="144"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : isHighlight ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />
              <rect
                x={x + 16}
                y={y + 16}
                width="52"
                height="26"
                rx="5"
                fill="#0B0E12"
                stroke={isActive || isHighlight ? '#DC2626' : '#2D3748'}
                strokeWidth="1"
              />
              <text
                x={x + 42}
                y={y + 34}
                textAnchor="middle"
                fill={isActive || isHighlight ? '#F87171' : '#FFFFFF'}
                fontSize="12"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              {isHighlight && (
                <text
                  x={x + 174}
                  y={y + 34}
                  textAnchor="end"
                  fill="#F87171"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  WICHTIG
                </text>
              )}
              <text
                x={x + 16}
                y={y + 72}
                fill="#FFFFFF"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 22 ? `${step.title.slice(0, 20)}…` : step.title}
              </text>
              <text
                x={x + 16}
                y={y + 98}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote.length > 25 ? `${step.shortNote.slice(0, 23)}…` : step.shortNote}
              </text>
              <line
                x1={x + 16}
                y1={y + 118}
                x2={x + 176}
                y2={y + 118}
                stroke={isActive || isHighlight ? '#DC2626' : '#2D3748'}
                strokeWidth="2.5"
              />
            </g>
          );
        })}

        <text
          x="440"
          y="230"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Regelmäßige Pflege &amp; frühzeitige Kontrolle ersparen fast alle teuren Überraschungen.
        </text>
      </svg>
    </div>
  );
}

function TimingChainDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 264"
        className="w-full h-auto"
        role="img"
        aria-label="Schematische Darstellung eines Steuerkettentriebs mit Nockenwellenrädern, Spanner, Gleitschienen und Kurbelwelle"
      >
        <text
          x="20"
          y="28"
          fill="#7A889E"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Steuerkette · Aufbau, Öldruck &amp; Schutz
        </text>
        <text
          x="860"
          y="28"
          textAnchor="end"
          fill="#F87171"
          fontSize="12"
          fontFamily="IBM Plex Mono, monospace"
        >
          Lebt &amp; stirbt mit gutem Motoröl
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {/* Left schematic chain loop */}
        <g transform="translate(36, 58)">
          <rect x="0" y="0" width="210" height="174" rx="10" fill="#12171F" stroke="#232B38" strokeWidth="1.25" />
          {/* Chain path */}
          <path
            d="M 62 46 L 148 46 Q 168 46 160 66 L 122 140 Q 105 162 88 140 L 50 66 Q 42 46 62 46 Z"
            fill="none"
            stroke="#DC2626"
            strokeWidth="4.5"
            strokeDasharray="6 4"
          />
          {/* Cam sprockets */}
          <circle cx="62" cy="46" r="19" fill="#0B0E12" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="62" cy="46" r="5" fill="#94A3B8" />
          <circle cx="148" cy="46" r="19" fill="#0B0E12" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="148" cy="46" r="5" fill="#94A3B8" />
          {/* Crank sprocket */}
          <circle cx="105" cy="138" r="16" fill="#0B0E12" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="105" cy="138" r="4" fill="#CBD5E1" />
          {/* Hydraulic tensioner */}
          <rect x="148" y="88" width="38" height="18" rx="4" fill={activeIndex === 1 ? '#DC2626' : '#1E293B'} stroke="#DC2626" strokeWidth="1.5" />
          <line x1="138" y1="97" x2="148" y2="97" stroke="#F87171" strokeWidth="3" />
          <text x="105" y="168" textAnchor="middle" fill="#7A889E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            2:1 TAKT · ÖLBAD
          </text>
        </g>

        {/* Right 2x2 interactive cards */}
        {steps.map((step, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = 272 + col * 300;
          const y = 58 + row * 92;
          const isActive = activeIndex === idx;
          const isHighlight = Boolean(step.accent);

          return (
            <g
              key={step.code + idx}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              <rect
                x={x}
                y={y}
                width="284"
                height="80"
                rx="9"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : isHighlight ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />
              <text
                x={x + 16}
                y={y + 28}
                fill={isActive || isHighlight ? '#F87171' : '#94A3B8'}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              <text
                x={x + 44}
                y={y + 28}
                fill="#FFFFFF"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 26 ? `${step.title.slice(0, 24)}…` : step.title}
              </text>
              <text
                x={x + 16}
                y={y + 54}
                fill="#A3B1C6"
                fontSize="11.5"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote}
              </text>
            </g>
          );
        })}

        <text
          x="440"
          y="252"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="12"
          fontFamily="DM Sans, sans-serif"
        >
          Merksatz: Steuerketten brauchen kein blindes Vertrauen, sondern frisches Öl alle 10–15 tkm.
        </text>
      </svg>
    </div>
  );
}

function MirrorConesDiagram({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg
        viewBox="0 0 880 286"
        className="w-full h-auto"
        role="img"
        aria-label="Draufsicht eines Autos mit nach hinten gerichteten Sichtfeldern von Innenspiegel und Außenspiegeln sowie rot markiertem totem Winkel"
      >
        <text x="20" y="26" fill="#7A889E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          Draufsicht · Fahrtrichtung nach OBEN ↑
        </text>
        <text x="860" y="26" textAnchor="end" fill="#F87171" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          Spiegel ersetzen NIE den Schulterblick
        </text>
        <line x1="20" y1="38" x2="860" y2="38" stroke="#232B38" strokeWidth="1" />

        {/* Accurate top-down sedan + rear-facing mirror cones */}
        <g transform="translate(24, 52)">
          <rect x="0" y="0" width="290" height="202" rx="10" fill="#12171F" stroke="#232B38" strokeWidth="1.25" />

          {/* Road lane markings */}
          <line x1="68" y1="8" x2="68" y2="194" stroke="#232B38" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="222" y1="8" x2="222" y2="194" stroke="#232B38" strokeWidth="1.5" strokeDasharray="6 6" />

          {/* Interior rearview mirror cone (pointing STRAIGHT BACK / DOWN) */}
          <polygon
            points="145,84 96,196 194,196"
            fill={activeIndex === 0 ? 'rgba(148,163,184,0.34)' : 'rgba(148,163,184,0.18)'}
            stroke={activeIndex === 0 ? '#E2E8F0' : '#64748B'}
            strokeWidth={activeIndex === 0 ? 1.75 : 1}
          />

          {/* Left side mirror cone (pointing BACK & OUTWARD) */}
          <polygon
            points="116,74 18,196 90,196"
            fill={activeIndex === 1 || activeIndex === 2 ? 'rgba(203,213,225,0.28)' : 'rgba(148,163,184,0.14)'}
            stroke={activeIndex === 1 || activeIndex === 2 ? '#CBD5E1' : '#64748B'}
            strokeWidth={activeIndex === 1 || activeIndex === 2 ? 1.75 : 1}
          />

          {/* Right side mirror cone (pointing BACK & OUTWARD) */}
          <polygon
            points="174,74 200,196 272,196"
            fill={activeIndex === 1 || activeIndex === 2 ? 'rgba(203,213,225,0.28)' : 'rgba(148,163,184,0.14)'}
            stroke={activeIndex === 1 || activeIndex === 2 ? '#CBD5E1' : '#64748B'}
            strokeWidth={activeIndex === 1 || activeIndex === 2 ? 1.75 : 1}
          />

          {/* Left blind-spot wedge */}
          <polygon
            points="114,82 28,128 52,162 118,120"
            fill={activeIndex === 2 || activeIndex === 3 ? 'rgba(220,38,38,0.42)' : 'rgba(220,38,38,0.24)'}
            stroke="#DC2626"
            strokeWidth={activeIndex === 2 || activeIndex === 3 ? 1.75 : 1}
          />

          {/* Right blind-spot wedge */}
          <polygon
            points="176,82 262,128 238,162 172,120"
            fill={activeIndex === 2 || activeIndex === 3 ? 'rgba(220,38,38,0.42)' : 'rgba(220,38,38,0.24)'}
            stroke="#DC2626"
            strokeWidth={activeIndex === 2 || activeIndex === 3 ? 1.75 : 1}
          />

          {/* Sedan silhouette (front pointing UP) */}
          <rect x="122" y="34" width="46" height="96" rx="12" fill="#0B0E12" stroke="#CBD5E1" strokeWidth="2" />
          {/* Windshield (front) */}
          <rect x="127" y="54" width="36" height="16" rx="3" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
          {/* Rear window */}
          <rect x="129" y="102" width="32" height="14" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
          {/* Headlights at front (top) */}
          <rect x="126" y="36" width="10" height="4" rx="2" fill="#E2E8F0" />
          <rect x="154" y="36" width="10" height="4" rx="2" fill="#E2E8F0" />
          {/* Taillights at rear (bottom) */}
          <rect x="126" y="125" width="10" height="3" rx="1.5" fill="#DC2626" />
          <rect x="154" y="125" width="10" height="3" rx="1.5" fill="#DC2626" />
          {/* Side wing mirrors */}
          <rect x="114" y="69" width="8" height="6" rx="2" fill="#CBD5E1" />
          <rect x="168" y="69" width="8" height="6" rx="2" fill="#CBD5E1" />

          {/* Tiny crisp labels */}
          <text x="145" y="24" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            VORNE ↑
          </text>
          <text x="36" y="122" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            TOTER
          </text>
          <text x="36" y="133" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            WINKEL
          </text>
          <text x="254" y="122" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            TOTER
          </text>
          <text x="254" y="133" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            WINKEL
          </text>
          <text x="145" y="186" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            INNENSPIEGEL
          </text>
        </g>

        {/* Right 2x2 interactive cards */}
        {steps.map((step, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = 334 + col * 270;
          const y = 52 + row * 106;
          const isActive = activeIndex === idx;
          const isHighlight = Boolean(step.accent);

          return (
            <g key={step.code + idx} className="cursor-pointer" onClick={() => onSelect(idx)}>
              <rect
                x={x}
                y={y}
                width="256"
                height="94"
                rx="9"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : isHighlight ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />
              <text x={x + 16} y={y + 28} fill={isActive || isHighlight ? '#F87171' : '#94A3B8'} fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {step.code}
              </text>
              <text x={x + 42} y={y + 28} fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="DM Sans, sans-serif">
                {step.title.length > 23 ? `${step.title.slice(0, 21)}…` : step.title}
              </text>
              <text x={x + 16} y={y + 56} fill="#A3B1C6" fontSize="11.5" fontFamily="DM Sans, sans-serif">
                {step.shortNote}
              </text>
              <line x1={x + 16} y1={y + 74} x2={x + 240} y2={y + 74} stroke={isActive || isHighlight ? '#DC2626' : '#2D3748'} strokeWidth="2" />
            </g>
          );
        })}

        <text x="440" y="274" textAnchor="middle" fill="#7A889E" fontSize="12" fontFamily="DM Sans, sans-serif">
          Je weniger eigenes Auto im Außenspiegel, desto kleiner wird der rote tote Winkel seitlich neben dir.
        </text>
      </svg>
    </div>
  );
}

function QuadCardSchematicDiagram({
  steps,
  activeIndex,
  onSelect,
  ariaLabel,
  leftHeader,
  rightHeader,
  footerText,
}: {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel: string;
  leftHeader: string;
  rightHeader: string;
  footerText: string;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-5 sm:p-7">
      <svg viewBox="0 0 880 246" className="w-full h-auto" role="img" aria-label={ariaLabel}>
        <text x="20" y="28" fill="#7A889E" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          {leftHeader}
        </text>
        <text x="860" y="28" textAnchor="end" fill="#F87171" fontSize="12" fontFamily="IBM Plex Mono, monospace">
          {rightHeader}
        </text>
        <line x1="20" y1="40" x2="860" y2="40" stroke="#232B38" strokeWidth="1" />

        {steps.map((step, idx) => {
          const x = 20 + idx * 216;
          const y = 62;
          const isActive = activeIndex === idx;
          const isHighlight = Boolean(step.accent);

          return (
            <g key={step.code + idx} className="cursor-pointer" onClick={() => onSelect(idx)}>
              <rect
                x={x}
                y={y}
                width="192"
                height="144"
                rx="10"
                fill={isActive ? '#171E28' : '#12171F'}
                stroke={isActive ? '#DC2626' : isHighlight ? '#7F1D1D' : '#232B38'}
                strokeWidth={isActive ? 2.25 : 1.25}
              />
              <rect
                x={x + 16}
                y={y + 16}
                width="68"
                height="30"
                rx="6"
                fill="#0B0E12"
                stroke={isActive || isHighlight ? '#DC2626' : '#2D3748'}
                strokeWidth="1"
              />
              <text
                x={x + 50}
                y={y + 36}
                textAnchor="middle"
                fill={isActive || isHighlight ? '#F87171' : '#FFFFFF'}
                fontSize={step.code.length > 4 ? '11.5' : '13.5'}
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>
              <text x={x + 16} y={y + 76} fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
                {step.title.length > 22 ? `${step.title.slice(0, 20)}…` : step.title}
              </text>
              <text x={x + 16} y={y + 101} fill="#A3B1C6" fontSize="11.5" fontFamily="DM Sans, sans-serif">
                {step.shortNote.length > 25 ? `${step.shortNote.slice(0, 23)}…` : step.shortNote}
              </text>
              <rect x={x + 16} y={y + 120} width="160" height="4" rx="2" fill="#232B38" />
              <rect
                x={x + 16}
                y={y + 120}
                width={isActive ? 160 : isHighlight ? 120 : 64}
                height="4"
                rx="2"
                fill={isActive || isHighlight ? '#DC2626' : '#64748B'}
              />
            </g>
          );
        })}

        <text x="440" y="230" textAnchor="middle" fill="#7A889E" fontSize="12" fontFamily="DM Sans, sans-serif">
          {footerText}
        </text>
      </svg>
    </div>
  );
}

function MercedesSilhouetteGlyph({
  topicId,
  index,
  stroke,
  accent,
}: {
  topicId: string;
  index: number;
  stroke: string;
  accent: string;
}) {
  // Tailored iconic side-profile line art (minimalist technical geometry)
  if (topicId === 'mb-hist-07-g-class') {
    // Boxy G-Klasse W460 -> W463 -> W463A -> W465/G580 EQ (flat roof, vertical windshield, rear spare wheel)
    const wheelR = index >= 2 ? 9.5 : 8.5;
    const isModern = index >= 2;
    return (
      <g>
        <path
          d={
            isModern
              ? 'M 22 46 L 22 33 L 40 31 L 47 16 L 106 16 L 109 30 L 111 46'
              : 'M 24 46 L 24 34 L 42 32 L 47 17 L 105 17 L 107 46'
          }
          fill="none"
          stroke={stroke}
          strokeWidth={isModern ? '2' : '1.7'}
          strokeLinejoin="miter"
        />
        <line x1="22" y1="46" x2="112" y2="46" stroke={stroke} strokeWidth="1.2" opacity="0.5" />
        {/* Flat windows */}
        <path d="M 48 20 L 66 20 L 66 30 L 44 30 Z M 70 20 L 86 20 L 86 30 L 70 30 Z M 90 20 L 103 20 L 104 30 L 90 30 Z" fill="none" stroke={stroke} strokeWidth="1.1" opacity="0.7" />
        {/* Rear spare wheel mount */}
        <rect x="109" y="21" width="6.5" height="19" rx="1.5" fill="#0B0E12" stroke={accent} strokeWidth="1.5" />
        {/* Door hinges / LED detail */}
        {index === 3 && <line x1="23" y1="36" x2="31" y2="36" stroke={accent} strokeWidth="2.2" />}
        <circle cx="38" cy="46" r={wheelR} fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="38" cy="46" r="3.2" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx="94" cy="46" r={wheelR} fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="94" cy="46" r="3.2" fill="none" stroke={accent} strokeWidth="1.2" />
      </g>
    );
  }

  if (topicId === 'mb-hist-08-ml-gle') {
    // ML -> GLE with signature forward-slanted C-pillar
    const sleek = index >= 2;
    return (
      <g>
        <path
          d={
            sleek
              ? 'M 18 46 L 20 35 L 41 31 L 60 17 L 97 17 L 114 31 L 116 46'
              : 'M 20 46 L 21 35 L 41 32 L 56 17 L 96 17 L 109 32 L 112 46'
          }
          fill="none"
          stroke={stroke}
          strokeWidth={sleek ? '2' : '1.7'}
          strokeLinejoin="round"
        />
        {/* Signature slanted C-pillar band */}
        <path
          d={sleek ? 'M 86 17 L 98 31' : 'M 86 17 L 94 32'}
          fill="none"
          stroke={accent}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <line x1="48" y1="31" x2="108" y2="31" stroke={stroke} strokeWidth="1" opacity="0.5" />
        <line x1="18" y1="46" x2="116" y2="46" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
        <circle cx="38" cy="46" r={sleek ? 9.5 : 8.8} fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="38" cy="46" r="3.3" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx="96" cy="46" r={sleek ? 9.5 : 8.8} fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="96" cy="46" r="3.3" fill="none" stroke={accent} strokeWidth="1.2" />
      </g>
    );
  }

  if (topicId === 'mb-hist-09-gl-gls') {
    // Elongated 3-row GL -> GLS flagship SUV
    if (index === 3) {
      // Comparison icon: G / GLE / GLS
      return (
        <g>
          <rect x="20" y="34" width="22" height="14" fill="none" stroke={stroke} strokeWidth="1.5" />
          <rect x="49" y="27" width="32" height="21" rx="2" fill="none" stroke={stroke} strokeWidth="1.6" />
          <rect x="88" y="19" width="36" height="29" rx="2" fill="none" stroke={accent} strokeWidth="1.9" />
          <text x="31" y="44" textAnchor="middle" fill={stroke} fontSize="8" fontFamily="IBM Plex Mono, monospace">G</text>
          <text x="65" y="41" textAnchor="middle" fill={stroke} fontSize="8" fontFamily="IBM Plex Mono, monospace">GLE</text>
          <text x="106" y="37" textAnchor="middle" fill={accent} fontSize="8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">GLS</text>
        </g>
      );
    }
    const longX = index === 0 ? 116 : index === 1 ? 120 : 124;
    return (
      <g>
        <path
          d={`M 14 46 L 16 34 L 38 31 L 52 17 L ${longX - 10} 17 L ${longX} 30 L ${longX + 2} 46`}
          fill="none"
          stroke={stroke}
          strokeWidth={index === 2 ? '2' : '1.7'}
          strokeLinejoin="round"
        />
        {/* 3 side glass bays for 3-row length */}
        <path d={`M 50 20 L 68 20 L 68 30 L 42 30 Z M 72 20 L 90 20 L 90 30 L 72 30 Z M 94 20 L ${longX - 12} 20 L ${longX - 5} 30 L 94 30 Z`} fill="none" stroke={stroke} strokeWidth="1" opacity="0.65" />
        <line x1="14" y1="46" x2={longX + 3} y2="46" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
        <line x1="52" y1="14" x2={longX - 10} y2="14" stroke={accent} strokeWidth="1.4" strokeDasharray="3 3" opacity="0.85" />
        <circle cx="34" cy="46" r="9" fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="34" cy="46" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx={longX - 18} cy="46" r="9" fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx={longX - 18} cy="46" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
      </g>
    );
  }

  if (topicId === 'mb-hist-05-e-class' || topicId === 'mb-hist-06-c-class') {
    // Classic 3-box sedan evolving to crisp modern sedan
    const curves = [
      'M 18 46 L 18 36 L 42 34 L 54 20 L 90 20 L 100 33 L 116 35 L 116 46',
      'M 16 46 L 18 35 L 41 32 L 56 19 L 91 19 L 105 32 L 117 35 L 117 46',
      'M 16 46 L 18 36 L 42 32 L 58 20 L 92 20 L 105 32 L 118 35 L 117 46',
      'M 14 46 L 17 35 L 43 31 L 62 19 L 95 19 L 112 31 L 120 35 L 119 46',
    ];
    return (
      <g>
        <path d={curves[index] ?? curves[0]} fill="none" stroke={stroke} strokeWidth="1.9" strokeLinejoin="round" />
        <line x1="42" y1="33" x2="105" y2="33" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        <line x1="14" y1="46" x2="120" y2="46" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
        <circle cx="36" cy="46" r={index >= 2 ? 9 : 8} fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="36" cy="46" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx="96" cy="46" r={index >= 2 ? 9 : 8} fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="96" cy="46" r="3" fill="none" stroke={accent} strokeWidth="1.2" />
      </g>
    );
  }

  if (topicId === 'mb-hist-10-sl-cls') {
    // Low roadster / coupe silhouette evolving into 4-door CLS arc
    const isCls = index === 2;
    return (
      <g>
        <path
          d={
            isCls
              ? 'M 14 46 L 17 37 L 45 33 L 64 21 L 92 21 L 113 33 L 120 38 L 119 46'
              : 'M 15 46 L 17 37 L 54 33 L 66 22 L 88 22 L 101 33 L 118 36 L 117 46'
          }
          fill="none"
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {index === 0 && (
          <path d="M 65 22 L 77 11 L 91 22" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="3 2" />
        )}
        <line x1="14" y1="46" x2="120" y2="46" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
        <circle cx="36" cy="46" r="8.5" fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="97" cy="46" r="8.5" fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx="36" cy="46" r="2.8" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx="97" cy="46" r="2.8" fill="none" stroke={accent} strokeWidth="1.2" />
      </g>
    );
  }

  // Generic crisp heritage / milestone emblem for origins, inventions, codes, compact/V, AMG
  if (topicId === 'mb-hist-01-origins' || topicId === 'mb-hist-12-amg-story') {
    return (
      <g>
        <circle cx="67" cy="34" r="19" fill="none" stroke={stroke} strokeWidth="1.6" />
        <circle cx="67" cy="34" r="14" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="2 3" opacity="0.85" />
        <path d="M 67 19 L 67 34 L 54 41.5 M 67 34 L 80 41.5" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="67" cy="34" r="2.5" fill={accent} />
      </g>
    );
  }

  if (topicId === 'mb-hist-11-compact-v') {
    // Compact hatchback (0-1) vs van/Sprinter (2-3)
    const isVan = index >= 2;
    return (
      <g>
        <path
          d={
            isVan
              ? 'M 18 46 L 20 34 L 38 30 L 46 15 L 112 15 L 116 32 L 116 46'
              : 'M 28 46 L 29 35 L 47 32 L 58 19 L 94 19 L 103 33 L 104 46'
          }
          fill="none"
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <line x1={isVan ? 18 : 28} y1="46" x2={isVan ? 116 : 104} y2="46" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
        <circle cx={isVan ? 38 : 44} cy="46" r="8.2" fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx={isVan ? 97 : 89} cy="46" r="8.2" fill="#0B0E12" stroke={stroke} strokeWidth="1.8" />
        <circle cx={isVan ? 38 : 44} cy="46" r="2.8" fill="none" stroke={accent} strokeWidth="1.2" />
        <circle cx={isVan ? 97 : 89} cy="46" r="2.8" fill="none" stroke={accent} strokeWidth="1.2" />
      </g>
    );
  }

  // Default precision timeline node badge (inventions / codes)
  return (
    <g>
      <rect x="34" y="16" width="66" height="34" rx="6" fill="none" stroke={stroke} strokeWidth="1.6" />
      <line x1="46" y1="27" x2="88" y2="27" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="46" y1="36" x2="74" y2="36" stroke={stroke} strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
      <circle cx="84" cy="36" r="3" fill={accent} />
    </g>
  );
}

function MercedesTimelineDiagram({
  topicId,
  steps,
  activeIndex,
  onSelect,
}: {
  topicId: string;
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-4 sm:p-6">
      <svg
        viewBox="0 0 880 264"
        className="h-auto w-full"
        role="img"
        aria-label="Interaktiver Mercedes-Zeitstrahl mit Generationen und technischen Meilensteinen"
      >
        <text
          x="28"
          y="30"
          fill="#94A3B8"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="IBM Plex Mono, monospace"
        >
          MERCEDES-HISTORIE · EVOLUTION &amp; GENERATIONEN
        </text>
        <text
          x="852"
          y="30"
          textAnchor="end"
          fill="#7A889E"
          fontSize="11"
          fontFamily="IBM Plex Mono, monospace"
        >
          Ära anklicken für Details
        </text>

        {/* Horizontal connecting rail */}
        <line x1="122" y1="68" x2="758" y2="68" stroke="#232B38" strokeWidth="3" />
        <line
          x1="122"
          y1="68"
          x2={122 + activeIndex * 212}
          y2="68"
          stroke="#DC2626"
          strokeWidth="3"
        />

        {steps.map((step, idx) => {
          const x = 28 + idx * 212;
          const centerX = x + 94;
          const isActive = idx === activeIndex;
          const isHighlight = Boolean(step.accent);
          const stroke = isActive ? '#FFFFFF' : isHighlight ? '#FCA5A5' : '#A3B1C6';
          const accent = isActive || isHighlight ? '#DC2626' : '#64748B';

          return (
            <g
              key={step.code}
              className="cursor-pointer"
              onClick={() => onSelect(idx)}
            >
              {/* Rail node */}
              <circle
                cx={centerX}
                cy="68"
                r={isActive ? 9 : 6.5}
                fill={isActive ? '#DC2626' : '#0B0E12'}
                stroke={isActive ? '#FCA5A5' : isHighlight ? '#DC2626' : '#64748B'}
                strokeWidth="2.5"
              />
              <text
                x={centerX}
                y="51"
                textAnchor="middle"
                fill={isActive || isHighlight ? '#F87171' : '#A3B1C6'}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {step.code}
              </text>

              {/* Card */}
              <rect
                x={x}
                y="88"
                width="188"
                height="140"
                rx="10"
                fill={isActive ? '#12171F' : '#0E131A'}
                stroke={isActive ? '#DC2626' : '#232B38'}
                strokeWidth={isActive ? '1.8' : '1.2'}
              />

              {/* Geometric evolution silhouette / heritage glyph */}
              <g transform={`translate(${x + 27}, 102)`}>
                <MercedesSilhouetteGlyph
                  topicId={topicId}
                  index={idx}
                  stroke={stroke}
                  accent={accent}
                />
              </g>

              <text
                x={centerX}
                y="182"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="DM Sans, sans-serif"
              >
                {step.title.length > 22 ? `${step.title.slice(0, 20)}…` : step.title}
              </text>
              <text
                x={centerX}
                y="202"
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="11"
                fontFamily="DM Sans, sans-serif"
              >
                {step.shortNote.length > 25 ? `${step.shortNote.slice(0, 23)}…` : step.shortNote}
              </text>
              <rect x={x + 20} y="214" width="148" height="3.5" rx="2" fill="#232B38" />
              <rect
                x={x + 20}
                y="214"
                width={isActive ? 148 : isHighlight ? 108 : 54}
                height="3.5"
                rx="2"
                fill={isActive || isHighlight ? '#DC2626' : '#64748B'}
              />
            </g>
          );
        })}

        <text
          x="440"
          y="251"
          textAnchor="middle"
          fill="#7A889E"
          fontSize="11.5"
          fontFamily="DM Sans, sans-serif"
        >
          Schematischer Zeitstrahl · Verknüpfte Serie von 1886 bis heute — Generationen, Technik und Meilensteine im Überblick.
        </text>
      </svg>
    </div>
  );
}

export function ExplainerSection() {
  const [categoryFilter, setCategoryFilter] = useState<
    'Alle' | ExplainerCategory
  >('Alle');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [catalogOpen, setCatalogOpen] = useState<boolean>(false);
  const [topicId, setTopicId] = useState<string>(() => {
    try {
      const requested = new URLSearchParams(window.location.search).get('thema');
      if (requested && EXPLAINER_TOPICS.some((t) => t.id === requested)) {
        return requested;
      }
    } catch {
      // ignore invalid URL environments
    }
    return EXPLAINER_TOPICS[0].id;
  });
  const [activePin, setActivePin] = useState<number>(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const requested = new URLSearchParams(window.location.search).get('thema');
      if (requested && EXPLAINER_TOPICS.some((t) => t.id === requested)) {
        const el = document.getElementById('erklaerungen');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Alle: EXPLAINER_TOPICS.length };
    for (const entry of EXPLAINER_TOPICS) {
      counts[entry.group] = (counts[entry.group] ?? 0) + 1;
    }
    return counts;
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleTopics = useMemo(() => {
    const byCat =
      categoryFilter === 'Alle'
        ? EXPLAINER_TOPICS
        : EXPLAINER_TOPICS.filter((entry) => entry.group === categoryFilter);
    if (!normalizedQuery) return byCat;
    return byCat.filter((entry) => {
      const hay = `${entry.tabLabel} ${entry.title} ${entry.group} ${entry.category} ${entry.engine} ${entry.intro}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [categoryFilter, normalizedQuery]);

  const groupedVisibleTopics = useMemo(() => {
    const map = new Map<ExplainerCategory, typeof EXPLAINER_TOPICS>();
    for (const entry of visibleTopics) {
      const list = map.get(entry.group);
      if (list) list.push(entry);
      else map.set(entry.group, [entry]);
    }
    return Array.from(map.entries());
  }, [visibleTopics]);

  const topicIndex = Math.max(
    0,
    visibleTopics.findIndex((entry) => entry.id === topicId)
  );
  const topic =
    visibleTopics[topicIndex] ??
    visibleTopics[0] ??
    EXPLAINER_TOPICS[0];

  const handleSelectCategory = (nextCat: 'Alle' | ExplainerCategory) => {
    setCategoryFilter(nextCat);
    const matching =
      nextCat === 'Alle'
        ? EXPLAINER_TOPICS
        : EXPLAINER_TOPICS.filter((entry) => entry.group === nextCat);
    if (matching.length > 0 && !matching.some((entry) => entry.id === topicId)) {
      setTopicId(matching[0].id);
      setActivePin(0);
    }
  };

  const handleSelectTopic = (nextId: string) => {
    setTopicId(nextId);
    setActivePin(0);
    setCatalogOpen(false);
  };

  const handleStepTopic = (dir: -1 | 1) => {
    if (visibleTopics.length === 0) return;
    const nextIdx = (topicIndex + dir + visibleTopics.length) % visibleTopics.length;
    setTopicId(visibleTopics[nextIdx].id);
    setActivePin(0);
  };

  const showCompactSeriesTabs =
    (categoryFilter !== 'Alle' || Boolean(normalizedQuery)) &&
    visibleTopics.length > 0 &&
    visibleTopics.length <= 16;

  return (
    <section
      id="erklaerungen"
      className="border-b border-[#232B38] bg-[#12171F]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-24">
        {/* Clean full-width header — never squeezed by filter chips */}
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-medium text-[#A3B1C6]">
            {EXPLAINER_TOPICS.length} Themen · Schnittbilder &amp; Diagramme
          </p>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
            Technik einfach erklärt
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-[#A3B1C6]">
            Vom OM642 über Hochdruckpumpe und Injektor bis zu Bremsflüssigkeit,
            ABS/ESP, Hybrid, Gebrauchtwagen-Check und Mercedes-Historie —
            verständliche Schnittbilder und Diagramme für die Praxis.
          </p>
        </div>

        {/* Sleek single control bar */}
        <div className="mt-8 rounded-xl border border-[#232B38] bg-[#0B0E12] p-3 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActivePin(0);
                }}
                placeholder="Thema suchen (z. B. OM642, G-Klasse, Bremse, Hybrid)…"
                aria-label="Erklär-Thema suchen"
                className="h-10 w-full rounded-lg border border-[#232B38] bg-[#12171F] pl-9 pr-9 text-sm text-white placeholder:text-[#64748B] transition-colors focus:border-[#DC2626] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Suche leeren"
                  className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#94A3B8] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Category dropdown */}
            <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
              <select
                value={categoryFilter}
                onChange={(e) =>
                  handleSelectCategory(e.target.value as 'Alle' | ExplainerCategory)
                }
                aria-label="Themenbereich filtern"
                className="h-10 w-full min-w-0 rounded-lg border border-[#232B38] bg-[#12171F] px-3 text-sm font-medium text-white transition-colors focus:border-[#DC2626] focus:outline-none sm:w-auto sm:min-w-[200px]"
              >
                {EXPLAINER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#0B0E12] text-white">
                    {cat} ({categoryCounts[cat] ?? 0})
                  </option>
                ))}
              </select>

              {/* Prev / Counter / Next */}
              <div className="inline-flex h-10 shrink-0 items-center overflow-hidden rounded-lg border border-[#232B38] bg-[#12171F]">
                <button
                  type="button"
                  onClick={() => handleStepTopic(-1)}
                  disabled={visibleTopics.length <= 1}
                  aria-label="Vorheriges Thema"
                  className="inline-flex h-full w-9 items-center justify-center text-[#A3B1C6] transition-colors hover:bg-[#171E28] hover:text-white disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="min-w-[66px] border-x border-[#232B38] px-2.5 text-center font-mono text-xs text-[#E2E8F0] tabular-nums">
                  {visibleTopics.length > 0 ? `${topicIndex + 1} / ${visibleTopics.length}` : '0 / 0'}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepTopic(1)}
                  disabled={visibleTopics.length <= 1}
                  aria-label="Nächstes Thema"
                  className="inline-flex h-full w-9 items-center justify-center text-[#A3B1C6] transition-colors hover:bg-[#171E28] hover:text-white disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Collapsible catalog drawer toggle */}
              <button
                type="button"
                onClick={() => setCatalogOpen((prev) => !prev)}
                aria-expanded={catalogOpen}
                className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  catalogOpen
                    ? 'border-[#DC2626] bg-[#DC2626] text-white'
                    : 'border-[#232B38] bg-[#12171F] text-[#E2E8F0] hover:border-[#3A465B] hover:text-white'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span>{catalogOpen ? 'Schließen' : 'Übersicht'}</span>
              </button>
            </div>
          </div>

          {/* When a category or search narrows down to <= 16 items, show crisp tabs */}
          {showCompactSeriesTabs && !catalogOpen && (
            <div
              role="tablist"
              aria-label="Themen in dieser Auswahl"
              className="mt-3 flex flex-wrap gap-1.5 border-t border-[#232B38] pt-3"
            >
              {visibleTopics.map((entry) => {
                const active = entry.id === topic.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectTopic(entry.id)}
                    className={`min-h-[34px] max-w-full rounded-md border px-3 py-1.5 text-left text-xs font-medium transition-colors sm:whitespace-nowrap ${
                      active
                        ? 'border-[#DC2626] bg-[#DC2626] text-white'
                        : 'border-[#232B38] bg-[#12171F] text-[#A3B1C6] hover:border-[#3A465B] hover:text-white'
                    }`}
                  >
                    {entry.tabLabel}
                  </button>
                );
              })}
            </div>
          )}

          {/* Collapsible grouped catalog drawer — keeps the page super clean */}
          {catalogOpen && (
            <div className="mt-3 max-h-[360px] overflow-y-auto border-t border-[#232B38] pt-4 pr-1">
              {groupedVisibleTopics.length === 0 ? (
                <div className="py-8 text-center text-sm text-[#94A3B8]">
                  Keine passenden Themen gefunden.
                </div>
              ) : (
                <div className="space-y-5">
                  {groupedVisibleTopics.map(([groupName, entries]) => (
                    <div key={groupName}>
                      <div className="mb-2 flex items-center justify-between border-b border-[#232B38]/70 pb-1">
                        <span className="font-mono text-xs font-medium text-[#F87171]">
                          {groupName}
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                          {entries.length}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
                        {entries.map((entry) => {
                          const active = entry.id === topic.id;
                          return (
                            <button
                              key={entry.id}
                              type="button"
                              onClick={() => handleSelectTopic(entry.id)}
                              className={`truncate rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                                active
                                  ? 'border-[#DC2626] bg-[#DC2626]/20 text-white'
                                  : 'border-[#232B38] bg-[#12171F] text-[#CBD5E1] hover:border-[#3A465B] hover:text-white'
                              }`}
                              title={entry.title}
                            >
                              {entry.tabLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {visibleTopics.length === 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#232B38] pt-3 text-sm text-[#94A3B8]">
              <span>Kein Thema für „{searchQuery}“ gefunden.</span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('Alle');
                }}
                className="text-xs font-medium text-[#F87171] underline underline-offset-4 hover:text-red-300"
              >
                Filter zurücksetzen
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-[#232B38] pt-8">
          <div className="max-w-3xl">
            <p className="text-xs text-[#A3B1C6]">
              {topic.group} · {topic.category} ·{' '}
              <span className="font-mono text-[#F87171]">{topic.engine}</span>
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.015em] text-white sm:text-3xl">
              {topic.title}
            </h3>
            <p className="mt-3 text-base leading-[1.65] text-[#A3B1C6]">
              {topic.intro}
            </p>
          </div>

          {topic.kind === 'cutaway' ? (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#232B38] bg-[#0B0E12]">
                  {!brokenImages[topic.id] ? (
                    <>
                      <img
                        src={topic.image}
                        alt={topic.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [topic.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />

                      {topic.hotspots.map((spot, idx) => {
                        const active = idx === activePin;
                        return (
                          <button
                            key={spot.number}
                            type="button"
                            onClick={() => setActivePin(idx)}
                            aria-label={`Punkt ${spot.number}: ${spot.label}`}
                            aria-pressed={active}
                            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border font-mono text-xs sm:text-sm font-bold transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                              active
                                ? 'scale-110 border-white bg-[#DC2626] text-white shadow-lg shadow-black/60'
                                : 'border-white/70 bg-[#0B0E12]/85 text-white hover:scale-105 hover:bg-[#DC2626]'
                            }`}
                          >
                            {spot.number}
                          </button>
                        );
                      })}
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-8 text-center text-[#7A889E]">
                      <Layers className="h-7 w-7" aria-hidden="true" />
                      <span className="text-sm">{topic.title}</span>
                    </div>
                  )}
                </div>

                <p className="mt-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-[#7A889E]">
                  <span className="flex items-start gap-2">
                    <Info
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{topic.disclaimer}</span>
                  </span>
                  <span className="shrink-0 text-[#94A3B8]">
                    Copyright by Schrauber-Türke
                  </span>
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                {topic.hotspots.map((spot, idx) => {
                  const active = idx === activePin;
                  return (
                    <button
                      key={spot.number}
                      type="button"
                      onClick={() => setActivePin(idx)}
                      aria-expanded={active}
                      className={`w-full rounded-xl border p-4 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#DC2626]/70 bg-[#0B0E12]'
                          : 'border-[#232B38] bg-[#0B0E12]/55 hover:border-[#3A465B]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-nums ${
                            active
                              ? 'bg-[#DC2626] text-white'
                              : 'bg-[#171E28] text-[#A3B1C6]'
                          }`}
                        >
                          {spot.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-display text-base font-semibold text-white">
                            {spot.label}
                          </h4>
                          {active && (
                            <div className="mt-3 space-y-2.5 text-sm leading-[1.6] text-[#A3B1C6]">
                              <p>
                                <span className="font-medium text-[#E2E8F0]">
                                  Funktion:{' '}
                                </span>
                                {spot.role}
                              </p>
                              <p>
                                <span className="font-medium text-[#E2E8F0]">
                                  Typisches Zeichen:{' '}
                                </span>
                                {spot.symptom}
                              </p>
                              <p className="flex items-start gap-2 pt-1 text-[#F87171]">
                                <Wrench
                                  className="mt-1 h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{spot.checkTip}</span>
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {topic.kind === 'oil-flow' && (
                <OilFlowDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'dpf-cycle' && (
                <DpfCycleDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'cruise-control' && (
                <CruiseControlDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'ride-height' && (
                <RideHeightDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'tuev-tuning' && (
                <TuevTuningDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'tire-braking' && (
                <TireBrakingDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'drive-modes' && (
                <DriveModesDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'trailer-rules' && (
                <TrailerRulesDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'reset-sequence' && (
                <ResetSequenceDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'quick-tips' && (
                <QuickTipsDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'chain-reaction' && (
                <ChainReactionDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'sensor-compare' && (
                <SensorCompareDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'search-routine' && (
                <SearchRoutineDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'engine-guide' && (
                <EngineGuideDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'timing-chain' && (
                <TimingChainDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'mirror-cones' && (
                <MirrorConesDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}
              {topic.kind === 'chassis-overview' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Schematischer Überblick über Fahrwerks- und Verschleißteile"
                  leftHeader="Fahrwerk & Verschleiß · Darauf achten"
                  rightHeader="Rechtzeitig prüfen spart Folgekosten"
                  footerText="Auf Poltern, Spiel, Fettspuren & einseitigen Reifenabrieb achten — Fahrwerk immer paarweise prüfen."
                />
              )}
              {topic.kind === 'driving-school' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Vier einfache Praxisschritte für sicheres Fahren im Alltag"
                  leftHeader="Fahrpraxis · Sicher & entspannt im Alltag"
                  rightHeader="Einfach merken & sofort anwenden"
                  footerText="Kleine Routinen im Alltag verhindern die häufigsten Parkrempler, Schreckfehler und Verschleißschäden."
                />
              )}
              {topic.kind === 'traffic-rules' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Übersicht über Regeln, Sicherheit und Rechte im Straßenverkehr in Deutschland"
                  leftHeader="Autobahn, Recht & Pflichtausrüstung (DE)"
                  rightHeader="Sachlich · aktuell · keine Rechtsberatung"
                  footerText="Ruhe bewahren, Regeln kennen und im Ernstfall erst Menschen sichern — so fährst du sicher und souverän."
                />
              )}
              {topic.kind === 'assist-tech' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Schematischer Überblick über moderne Fahrerassistenzsysteme"
                  leftHeader="Moderne Technik & Assistenten im Auto"
                  rightHeader="Helfer — kein Ersatz für den Fahrer"
                  footerText="Sensoren, Kameras & Radar unterstützen dich — Verantwortung, Blickführung und Schulterblick bleiben bei dir."
                />
              )}
              {topic.kind === 'hybrid-series' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Verknüpfte Hybrid-Serie Teil 1 bis 5: Aufbau, Vorteile und Nachteile"
                  leftHeader="Verknüpfte Hybrid-Serie · Teil 1 bis 5"
                  rightHeader="Ohne Verkaufs-Blabla · Pro & Contra"
                  footerText="Tipp für Shorts: Alle 5 Hybrid-Teile bauen direkt aufeinander auf — im Fazit (Teil 5/5) folgt der Vergleich."
                />
              )}
              {topic.kind === 'ev-facts' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Verknüpfter E-Auto-Faktencheck Teil 1 bis 6: Verbrauch, Kosten, Akku und Mythen"
                  leftHeader="E-Auto Faktencheck · Teil 1 bis 6"
                  rightHeader="Nüchterne Zahlen statt Ideologie"
                  footerText="Weder blindes Schlechtreden noch Schönfärberei: Fahrprofil, Ladepreis und Haltedauer entscheiden über alles."
                />
              )}
              {topic.kind === 'used-car' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Verknüpfte Gebrauchtwagen-Kaufserie Teil 1 bis 6: Technik, Lack, OBD und Verträge"
                  leftHeader="Gebrauchtwagen-Check · Teil 1 bis 6"
                  rightHeader="Kalt prüfen · niemals unter Druck kaufen"
                  footerText="Lieber 10 Minuten gründlich prüfen oder 1x umdrehen, als später tausende Euro in einen Blender stecken."
                />
              )}
              {topic.kind === 'everyday-why' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Vier einfache Erklärungen zu häufigen Alltagsgeräuschen und Gerüchen am Auto"
                  leftHeader="Warum passiert das? · Alltags-Aha"
                  rightHeader="Harmlos vs. sofort prüfen"
                  footerText="Kleine Zeichen wie Geruch, Zeitpunkt oder Wassertröpfchen verraten dir meist schon vor der Werkstatt die Ursache."
                />
              )}
              {topic.kind === 'oem-guide' && (
                <QuadCardSchematicDiagram
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                  ariaLabel="Die Wahrheit über Originalteile, OEM, OES und gefälschte Autoteile"
                  leftHeader="Teile-Wahrheit · Original vs. OEM vs. Fake"
                  rightHeader="Schlau sparen · niemals am falschen Ende"
                  footerText="Verschleißteile = echte OEM-Marke. Tief verbaute Dichtungen & heikle Sensoren = Original. Plagiate = Finger weg!"
                />
              )}
              {topic.kind === 'mb-timeline' && (
                <MercedesTimelineDiagram
                  topicId={topic.id}
                  steps={topic.steps}
                  activeIndex={activePin}
                  onSelect={setActivePin}
                />
              )}

              <p className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 text-xs leading-relaxed text-[#7A889E]">
                <span className="flex items-start gap-2">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{topic.disclaimer}</span>
                </span>
                <span className="shrink-0 text-[#94A3B8]">
                  Copyright by Schrauber-Türke
                </span>
              </p>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {topic.steps.map((step, idx) => {
                  const active = idx === activePin;
                  return (
                    <button
                      key={step.code}
                      type="button"
                      onClick={() => setActivePin(idx)}
                      className={`flex flex-col rounded-xl border p-5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#DC2626]/70 bg-[#0B0E12]'
                          : 'border-[#232B38] bg-[#0B0E12]/55 hover:border-[#3A465B]'
                      }`}
                    >
                      <span className="font-mono text-xs font-medium text-[#F87171] tabular-nums">
                        {step.code} · {step.shortNote}
                      </span>
                      <h4 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                        {step.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-[1.6] text-[#A3B1C6]">
                        {step.detail}
                      </p>
                      <p className="mt-3 border-t border-[#232B38] pt-3 text-xs leading-relaxed text-[#CBD5E1]">
                        <span className="font-medium text-white">
                          Prüftipp:{' '}
                        </span>
                        {step.checkTip}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#232B38] bg-[#0B0E12] px-5 py-4">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#F87171]"
              aria-hidden="true"
            />
            <p className="text-sm leading-[1.6] text-[#E2E8F0]">
              <span className="font-semibold text-white">Kurz gesagt: </span>
              {topic.takeaway}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
