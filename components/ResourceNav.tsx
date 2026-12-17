import Link from "next/link";
import Wordmark from "./Wordmark";

export default function ResourceNav() {
  return (
    <header className="border-b border-edge">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" aria-label="Sixophor home">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/resources"
            className="hidden text-sm text-muted hover:text-accent sm:block"
          >
            Services &amp; guides
          </Link>
          <Link href="/#contact" className="studio-primary">
            Start a project
          </Link>
        </div>
      </nav>
    </header>
  );
}
