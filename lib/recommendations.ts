export type Audit = {
  score?: number | null;
  displayValue?: string;
  details?: { data?: string };
};
const advice: Record<string, string> = {
  "image-delivery-insight":
    "Resize oversized photos and serve them as WebP or AVIF.",
  "uses-responsive-images":
    "Serve smaller images to phones with responsive image sizes.",
  "render-blocking-insight":
    "Defer nonessential scripts so the first screen can paint sooner.",
  "largest-contentful-paint":
    "Check what loads last in the main banner. Prioritize that image or font.",
  "total-blocking-time":
    "Delay third-party widgets and split long scripts that block taps.",
  "cumulative-layout-shift":
    "Reserve space for images and embeds so buttons stay still while loading.",
  "color-contrast": "Increase the contrast between text and its background.",
  "image-alt":
    "Describe meaningful images and give decorative ones an empty alt attribute.",
  "button-name": "Give every icon button a name a screen reader can announce.",
  "link-name": "Give links descriptive text that makes sense on its own.",
  label: "Connect a visible label to each form field.",
  "document-title":
    "Add a unique page title with the business name and main service.",
  "meta-description":
    "Write a short page description that names the service and area you cover.",
  "is-crawlable":
    "Review indexing directives if you want this page in search results.",
  "is-on-https": "Serve the whole page over HTTPS, including embedded assets.",
};
export function recommendations(audits: Record<string, Audit>) {
  return Object.entries(advice)
    .filter(
      ([id]) =>
        typeof audits[id]?.score === "number" && audits[id].score! < 0.9,
    )
    .sort(([a], [b]) => Number(audits[a].score) - Number(audits[b].score))
    .slice(0, 3)
    .map(([, tip]) => tip);
}
