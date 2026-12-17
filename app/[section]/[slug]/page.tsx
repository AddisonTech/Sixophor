import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ResourceNav from "@/components/ResourceNav";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { entries, labels, categories, pathFor } from "@/lib/field-notes";

export const dynamicParams = false;
export const generateStaticParams = () =>
  entries.map(({ section, slug }) => ({ section, slug }));
type Props = { params: Promise<{ section: string; slug: string }> };
async function getEntry({ params }: Props) {
  const { section, slug } = await params;
  return (
    entries.find((e) => e.slug === slug && e.section === section) ?? notFound()
  );
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await getEntry(props);
  const title = entry.title + " | Sixophor";
  const description = entry.description;
  const url = pathFor(entry);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description,
      type: entry.section === "services" ? "website" : "article",
      siteName: SITE_NAME,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
export default async function EntryPage(props: Props) {
  const entry = await getEntry(props);
  const { title, description, section, lead, sections, action, related, plan } =
    entry;
  const url = SITE_URL + pathFor(entry);
  const service = section === "services";
  const publisher = {
    "@type": "Organization",
    "@id": SITE_URL + "/#studio",
    name: SITE_NAME,
    url: SITE_URL,
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", SITE_URL],
          ["Services and guides", SITE_URL + "/resources"],
          [title, url],
        ].map(([name, item], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item,
        })),
      },
      {
        url,
        name: title,
        description,
        ...(service
          ? {
              "@type": "Service",
              serviceType: title,
              provider: publisher,
              areaServed: entry.area ?? "United States",
            }
          : {
              "@type": "Article",
              headline: title,
              author: {
                "@type": "Person",
                name: "Addison Smith",
                url: SITE_URL + "/#about",
              },
              publisher,
              mainEntityOfPage: url,
            }),
      },
    ],
  };
  const [label, href] = action;
  return (
    <>
      <ResourceNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-3 text-sm text-muted"
        >
          <Link href="/" className="hover:text-accent">
            Home
          </Link>{" "}
          /{" "}
          <Link href={"/resources#" + section} className="hover:text-accent">
            {categories[section]}
          </Link>
        </nav>
        <article>
          <header className="mt-7 max-w-4xl">
            <h1 className="text-4xl leading-[1.09] font-bold tracking-tight text-balance sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
              {lead}
            </p>
            {!service && (
              <p className="mt-4 text-sm text-muted">
                By{" "}
                <Link href="/#about" className="text-accent">
                  Addison Smith
                </Link>{" "}
                ·{" "}
                {section === "labs" ? "Portfolio case study" : "Planning guide"}
              </p>
            )}
          </header>
          <div className="mt-10 grid items-start gap-10 border-t border-edge pt-9 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            <div className="space-y-9">
              {sections.map(([heading, copy]) => (
                <section key={heading}>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {heading}
                  </h2>
                  <p className="mt-3 text-lg leading-8 text-muted">{copy}</p>
                </section>
              ))}
              {entry.slug === "hyperbolic" && (
                <a
                  className="inline-block text-accent"
                  href="https://github.com/AddisonTech/Hyperbolic/blob/v0.18.0/docs/DATAHALL.md"
                >
                  Read the experiment notes ↗
                </a>
              )}
              {entry.slug === "power-dashboard" && (
                <a
                  className="inline-block text-accent"
                  href="https://github.com/AddisonTech/power-dashboard"
                >
                  Explore the source code ↗
                </a>
              )}
            </div>
            <aside className="studio-panel space-y-5 lg:sticky lg:top-6">
              <p className="kicker">
                {section === "labs"
                  ? "Explore the project"
                  : "Plan your project"}
              </p>
              {href.startsWith("https:") ? (
                <a href={href} className="studio-primary w-full text-center">
                  {label} ↗
                </a>
              ) : (
                <Link href={href} className="studio-primary w-full text-center">
                  {label} →
                </Link>
              )}
              {!href.startsWith("/plan") && (
                <Link
                  className="block text-sm font-semibold text-accent"
                  href={"/plan?design=" + plan}
                >
                  Build a project brief →
                </Link>
              )}
              <h2 className="border-t border-edge pt-5 font-semibold">
                Related reading
              </h2>
              {related.map((link) => (
                <Link
                  className="block text-sm leading-relaxed text-muted hover:text-accent"
                  href={link}
                  key={link}
                >
                  {labels[link]} →
                </Link>
              ))}
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
