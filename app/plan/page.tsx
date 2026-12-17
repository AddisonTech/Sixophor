import Link from "next/link";
import Footer from "@/components/Footer";
import Wordmark from "@/components/Wordmark";
import Planner from "./Planner";
import { plans, type Plan } from "@/lib/plans";

export const metadata = {
  title: "Website Cost & Automation ROI Calculator | Sixophor",
  openGraph: {
    title: "Sixophor Project Planner",
    description:
      "Estimate a website budget, calculate automation payback and save your brief.",
    url: "/plan",
  },
  description:
    "Estimate your website budget or calculate automation payback based on labor, hours saved and upkeep. Download a free project brief.",
  alternates: { canonical: "/plan" },
};
export default async function PlanPage({
  searchParams,
}: {
  searchParams: Promise<{ design?: string; color?: string }>;
}) {
  const { design, color } = await searchParams;
  const selected =
    typeof design === "string" && Object.hasOwn(plans, design)
      ? (design as Plan)
      : "site";
  const accent =
    typeof color === "string" && /^[a-f0-9]{6}$/i.test(color)
      ? "#" + color
      : "";
  return (
    <>
      <header className="border-b border-edge">
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-5">
          <Link href="/" aria-label="Sixophor home">
            <Wordmark />
          </Link>
          <Link href="/#work" className="text-sm text-accent">
            Explore our work ↗
          </Link>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14">
        <p className="kicker">Project planner</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          What would you like to build?
        </h1>
        <p className="my-5 max-w-xl text-muted">
          Pick a starting point and take the brief with you. No email needed
          unless you want to talk it over.
        </p>
        <Planner initial={selected} accent={accent} />
      </main>
      <Footer />
    </>
  );
}
