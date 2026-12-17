import Hero604 from "./Hero604";
import BookCallButton from "./BookCallButton";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:py-24"
    >
      <div>
        <p className="kicker">Family-run studio · Upstate South Carolina</p>
        <h1 className="my-6 text-[clamp(2.65rem,5.35vw,4.75rem)] leading-[1.03] font-bold tracking-[-0.055em] text-balance">
          Software that works{" "}
          <span className="text-accent">as hard as you do.</span>
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted">
          We build websites that bring in work, dashboards that show where it
          stands, and tools that take repetitive tasks off your plate.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a className="studio-primary" href="#contact">
            Start a Project
          </a>
          <a className="studio-outline" href="#work">
            Explore Our Work
          </a>
          <BookCallButton
            label="Book a call"
            className="px-2 py-3 text-sm font-semibold hover:text-accent"
          />
        </div>
        <p className="mt-4 text-sm text-muted">
          Free first call. We reply within one business day.
        </p>
      </div>
      <a
        href="#about"
        className="group relative mx-auto flex w-full max-w-[28rem] flex-col items-center"
        aria-label="Why 604? Read our story"
      >
        <div className="pointer-events-none flex aspect-[2/1] w-full items-center overflow-hidden">
          <Hero604 />
        </div>
        <span className="mt-3 font-mono text-xs text-muted group-hover:text-accent">
          604 &nbsp; / &nbsp; Where our name came from ↘
        </span>
      </a>
    </section>
  );
}
