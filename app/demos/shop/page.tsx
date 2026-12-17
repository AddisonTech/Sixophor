import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Image from "next/image";
import Collection from "./Collection";
import DemoShell, { DemoName } from "@/components/DemoBadge";
import Newsletter from "./Newsletter";

const nunito = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Juniper & Pine Goods | Demo site by Sixophor Software",
  description:
    "A demo retail shop website built by Sixophor Software. Juniper & Pine Goods is a fictional business.",
  robots: { index: false, follow: false },
};

export default function ShopDemo() {
  return (
    <DemoShell demo="shop">
      <div
        className={`${nunito.className} min-h-screen bg-[#eef1ea] text-[#23372b]`}
      >
        <header>
          <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
            <span className="text-2xl font-extrabold tracking-tight">
              <DemoName>
                Juniper <span className="text-[#b96a4b]">&amp;</span> Pine
              </DemoName>
            </span>
            <div className="flex items-center gap-6 text-sm font-semibold">
              <a href="#shop" className="hidden hover:text-[#b96a4b] sm:block">
                Shop
              </a>
              <a href="#story" className="hidden hover:text-[#b96a4b] sm:block">
                Our story
              </a>
              <a
                href="#visit"
                className="demo-action rounded-full whitespace-nowrap px-5 py-2.5 transition-opacity hover:opacity-90"
              >
                Visit us
              </a>
            </div>
          </nav>
        </header>

        <section className="mx-auto max-w-6xl px-5 pb-4 pt-6">
          <div className="grid items-center overflow-hidden rounded-3xl demo-action md:grid-cols-2">
            <div className="p-7 lg:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.25em] opacity-90">
                A small goods shop
              </p>
              <h1 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">
                Small batches. Thoughtful gifts.
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-lg opacity-90">
                Candles, ceramics, pantry goods, and gifts from small makers.
                Made close to home, ready for pickup.
              </p>
              <a
                href="#shop"
                className="mt-9 inline-flex min-h-12 items-center rounded-full bg-[#faf6ef] px-8 font-bold text-[#23372b] transition-opacity hover:opacity-90"
              >
                See what&apos;s in
              </a>
            </div>
            <Image
              priority
              src="/demos/shop.webp"
              sizes="(min-width: 900px) 45vw, 100vw"
              className="h-full w-full object-cover"
              width={621}
              height={621}
              alt="Locally made stoneware and linens on display"
            />
          </div>
        </section>

        <Collection />
        <section id="story" className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid items-center gap-10 rounded-3xl bg-white p-8 sm:grid-cols-2 sm:p-12">
            <div>
              <h2 className="text-3xl font-extrabold">Our story</h2>
              <p className="mt-4 leading-relaxed text-[#23372b]/70">
                We opened Juniper &amp; Pine because we kept driving an hour to
                find gifts that didn&apos;t come from a warehouse. Everything on
                our shelves is picked by hand, most of it made within a few
                hours of the shop.
              </p>
              <p className="mt-4 leading-relaxed text-[#23372b]/70">
                Come in, smell the candles, pick up the mugs. That&apos;s what
                they&apos;re for.
              </p>
            </div>
            <div id="visit" className="rounded-2xl bg-[#eef1ea] p-8">
              <h3 className="text-xl font-extrabold">Visit us</h3>
              <p className="mt-3 leading-relaxed text-[#23372b]/70">
                18 Depot Street
                <br />
                Wednesday to Saturday, 10 am to 6 pm
                <br />
                Sunday, noon to 4 pm
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-2xl font-extrabold">
              First dibs on new arrivals
            </h2>
            <p className="max-w-md text-[#23372b]/70">
              Try the newsletter signup with a sample email address.
            </p>
            <Newsletter />
          </div>
        </section>

        <footer className="border-t border-[#23372b]/10 py-10 text-center text-sm text-[#23372b]/50">
          Juniper &amp; Pine Goods is a fictional shop. This page is a demo
          build.
        </footer>
      </div>
    </DemoShell>
  );
}
