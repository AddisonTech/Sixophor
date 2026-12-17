"use client";
import Link from "next/link";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Image from "next/image";
import { plans, type Demo } from "@/lib/plans";

const Brand = createContext({ logo: "", name: "" });
export function DemoName({ children }: { children: ReactNode }) {
  const { logo, name } = useContext(Brand);
  return (
    <span className="flex min-w-0 items-center gap-2">
      {logo && (
        <Image
          src={logo}
          alt=""
          width={42}
          height={42}
          unoptimized
          className="size-10 shrink-0 rounded bg-white object-contain p-1"
        />
      )}
      <span className="line-clamp-2">{name || children}</span>
    </span>
  );
}

function foreground(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) =>
      c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
    );
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.179 ? "#000000" : "#ffffff";
}

export default function DemoShell({
  demo,
  children,
}: {
  demo: Demo;
  children: ReactNode;
}) {
  const [color, setColor] = useState(plans[demo].color);
  const [name, setName] = useState("");
  const [logo, setLogo] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const reader = useRef<FileReader | null>(null);
  function preview(file?: File) {
    reader.current?.abort();
    setLogo("");
    setError("");
    if (!file) return;
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 2 * 1024 * 1024
    ) {
      setError("Choose a PNG, JPG or WebP up to 2 MB.");
      return;
    }
    const next = new FileReader();
    reader.current = next;
    next.onload = () => setLogo(String(next.result));
    next.onerror = () => setError("This image could not be opened.");
    next.readAsDataURL(file);
  }
  return (
    <Brand.Provider value={{ name: name.trim(), logo }}>
      <div
        className="demo-site"
        style={
          {
            "--brand": color,
            "--on-light":
              foreground(color) === "#000000"
                ? "color-mix(in srgb, var(--brand), black 55%)"
                : color,
            "--on-dark":
              foreground(color) === "#ffffff"
                ? "color-mix(in srgb, var(--brand), white 65%)"
                : color,
            "--on-brand": foreground(color),
          } as CSSProperties
        }
      >
        {children}
      </div>
      <aside
        aria-label="Demo options"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-edge bg-ink text-fg shadow-xl"
      >
        {open && (
          <div
            className="mx-auto max-h-[56dvh] max-w-5xl overflow-auto p-4"
            id="brand-panel"
          >
            <div className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto_auto]">
              <label className="studio-label">
                Business name
                <input
                  className="field"
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={plans[demo].demo}
                />
              </label>
              <label className="studio-label">
                Your logo
                <input
                  type="file"
                  className="field text-sm"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => preview(e.target.files?.[0])}
                />
              </label>
              <label className="studio-label">
                Accent
                <input
                  type="color"
                  className="mt-1 block h-11 w-24 cursor-pointer"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
              </label>
              <button
                className="studio-outline"
                onClick={() => {
                  preview();
                  setName("");
                  setColor(plans[demo].color);
                  setOpen(false);
                }}
              >
                Reset
              </button>
            </div>
            <p className="mt-2 text-xs text-muted">
              Preview only. Your name and logo stay in this tab. Only the design
              and color carry into your brief.
            </p>
            {error && <p role="alert">{error}</p>}
          </div>
        )}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 p-3">
          <Link href="/#work" className="text-sm text-muted hover:text-white">
            ← <span className="hidden sm:inline">Sixophor </span>Demos
          </Link>
          <div className="flex gap-2">
            <button
              className="studio-outline px-2 text-xs sm:px-4 sm:text-sm"
              aria-expanded={open}
              onClick={() => {
                if (!open) window.scrollTo({ top: 0 });
                setOpen(!open);
              }}
            >
              {open ? "Done" : "Try your brand"}
            </button>
            <Link
              className="studio-primary px-2 text-xs sm:px-4 sm:text-sm"
              href={"/plan?design=" + demo + "&color=" + color.slice(1)}
            >
              Build<span className="hidden sm:inline">&nbsp;something</span>
              &nbsp;like this →
            </Link>
          </div>
        </div>
      </aside>
    </Brand.Provider>
  );
}
