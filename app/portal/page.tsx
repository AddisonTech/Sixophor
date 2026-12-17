import Link from "next/link";
import Footer from "@/components/Footer";
import Wordmark from "@/components/Wordmark";
import Portal from "./Portal";
export const metadata = {
  title: "Client portal | Sixophor Software",
  robots: { index: false, follow: false },
  alternates: { canonical: "/portal" },
};
export default function Page() {
  return (
    <>
      <header className="mx-auto w-full max-w-4xl p-6">
        <Link href="/" aria-label="Sixophor home">
          <Wordmark />
        </Link>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-14">
        <p className="kicker">Client portal</p>
        <h1 className="my-5 text-4xl font-bold tracking-tight">Your project</h1>
        <Portal />
      </main>
      <Footer />
    </>
  );
}
