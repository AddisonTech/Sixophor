export const plans = {
  bistro: {
    label: "Restaurant website",
    demo: "Brightwater Bistro",
    color: "#ad4220",
    range: "$600–$2,000",
    features: ["Menu editor", "Table reservations", "Events calendar"],
  },
  contractor: {
    label: "Contractor website",
    demo: "Ironwood Exteriors",
    color: "#f2a007",
    range: "$1,200–$4,000",
    features: ["Quote form", "Project gallery", "Job estimator"],
  },
  shop: {
    label: "Retail website",
    demo: "Juniper & Pine",
    color: "#23372b",
    range: "$600–$2,500",
    features: ["Product catalog", "Pickup cart", "Newsletter"],
  },
  site: {
    label: "Small business website",
    demo: "",
    color: "",
    range: "From $600",
    features: ["Contact form", "Service pages", "Photo gallery"],
  },
  software: {
    label: "Custom software",
    demo: "",
    color: "",
    range: "Custom quote",
    features: ["Internal tools", "Client portal", "Approval workflow"],
  },
  ai: {
    label: "AI integration",
    demo: "",
    color: "",
    range: "Custom quote",
    features: ["Document search", "Drafts", "Human review"],
  },
  ui: {
    label: "Front end and UI",
    demo: "",
    color: "",
    range: "$1,600–$4,800",
    features: ["Design system", "Responsive screens", "Data integration"],
  },
  automation: {
    label: "Workflow automation",
    demo: "",
    color: "",
    range: "Custom quote",
    features: ["Document processing", "Reporting", "System integration"],
  },
  dashboard: {
    label: "Operations dashboard",
    demo: "",
    color: "",
    range: "Custom quote",
    features: ["Trend charts", "Alerts", "Data export"],
  },
};
export type Plan = keyof typeof plans;
export type Demo = "bistro" | "contractor" | "shop";
export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
