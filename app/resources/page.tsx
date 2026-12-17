import Link from "next/link";
import ResourceNav from "@/components/ResourceNav";
import Footer from "@/components/Footer";
import { categories, entries, pathFor } from "@/lib/field-notes";

const title = "Services, case studies and guides | Sixophor Software";
const description =
  "Explore Upstate South Carolina web design, custom dashboards and automation services. See working projects and guides to pricing and payback.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/resources" },
  openGraph: { title, description, url: "/resources" },
  twitter: { card: "summary_large_image", title, description },
};
export default function Resources() {
  return (
    <>
      <ResourceNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:py-20">
        <p className="kicker">Sixophor Software</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          Services, case studies <span className="text-accent">and guides</span>
        </h1>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-3">
          {Object.entries(categories).map(([key, name]) => (
            <a key={key} className="studio-outline" href={"#" + key}>
              {name} ↓
            </a>
          ))}
        </nav>
        {Object.entries(categories).map(([key, name]) => (
          <section className="mt-14" id={key} key={key}>
            <h2 className="mb-5 text-2xl font-bold">{name}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {entries
                .filter((e) => e.section === key)
                .map((e) => (
                  <Link
                    key={e.slug}
                    className="studio-panel group hover:border-accent"
                    href={pathFor(e)}
                    prefetch={false}
                  >
                    <h3 className="text-lg font-semibold group-hover:text-accent">
                      {e.title}{" "}
                      <span aria-hidden="true" className="text-accent">
                        →
                      </span>
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">
                      {e.description}
                    </p>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
