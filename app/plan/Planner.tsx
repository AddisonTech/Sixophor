"use client";
import { useState } from "react";
import { money, plans, type Plan } from "@/lib/plans";
import ContactForm from "@/components/ContactForm";

const inputs = [
  ["Hours spent per week", 168, 8],
  ["Labor cost per hour ($)", 10000, 35],
  ["Share of work automated (%)", 100, 50],
  ["One-time build cost ($)", 10000000, 4000],
  ["Monthly upkeep ($)", 100000, 50],
] as const;
const extras = ["Brand design", "Online payments", "Custom integration"];
export default function Planner({
  initial,
  accent,
}: {
  initial: Plan;
  accent: string;
}) {
  const [kind, setKind] = useState(initial);
  const [selected, setSelected] = useState<string[]>([]);
  const [goal, setGoal] = useState("");
  const [values, setValues] = useState(inputs.map((t) => String(t[2])));
  const plan = plans[kind];
  const extra = selected.some((v) => extras.includes(v));
  const [hours, rate, percent, build, upkeep] = values.map(Number);
  const valid = values.every(
    (s, i) => s.trim() !== "" && Number(s) >= 0 && Number(s) <= inputs[i][1],
  );
  const annualHours = (hours * 52 * percent) / 100;
  const net = annualHours * rate - upkeep * 12;
  const returns = valid
    ? [
        Math.round(annualHours) + " hours freed per year",
        money.format(net) + " annual labor value after upkeep",
        build > 0
          ? (((net - build) / build) * 100).toFixed(1) + "% first-year ROI"
          : "ROI requires a build cost",
        net > 0 && build > 0
          ? ((build * 12) / net).toFixed(1) + " months to break even"
          : build === 0
            ? "No upfront cost"
            : "No payback at these assumptions",
      ]
    : [];
  const estimate =
    extra && plan.range !== "Custom quote"
      ? plan.range + " + custom extras"
      : plan.range;
  const brief = [
    plan.label,
    plan.demo && "Design reference: " + plan.demo,
    kind === initial && plan.demo && accent && "Accent: " + accent,
    selected.length > 0 && "Features: " + selected.join(", "),
    "Planning estimate: " + estimate,
    goal.trim(),
    kind === "automation" &&
      valid &&
      "Illustrative assumptions: " +
        inputs.map(([label], i) => label + " " + values[i]).join(", ") +
        ". " +
        returns.join(" · "),
  ]
    .filter(Boolean)
    .join("\n");
  const type =
    kind === "software"
      ? "Custom software"
      : kind === "ai"
        ? "AI feature integration"
        : kind === "automation"
          ? "Workflow automation"
          : kind === "dashboard"
            ? "Dashboards and data visualization"
            : kind === "ui"
              ? "Front end and UI builds"
              : "Portfolios and small business websites";
  const [draft, setDraft] = useState<{ brief: string; type: string } | null>(
    null,
  );
  return (
    <>
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-6">
          <div className="studio-panel space-y-6">
            <label className="studio-label">
              Project type
              <select
                className="field"
                value={kind}
                onChange={(e) => {
                  setSelected([]);
                  setKind(e.target.value as Plan);
                }}
              >
                {Object.entries(plans).map(([key, p]) => (
                  <option key={key} value={key}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="mb-3 text-sm text-muted">
                What should it include?
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {[...plan.features, ...extras].map((f) => (
                  <label
                    className="flex items-center gap-2 py-1 text-sm"
                    key={f}
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-accent"
                      checked={selected.includes(f)}
                      onChange={(e) =>
                        setSelected(
                          e.target.checked
                            ? [...selected, f]
                            : selected.filter((s) => s !== f),
                        )
                      }
                    />
                    {f}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="studio-label">
              What would make this worth it for you?
              <textarea
                className="field"
                rows={3}
                maxLength={1500}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="We spend Fridays chasing quotes across three spreadsheets."
              />
            </label>
            {kind !== "automation" && (
              <button
                className="text-sm font-semibold text-accent"
                onClick={() => {
                  setKind("automation");
                  setSelected([]);
                }}
              >
                Switch to automation ROI calculator →
              </button>
            )}
          </div>
          {kind === "automation" && (
            <div className="studio-panel">
              <h2 className="mb-2 text-xl font-semibold">Automation ROI</h2>
              <p className="mb-4 text-sm text-muted">
                Adjust these sample inputs. Recovered time is valued at your
                hourly cost over 52 weeks. Actual cash savings depend on how you
                use the time.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {inputs.map(([label, max], i) => (
                  <label key={label} className="studio-label">
                    {label}
                    <input
                      type="number"
                      min="0"
                      max={max}
                      step="any"
                      className="field"
                      value={values[i]}
                      onChange={(e) =>
                        setValues(
                          values.map((s, j) => (i === j ? e.target.value : s)),
                        )
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="mt-5 space-y-1 text-accent" aria-live="polite">
                {valid
                  ? returns.map((t) => <p key={t}>{t}</p>)
                  : "Enter nonnegative values within the allowed ranges."}
              </div>
            </div>
          )}
        </div>
        <aside className="studio-panel bg-band lg:sticky lg:top-6">
          <p className="kicker">Planning estimate</p>
          <h2 className="my-3 text-3xl font-semibold" aria-live="polite">
            {estimate}
          </h2>
          <p className="text-sm text-muted">
            Typical range for this project type. Extra features and integrations
            are priced separately. We agree on a fixed scope and price before
            work begins.
          </p>
          <h3 className="mt-7 border-t border-edge pt-6 font-semibold">
            Your project brief
          </h3>
          <p className="my-4 text-sm leading-6 whitespace-pre-wrap text-muted wrap-anywhere">
            {brief}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              className="studio-primary"
              href="#inquiry"
              onClick={() => setDraft({ brief, type })}
            >
              {draft ? "Update inquiry" : "Review inquiry"} ↓
            </a>
            <a
              className="studio-outline"
              download="Sixophor-project-brief.txt"
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(brief)
              }
            >
              Save brief
            </a>
          </div>
        </aside>
      </div>
      <section id="inquiry" className="mt-8 max-w-2xl">
        {draft && (
          <>
            <h2 className="mb-3 text-2xl font-semibold">
              Talk it over with Addison
            </h2>
            <p className="mb-6 text-sm text-muted">
              Review your message before sending. We reply within one business
              day.
            </p>
            {draft.brief !== brief && (
              <p role="status" className="my-4 text-amber-300">
                Your selections changed. Use “Update inquiry” above to replace
                the message with your latest brief.
              </p>
            )}
            <ContactForm projectType={draft.type} brief={draft.brief} />
          </>
        )}
      </section>
    </>
  );
}
