import Link from "next/link";
import { Brand } from "@/components/Brand";
import { ToolsMenu } from "@/components/ToolsMenu";

const nav = [
  { href: "/how-to-convert-jupyter-notebook-to-pdf", label: "How to" },
  { href: "/how-to-convert-jupyter-notebook-to-pdf#fix-nbconvert-pdf-errors", label: "Fix errors" },
  { href: "/embed", label: "Embed" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="print-hide sticky top-0 z-40 border-b border-line-soft bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5">
        <Link href="/" aria-label="PythonConverter home" className="flex shrink-0 items-center">
          <Brand />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 text-[14px] font-medium text-ink-soft md:flex">
          <ToolsMenu className="" />
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <nav aria-label="Mobile navigation" className="flex items-center text-[14px] font-medium text-ink md:hidden">
            <ToolsMenu className="[&>div]:right-0 [&>div]:left-auto" />
          </nav>
          <Link href="/#convert" className="btn !px-5 !py-2 text-[13px]">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
