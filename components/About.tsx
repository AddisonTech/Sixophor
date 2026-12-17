import Image from "next/image";
import SectionHeading from "./SectionHeading";
import addisonPhoto from "@/public/addison.jpg";

export default function About() {
  return (
    <section id="about" className="w-full bg-band">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading eyebrow="// about" title="Meet the Smiths" />

        <div className="grid gap-8 md:grid-cols-[280px_1fr] md:items-start md:gap-12">
          <div className="w-full max-w-[280px] overflow-hidden rounded-lg border border-edge bg-panel">
            <Image
              src={addisonPhoto}
              alt="Addison Smith, founder of Sixophor Software"
              className="h-auto w-full"
              sizes="(min-width: 768px) 280px, 100vw"
              placeholder="blur"
              priority={false}
            />
          </div>

          <div className="max-w-2xl space-y-5 leading-relaxed text-muted">
            <p className="text-xl text-fg">
              Sixophor is pronounced “six-oh-four.” It’s the number on my
              grandfather’s house.
            </p>
            <p>
              When something broke, Pop and I would sit down, think it through
              and try a fix. If it didn’t work, we’d pull up a chair and start
              again. That’s how I learned to solve problems.
            </p>
            <p>
              I’m Addison Smith, founder of Sixophor Software and a Controls
              Manager at STACK Infrastructure. Before joining STACK, I built and
              tested automation systems at Daedalus Industrial and developed
              software at Mantis Innovation to help data center operators
              monitor their electrical systems.
            </p>
            <p>
              That experience shapes how I build software at Sixophor. I start
              by learning how your team works, test the software against your
              day-to-day tasks, and provide clear documentation so you can use
              and maintain it after launch.
            </p>
            <p>
              My wife Karrie directs marketing, and I design and build the
              software. You work directly with us from the first conversation
              through launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
