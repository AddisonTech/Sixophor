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
              I’m Addison Smith. I lead controls work at STACK Infrastructure.
              On the factory floor at Daedalus Industrial I learned how much
              depends on testing a system and leaving clear instructions for the
              next person. I bring those habits to every Sixophor project.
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
