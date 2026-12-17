export type Project = {
  name: string;
  updated: string;
  milestones: {
    title: string;
    status:
      | "Planned"
      | "In progress"
      | "In review"
      | "Approved"
      | "Changes requested";
  }[];
  deliverables: { title: string; url: string }[];
};
export const sample: Project = {
  name: "Brightwater Bistro · Sample project",
  updated: "Sample timeline",
  milestones: [
    { title: "Site plan and content", status: "Approved" },
    { title: "Menu and reservation experience", status: "In review" },
    { title: "Launch and handoff", status: "Planned" },
  ],
  deliverables: [{ title: "Review the restaurant demo", url: "/demos/bistro" }],
};
