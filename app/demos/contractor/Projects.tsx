"use client";
import { useState } from "react";
import Image from "next/image";
import { money } from "@/lib/plans";

const projects = [
  { name: "Roof replacement", photo: "after", rate: [5, 9] },
  { name: "Deck build", photo: "deck", rate: [30, 55] },
  { name: "Siding", photo: "siding", rate: [7, 14] },
];
export default function Projects() {
  const [split, setSplit] = useState(42);
  const [index, setIndex] = useState(0);
  const [area, setArea] = useState("1200");
  const current = projects[index];
  return (
    <section
      id="projects"
      className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2"
    >
      <div>
        <div className="relative focus-within:ring-2 focus-within:ring-white aspect-[1.25] overflow-hidden rounded-lg">
          <Image
            src={"/demos/" + current.photo + ".webp"}
            fill
            sizes="(min-width:768px) 50vw,100vw"
            className="object-cover"
            alt={current.name}
          />
          {index === 0 && (
            <>
              <Image
                src="/demos/before.webp"
                fill
                sizes="(min-width:768px) 50vw,100vw"
                className="object-cover"
                alt="Original roof"
                style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
              />
              <div className="absolute inset-x-3 top-3 flex justify-between text-sm font-bold">
                <span className="rounded bg-black/80 px-3 py-1">Before</span>
                <span className="rounded bg-black/80 px-3 py-1">After</span>
              </div>
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
                style={{ left: split + "%" }}
              >
                <span className="absolute top-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-white font-bold text-black">
                  ↔
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                aria-label="Compare roof before and after"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                value={split}
                onChange={(e) => setSplit(+e.target.value)}
              />
            </>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {projects.map((p, i) => (
            <button
              key={p.photo}
              className={
                "rounded border border-white/30 px-3 py-2 text-sm font-semibold " +
                (index === i ? "demo-action" : "")
              }
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-4xl font-bold uppercase [font-family:var(--font-oswald)]">
          Price a project
        </h2>
        <p className="my-4 text-white/70">
          Pick a project in the gallery and enter the surface area. These sample
          rates illustrate the calculator only.
        </p>
        <label>
          {current.name} area (sq ft)
          <input
            className="mt-2 block w-full rounded border border-white/25 bg-white/5 p-3"
            value={area}
            type="number"
            min="1"
            max="100000"
            onChange={(e) => setArea(e.target.value)}
          />
        </label>
        <p className="mt-5 text-3xl font-bold" aria-live="polite">
          {+area >= 1 && +area <= 100000
            ? current.rate.map((r) => money.format(r * +area)).join(" – ")
            : "Enter 1–100,000 sq ft"}
        </p>
        <a
          className="demo-action mt-6 inline-block rounded px-6 py-3 font-semibold"
          href="#quote"
        >
          Request a written quote ↓
        </a>
      </div>
    </section>
  );
}
