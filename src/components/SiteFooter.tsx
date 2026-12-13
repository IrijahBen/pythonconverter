import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/lib/nav";
import { Brand } from "@/components/Brand";
import { CtaBanner } from "@/components/CtaBanner";

const columns = [
  { title: "Tools", links: tools },
  {
    title: "Guides",
    links: [
      { href: "/how-to-convert-jupyter-notebook-to-pdf", label: "How to convert a notebook to PDF" },
      { href: "/how-to-convert-jupyter-notebook-to-pdf#fix-nbconvert-pdf-errors", label: "Fix nbconvert PDF errors" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/privacy", label: "Privacy details" },
      { href: "/embed", label: "Embed the converter" },
      { href: site.repo, label: "Source on GitHub" },
      { href: `${site.repo}/blob/master/LICENSE`, label: "MIT licence" },
      { href: `${site.repo}/issues`, label: "Report a problem" },
      { href: `mailto:${site.email}`, label: site.email },
    ],
  },
];

export function SiteFooter() {
  return (
    <>
    <CtaBanner />
    <footer className="print-hide mt-16 bg-navy text-[#aab6e8]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="PythonConverter home"><Brand light /></Link>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-[#aab6e8]">
            Your gateway to Python file conversion. Notebooks, scripts and exports, handled locally in your browser with no account or installation.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-[14px] font-semibold text-white">{column.title}</p>
            <ul className="mt-3 space-y-2 text-[14px] text-[#aab6e8]">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-[13px] text-[#8795cf]">
          © {new Date().getFullYear()} PythonConverter · An independent open-source project.
          Not affiliated with Project Jupyter or Google Colab.
        </p>
      </div>
    </footer>
    </>
  );
}
