import Link from "next/link";
import SectionHeading from "./SectionHeading";
import GlowCard from "./GlowCard";
import ExampleButton from "./ExampleButton";
import { services } from "@/lib/services";
import {
  IconSite,
  IconUI,
  IconAI,
  IconBrand,
  IconSEO,
  IconHost,
  IconDash,
} from "./icons";

const icons = [
  IconSite,
  IconUI,
  IconAI,
  IconBrand,
  IconSEO,
  IconHost,
  IconDash,
];

export default function Services() {
  const [featured, ...rest] = services;
  const [FeaturedIcon, ...restIcons] = icons;

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="// services"
        title="Services"
        lead="Web design and custom software for Upstate South Carolina and remote teams. If your project spans multiple services, we scope it as a single job."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <GlowCard className="flex flex-col rounded-lg border border-accent/40 bg-panel p-6 sm:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <FeaturedIcon className="h-7 w-7 text-accent" />
            <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
              Most popular
            </span>
          </div>
          <h3 className="mt-3 text-lg font-semibold">{featured.title}</h3>
          <p className="mt-2 flex-1 leading-relaxed text-muted">
            {featured.description}
          </p>
          <p className="mt-4 text-lg font-bold text-accent">
            {featured.pricing}
          </p>
          <Link href="/plan" className="mt-3 text-sm font-semibold text-accent">
            Estimate a project →
          </Link>
          {featured.example && (
            <ExampleButton
              src={featured.example.src}
              alt={featured.example.alt}
              caption={featured.example.caption}
              liveUrl={featured.example.liveUrl}
              width={featured.example.width}
              height={featured.example.height}
            />
          )}
        </GlowCard>

        {rest.map((service, i) => {
          const Icon = restIcons[i];
          return (
            <GlowCard
              key={service.title}
              className="flex flex-col rounded-lg border border-edge bg-panel p-6"
            >
              <Icon className="h-6 w-6 text-accent" />
              <h3 className="mt-3 text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <p className="mt-4 text-sm font-semibold text-accent">
                {service.pricing}
              </p>
              {service.pricingNote && (
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {service.pricingNote}
                </p>
              )}
              {service.title === "Dashboards and data visualization" && (
                <a
                  href="#labs"
                  className="mt-3 text-sm font-semibold text-accent"
                >
                  Explore Sixophor Labs ↑
                </a>
              )}
              {service.example && (
                <ExampleButton
                  src={service.example.src}
                  alt={service.example.alt}
                  caption={service.example.caption}
                  liveUrl={service.example.liveUrl}
                  width={service.example.width}
                  height={service.example.height}
                />
              )}
            </GlowCard>
          );
        })}

        <GlowCard className="rounded-lg border border-accent/40 bg-accent/5 sm:col-span-2 lg:col-span-1">
          <a
            href="#contact"
            className="flex h-full flex-col justify-center p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">
              Founding clients
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Sixophor is just getting started, so my first three projects come
              at founding pricing. In return, I&apos;ll ask for honest feedback
              and the OK to feature the finished work. You get a better rate,
              plus my full attention while the roster is still small.
            </p>
            <span className="mt-4 text-sm font-semibold text-accent">
              Claim a founding spot →
            </span>
          </a>
        </GlowCard>
      </div>
      <nav
        aria-label="Service details"
        className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-accent"
      >
        <Link href="/services/greenville-sc-web-design">
          Greenville web design
        </Link>
        <Link href="/services/anderson-sc-web-design">
          Anderson contractor websites
        </Link>
        <Link href="/services/custom-software">Custom software</Link>
        <Link href="/services/workflow-automation">Workflow automation</Link>
        <Link href="/resources">All services and guides →</Link>
      </nav>
    </section>
  );
}
