"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    name: "Power Dashboard",
    slug: "power-dashboard",
    tag: "Electrical monitoring",
    copy: "Trace a power feed, inspect alarms, and review demand over time. This interactive sample uses simulated readings. The full project includes Modbus data collection and one-line diagrams.",
    url: "https://github.com/AddisonTech/power-dashboard",
    action: "Explore the source",
  },
  {
    name: "Hyperbolic",
    slug: "hyperbolic",
    tag: "Controls research",
    copy: "Trip a chiller in a simulated data hall, then replay a recorded control experiment. Compare rack temperatures and energy use against a fixed setpoint.",
    url: "https://addisontech.github.io/Hyperbolic/hall/",
    action: "Open Data Hall Live",
  },
  {
    name: "Chalk",
    slug: "chalk",
    tag: "Football analytics",
    copy: "A football intelligence platform for coaches. Explore film analysis, recruiting evaluation and game planning in one interface.",
    url: "https://chalk-sable.vercel.app",
    image: "chalk",
  },
  {
    name: "Smith_Agentic",
    slug: "smith-agentic",
    tag: "Workflow automation",
    copy: "Configure a team of software agents, assign roles and inspect the workflow in a demo workspace.",
    url: "https://addisontech.github.io/Smith_Agentic_UI/",
    image: "smith-agentic",
  },
  {
    name: "Resume Coach",
    slug: "resume-coach",
    tag: "Writing tools",
    copy: "Edit a résumé bullet and watch the score change as you add an action, a measurement or a specific outcome.",
    url: "https://addisontech.github.io/resume-portfolio-builder/",
    image: "resume-coach",
  },
];

function Meter() {
  const [feed, setFeed] = useState(0);
  const [hour, setHour] = useState(14);
  const series = Array.from({ length: 24 }, (_, i) =>
    Math.round(
      (feed ? 218 : 318) +
        80 * Math.sin(((i - 7) * Math.PI) / 12) +
        [7, 22, -9, 1, 2, -4][i % 6] +
        (i === 14 ? 68 : 0),
    ),
  );
  const x = (i: number) => 10 + 20 * i;
  const y = (v: number) => 177 - (v - 100) * 0.41;
  const line = series.map((v, i) => x(i) + "," + y(v)).join(" ");
  const warning = series[hour] > 430;
  return (
    <div className="p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="kicker">Demand / simulated</span>
        <select
          aria-label="Electrical feed"
          className="rounded border border-edge bg-panel px-3 py-2 text-sm"
          value={feed}
          onChange={(e) => setFeed(+e.target.value)}
        >
          <option value="0">Feed A</option>
          <option value="1">Feed B</option>
        </select>
      </div>
      <div
        aria-live="polite"
        className="mt-4 flex flex-wrap items-baseline justify-between gap-2"
      >
        <strong className="text-3xl tabular-nums">{series[hour]} kW</strong>
        <span className={warning ? "text-amber-300" : "text-accent"}>
          {warning ? "High demand" : "Normal"} · {String(hour).padStart(2, "0")}
          :00
        </span>
      </div>
      <svg viewBox="0 0 480 194" className="mt-3 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="load-fill" x2="0" y2="1">
            <stop stopColor="#22d3ee" stopOpacity=".28" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 85, 130, 175].map((h) => (
          <path key={h} d={"M10 " + h + "h460"} stroke="#272e39" />
        ))}
        <path d={"M10 186 L" + line + " L470 186 Z"} fill="url(#load-fill)" />
        <path
          d={"M10 " + y(430) + "h460"}
          stroke="#ffbe60"
          strokeDasharray="5 5"
        />
        <polyline points={line} fill="none" stroke="#22d3ee" strokeWidth="3" />
        <path d={"M" + x(hour) + " 10v176"} stroke="#b7c2cd" />
        <circle cx={x(hour)} cy={y(series[hour])} r="6" fill="white" />
      </svg>
      <input
        type="range"
        aria-label="Hour of day"
        min="0"
        max="23"
        className="w-full accent-accent"
        value={hour}
        onChange={(e) => setHour(+e.target.value)}
      />
      <div className="flex justify-between font-mono text-xs text-muted">
        <span>00:00</span>
        <span className="text-amber-300">430 kW alert</span>
        <span>23:00</span>
      </div>
    </div>
  );
}

export default function Labs() {
  const [index, setIndex] = useState(0);
  const item = projects[index];
  return (
    <section id="labs" className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
      <SectionHeading
        eyebrow="// software"
        title="Sixophor Labs"
        lead="Explore the software Addison builds for problems that go beyond a website. Choose a project to try it."
      />
      <div className="flex flex-wrap gap-2 pb-5">
        {projects.map((p, i) => (
          <button
            key={p.name}
            className="studio-outline"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="grid items-center overflow-hidden rounded-xl border border-edge bg-band lg:grid-cols-[1.25fr_1fr]">
        <div className="min-w-0 bg-[#080d14]">
          {item.image ? (
            <Image
              src={"/work/" + item.image + ".png"}
              width={1280}
              height={900}
              alt={item.name + " preview"}
              className="w-full"
            />
          ) : index === 0 ? (
            <Meter />
          ) : (
            <div className="space-y-5 p-7 sm:p-10">
              <p className="kicker">July 4 · simulated chiller trip</p>
              <p className="text-sm text-muted">
                Peak rack inlet by controller
              </p>
              {[
                ["Fixed 18°C", "26.7"],
                ["Claude", "31.4"],
              ].map(([label, v]) => (
                <div key={label}>
                  <p className="flex justify-between gap-2">
                    {label}
                    <b>{v}°C</b>
                  </p>
                  <div className="mt-2 h-3 overflow-hidden rounded bg-panel">
                    <div
                      className={
                        +v > 27 ? "h-full bg-amber-300" : "h-full bg-accent"
                      }
                      style={{ width: (+v / 35) * 100 + "%" }}
                    />
                  </div>
                </div>
              ))}
              <p className="text-sm text-muted">
                One SustainDC run · 27°C inlet target
              </p>
            </div>
          )}
        </div>
        <div className="p-6 sm:p-10" aria-live="polite">
          <p className="kicker">{item.tag}</p>
          <h3 className="my-3 text-3xl font-bold tracking-tight">
            {item.name}
          </h3>
          <p className="leading-relaxed text-muted">{item.copy}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-accent">
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.action ?? "Try the demo"} ↗
            </a>
            <Link href={"/labs/" + item.slug}>Read the case study →</Link>
          </div>
        </div>
      </div>
      <Link
        href="/resources#labs"
        className="mt-5 inline-block text-sm font-semibold text-accent"
      >
        Browse all five case studies →
      </Link>
    </section>
  );
}
