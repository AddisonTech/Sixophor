"use client";
import { useState } from "react";
import { sample, type Project } from "@/lib/portal";
import { CONTACT_EMAIL } from "@/lib/site";

export default function Portal() {
  const [project, setProject] = useState<Project | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");
  async function open(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("code")).trim();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (response.ok) setProject(await response.json());
      else
        setError(
          "We couldn’t open your project. Check the code or email Addison.",
        );
    } catch {
      setError("Connection failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (!project)
    return (
      <div className="studio-panel max-w-lg">
        <p className="text-muted">
          Review milestones, decisions and deliverables with the private code
          from your project email.
        </p>
        <form
          method="post"
          action="/api/portal"
          onSubmit={open}
          className="mt-5 space-y-4"
        >
          <label className="studio-label">
            Access code
            <input
              type="password"
              autoComplete="off"
              name="code"
              maxLength={80}
              required
              className="field"
            />
          </label>
          <button className="studio-primary" disabled={busy}>
            {busy ? "Opening…" : "Open project"}
          </button>
          <button
            className="studio-outline ml-2"
            type="button"
            disabled={busy}
            onClick={() => {
              setProject(sample);
              setError("");
            }}
          >
            Try a sample
          </button>
          {error && <p role="alert">{error}</p>}
        </form>
        <a
          href={"mailto:" + CONTACT_EMAIL}
          className="mt-5 inline-block text-sm text-accent"
        >
          Request a code by email ↗
        </a>
      </div>
    );
  const demo = project === sample;
  return (
    <div className="studio-panel">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">{project.name}</h2>
          <p className="mt-2 text-sm text-muted">{project.updated}</p>
        </div>
        <button
          className="studio-outline"
          onClick={() => {
            setProject(null);
            setPreview("");
          }}
        >
          Close project
        </button>
      </div>
      <ol className="my-8 divide-y divide-edge">
        {project.milestones.map((m) => (
          <li key={m.title} className="py-4">
            <div className="flex flex-wrap justify-between gap-3">
              <span>{m.title}</span>
              <span className="text-accent">{m.status}</span>
            </div>
            {m.status === "In review" && (
              <div className="mt-4 flex flex-wrap gap-3">
                {["Approve", "Request changes"].map((action) => {
                  const subject =
                    action + " — " + project.name + " / " + m.title;
                  return demo ? (
                    <button
                      className="studio-outline"
                      key={action}
                      onClick={() => setPreview(subject)}
                    >
                      {action}
                    </button>
                  ) : (
                    <a
                      key={action}
                      className="studio-outline"
                      href={
                        "mailto:" +
                        CONTACT_EMAIL +
                        "?subject=" +
                        encodeURIComponent(subject) +
                        "&body=" +
                        encodeURIComponent(subject + "\n\nNotes:\n")
                      }
                    >
                      {action} via email ↗
                    </a>
                  );
                })}
              </div>
            )}
          </li>
        ))}
      </ol>
      {preview && (
        <p role="status" className="mb-5 text-accent">
          {preview}. Sample only. Nothing was sent.
        </p>
      )}
      <h3 className="font-semibold">Deliverables</h3>
      {project.deliverables.map((d) => (
        <a
          key={d.url}
          className="mt-2 block text-accent"
          href={d.url}
          target="_blank"
          rel="noreferrer"
        >
          {d.title} ↗
        </a>
      ))}
      {!project.deliverables.length && (
        <p className="text-muted">No files shared yet.</p>
      )}
      <p className="mt-8 text-sm text-muted">
        Approvals and change requests open an email draft. Addison updates the
        timeline after receiving your message.
      </p>
    </div>
  );
}
