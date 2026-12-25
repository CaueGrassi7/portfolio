"use client";

import { useId, useState } from "react";
import type { Content } from "./content";

const PH = { min: 6.5, max: 9.5 };
const Y_MAX = 0.8;
const W = 480;
const H = 200;

/** Un-ionized (toxic) fraction of total ammonia, Emerson et al. (1975). */
const toxicFraction = (ph: number, celsius: number) =>
  1 / (1 + 10 ** (0.09018 + 2729.92 / (273.15 + celsius) - ph));

const x = (ph: number) => ((ph - PH.min) / (PH.max - PH.min)) * W;
const y = (fraction: number) => H - (fraction / Y_MAX) * H;

function curve(celsius: number) {
  return Array.from({ length: 61 }, (_, i) => {
    const ph = PH.min + i * 0.05;
    return `${x(ph).toFixed(1)},${y(toxicFraction(ph, celsius)).toFixed(1)}`;
  }).join(" ");
}

export function Ammonia({ t, lang }: { t: Content["mizukage"]["ammonia"]; lang: string }) {
  const id = useId();
  const [ph, setPh] = useState(8);
  const [celsius, setCelsius] = useState(25);
  const fraction = toxicFraction(ph, celsius);
  const phText = ph.toLocaleString(lang, { minimumFractionDigits: 1 });
  const percent = (fraction * 100).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section className="ammonia" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{t.title}</h3>
      <p>{t.text}</p>
      <output htmlFor={`${id}-ph ${id}-temp`}>
        <strong>{percent}%</strong> {t.result}
      </output>
      <svg viewBox={`0 -8 ${W} ${H + 8}`} role="img" aria-label={t.chart}>
        <line x1="0" x2={W} y1={H} y2={H} className="axis" />
        <polygon points={`0,${H} ${curve(celsius)} ${W},${H}`} className="area" />
        <polyline points={curve(celsius)} className="line" />
        <line x1={x(ph)} x2={x(ph)} y1={H} y2={y(fraction)} className="drop" />
        <circle cx={x(ph)} cy={y(fraction)} r="7" className="dot" />
      </svg>
      <div className="scale" aria-hidden="true">
        {[6.5, 7.5, 8.5, 9.5].map((v) => <span key={v}>pH {v.toLocaleString(lang)}</span>)}
      </div>
      <div className="controls">
        <label htmlFor={`${id}-ph`}>{t.ph} <b>{phText}</b></label>
        <input
          id={`${id}-ph`} type="range" min={PH.min} max={PH.max} step="0.1" value={ph}
          aria-valuetext={phText} onChange={(e) => setPh(Number(e.target.value))}
        />
        <label htmlFor={`${id}-temp`}>{t.temperature} <b>{celsius} °C</b></label>
        <input
          id={`${id}-temp`} type="range" min="5" max="32" step="1" value={celsius}
          aria-valuetext={`${celsius} °C`} onChange={(e) => setCelsius(Number(e.target.value))}
        />
      </div>
    </section>
  );
}
