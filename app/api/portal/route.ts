import { createHash } from "node:crypto";
import type { Project } from "@/lib/portal";

function reply(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST(request: Request) {
  const denied = () =>
    reply({ error: "Check your access code or contact Sixophor." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return denied();
  try {
    const { code } = await request.json();
    if (typeof code !== "string" || !/^[a-f0-9]{64}$/.test(code))
      return denied();
    const hash = createHash("sha256").update(code).digest("hex");
    const projects = JSON.parse(process.env.SIXOPHOR_PROJECTS ?? "{}");
    const p: Project = projects[hash];
    if (!p) return denied();
    return reply({
      name: p.name,
      updated: p.updated,
      milestones: p.milestones.map(({ title, status }) => ({ title, status })),
      deliverables: p.deliverables
        .filter(
          (d) =>
            typeof d.url === "string" &&
            URL.canParse(d.url) &&
            new URL(d.url).protocol === "https:",
        )
        .map(({ title, url }) => ({ title, url })),
    });
  } catch {
    return denied();
  }
}
