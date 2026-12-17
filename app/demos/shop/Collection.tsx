"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { money } from "@/lib/plans";

const products = [
  {
    name: "Hand-poured soy candle",
    price: 18,
    photo: "candle",
    detail:
      "An amber glass vessel with a soft cedar and orange blossom scent. 8 oz.",
  },
  {
    name: "Stoneware mug",
    price: 26,
    photo: "mug",
    detail:
      "A speckled glaze and a wide handle. Each hand-thrown mug holds about 12 oz.",
  },
  {
    name: "Local wildflower honey",
    price: 12,
    photo: "honey",
    detail:
      "Golden wildflower honey from a small apiary in the foothills. 8 oz.",
  },
  {
    name: "Linen tea towels",
    price: 22,
    photo: "linen",
    detail:
      "Two washed linen towels with sage stripes. A little softer after every wash.",
  },
  {
    name: "Small-batch coffee",
    price: 16,
    photo: "coffee",
    detail:
      "A 12 oz bag of whole beans, roasted medium with hints of chocolate and walnut.",
  },
  {
    name: "Cedar & sage soap",
    price: 9,
    photo: "soap",
    detail:
      "A small-batch bar with a clean herbal scent and a pinch of finely ground botanicals.",
  },
];
export default function Collection() {
  const [bag, setBag] = useState(products.map(() => 0));
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const count = bag.reduce((a, b) => a + b, 0);
  const total = bag.reduce((v, n, i) => v + n * products[i].price, 0);
  function adjust(i: number, n: number) {
    setBag((prev) => prev.map((v, j) => (i === j ? Math.max(0, v + n) : v)));
  }
  function show(i: number | null) {
    setSelected(i);
    setDone(false);
    dialog.current?.showModal();
  }
  const item = selected === null ? null : products[selected];
  return (
    <section id="shop" className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-3xl font-extrabold">New this month</h2>
        <button
          className="demo-action shrink-0 rounded-full px-5 py-3 font-bold"
          onClick={() => show(null)}
        >
          Bag ({count})
        </button>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
        {products.map((p, i) => (
          <article key={p.photo} className="flex flex-col">
            <button className="group text-left" onClick={() => show(i)}>
              <Image
                src={"/demos/" + p.photo + ".webp"}
                width={412}
                height={412}
                alt={p.name}
                className="mb-3 w-full rounded-2xl transition-transform group-hover:scale-[1.02]"
              />
              <span className="flex flex-wrap justify-between gap-1 font-extrabold">
                <span>{p.name}</span>
                {money.format(p.price)}
              </span>
            </button>
            <button
              className="mt-auto pt-3 text-left text-sm font-bold underline underline-offset-4"
              onClick={() => {
                adjust(i, 1);
                show(null);
              }}
            >
              Add to bag +
            </button>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={item?.name ?? "Shopping bag"}
        className="rounded-2xl bg-[#faf9f6] p-6 text-[#23372b]"
      >
        <button
          onClick={() => dialog.current?.close()}
          className="mb-4 block ml-auto font-bold"
        >
          Close ×
        </button>
        {item && selected !== null ? (
          <>
            <Image
              src={"/demos/" + item.photo + ".webp"}
              width={412}
              height={412}
              alt={item.name}
              className="mb-4 aspect-[4/3] w-full rounded-xl object-cover"
            />
            <h3 className="text-xl font-bold">
              {item.name} · {money.format(item.price)}
            </h3>
            <p className="my-4">{item.detail}</p>
            <button
              className="demo-action rounded-full px-5 py-3 font-bold"
              onClick={() => {
                adjust(selected, 1);
                setSelected(null);
              }}
            >
              Add to bag
            </button>
          </>
        ) : (
          <>
            <h3 className="mb-5 text-2xl font-bold" aria-live="polite">
              Your bag ({count})
            </h3>
            {bag.map(
              (n, i) =>
                n > 0 && (
                  <div
                    key={i}
                    className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-3"
                  >
                    <span>
                      {products[i].name} · {money.format(products[i].price * n)}
                    </span>
                    <div>
                      <button
                        className="size-10 rounded-full border"
                        aria-label={"Remove one " + products[i].name}
                        onClick={() => adjust(i, -1)}
                      >
                        −
                      </button>
                      <span className="px-3">{n}</span>
                      <button
                        className="size-10 rounded-full border"
                        aria-label={"Add one " + products[i].name}
                        onClick={() => adjust(i, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ),
            )}
            {count > 0 ? (
              <>
                <p className="text-lg font-bold">
                  Subtotal {money.format(total)}
                </p>
                <p className="my-3">
                  Demo checkout only. No payment or order will be processed.
                </p>
                <button
                  className="demo-action rounded-full px-5 py-3 font-bold"
                  onClick={() => {
                    setDone(true);
                    setBag(bag.map(() => 0));
                  }}
                >
                  Simulate pickup order
                </button>
              </>
            ) : (
              <p role="status">
                {done
                  ? "Demo complete. No order was placed."
                  : "Your bag is empty."}
              </p>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}
