import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import GlowCard from "./GlowCard";
import bistroShot from "@/public/work/bistro.webp";
import contractorShot from "@/public/work/contractor.webp";
import shopShot from "@/public/work/shop.webp";

const demos = [
  {
    label: "Brightwater Bistro",
    kind: "Restaurant",
    industry: "restaurants",
    summary: "Browse a seasonal menu and reserve a table for Sunday brunch.",
    href: "/demos/bistro",
    image: bistroShot,
  },
  {
    label: "Ironwood Exteriors",
    kind: "Contractor / home services",
    industry: "contractors",
    summary:
      "Compare a roof before and after the work, then price a project by size.",
    href: "/demos/contractor",
    image: contractorShot,
  },
  {
    label: "Juniper & Pine Goods",
    kind: "Small retail shop",
    industry: "shops",
    summary:
      "Explore the collection, pick a favorite and build a bag for pickup.",
    href: "/demos/shop",
    image: shopShot,
  },
];

export default function Work() {
  return (
    <section id="work" className="w-full bg-band">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          eyebrow="// work"
          title="Try a website built for your trade"
          lead="Explore a working demo, try your logo and colors, or check typical pricing for your industry."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((demo) => (
            <GlowCard
              key={demo.label}
              className="flex flex-col overflow-hidden rounded-lg border border-edge bg-panel"
            >
              <Link href={demo.href} className="group flex flex-1 flex-col">
                <div className="overflow-hidden border-b border-edge">
                  <Image
                    src={demo.image}
                    alt={`Screenshot of the ${demo.label} demo site`}
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                    placeholder="blur"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted">
                    {demo.kind} · Demo build
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{demo.label}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {demo.summary}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-accent">
                    View live demo →
                  </span>
                </div>
              </Link>
              <Link
                href={"/" + demo.industry}
                className="mx-6 border-t border-edge py-4 text-sm font-medium text-muted hover:text-accent"
              >
                {demo.kind.split(" /")[0]} pricing &amp; details →
              </Link>
            </GlowCard>
          ))}
        </div>

        <a
          href="https://addisontech.github.io"
          className="mt-6 inline-block text-sm text-muted hover:text-accent"
        >
          More projects on Addison’s portfolio ↗
        </a>
      </div>
    </section>
  );
}
