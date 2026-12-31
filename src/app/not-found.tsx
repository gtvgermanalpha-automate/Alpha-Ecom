import { AlphaMark } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="on-dark flex min-h-dvh flex-col bg-ink text-white">
      <div className="wrap pt-6"><AlphaMark className="h-8 w-auto text-order" /></div>
      <div className="wrap my-auto grid items-center gap-x-16 gap-y-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="t-d1">This page is out of stock</h1>
          <p className="t-lead mt-6 max-w-[42ch] text-body-dark">The address may have changed or never existed. Everything else is still here.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"><ButtonLink href="/">Go to the home page</ButtonLink><a href="/contact" className="wire">Contact us</a></div>
        </div>
        <svg viewBox="0 0 520 220" className="w-full lg:col-span-6" fill="none" aria-hidden>
          <path d="M10 110H150L190 70H232" stroke="var(--sky)" strokeWidth="6" strokeLinecap="round" /><path d="M290 150H330L370 110H510" stroke="var(--ink-line)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="232" cy="70" r="13" fill="var(--order)" /><circle cx="290" cy="150" r="13" stroke="var(--ink-line)" strokeWidth="6" />
        </svg>
      </div>
    </main>
  );
}
