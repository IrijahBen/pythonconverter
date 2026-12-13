import Link from "next/link";
import type { Metadata } from "next";
import { Converter } from "@/components/Converter";
import { site } from "@/lib/site";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  /* "converter" is its own query (ipynb to pdf converter) and every competing page carries
     it in the title; the H1 keeps the plain phrase people actually type. */
  title: "PythonConverter — convert Python notebooks and scripts, free, in your browser",
  description:
    "Convert .ipynb Jupyter notebooks to PDF in your browser. Keeps Markdown, code highlighting, LaTeX math, plots and tables. No upload, no account, no LaTeX.",
  alternates: { canonical: "/" },
};

const keeps = [
  { title: "Markdown", body: "Headings, lists, tables, images.", icon: "markdown" },
  { title: "Code", body: "Highlighted, in Python, R, Julia and more.", icon: "code" },
  { title: "Math", body: "LaTeX equations, rendered properly.", icon: "math" },
  { title: "Plots", body: "Charts, DataFrames, printed output.", icon: "plots" },
] as const;

const badges = [
  { label: "Processed on your device", icon: "shield" },
  { label: "Free, no sign-up", icon: "user" },
  { label: "Open source", icon: "code" },
] as const;

const steps = [
  {
    title: "Pick your file",
    body: "Choose a notebook, or drop it on the page. It works with notebooks saved from Jupyter, JupyterLab, Colab, Kaggle and VS Code.",
  },
  {
    title: "Check it",
    body: "Preview the text, code and saved outputs. Hide the code if you only want the write-up, then check pagination in the print preview.",
  },
  {
    title: "Save as PDF",
    body: "Your browser writes the file. Pick the paper size and margins in the print dialog.",
  },
];

const methods = [
  {
    name: "This converter",
    install: "Nothing",
    hideCode: "One switch",
    offline: "After first conversion loads",
    failure: "Wide tables, interactive outputs",
  },
  {
    name: "Jupyter menu (PDF via LaTeX)",
    install: "TeX distribution, ~2 GB",
    hideCode: "No",
    offline: "Yes",
    failure: "500 error, xelatex not found",
  },
  {
    name: "nbconvert --to pdf",
    install: "nbconvert, Pandoc, XeLaTeX",
    hideCode: "--no-input flag",
    offline: "Yes",
    failure: "Missing TeX packages, wide tables",
  },
  {
    name: "nbconvert --to webpdf",
    install: "nbconvert + a Chromium download",
    hideCode: "--no-input flag",
    offline: "After first run",
    failure: "Chromium download blocked",
  },
  {
    name: "VS Code export",
    install: "Same as nbconvert",
    hideCode: "No",
    offline: "Yes",
    failure: "Export failed, see Jupyter output",
  },
];

const sources = [
  {
    title: "Google Colab",
    body: "File → Download → Download .ipynb. Then drop that file here. Colab's own Print gives you a PDF of the browser window, with the sidebar in it.",
    href: "/colab-to-pdf",
    link: "Colab to PDF, step by step",
  },
  {
    title: "VS Code",
    body: "The notebook you are editing already is an .ipynb on disk. Drop it here when Export → PDF fails on the LaTeX step.",
  },
  {
    title: "Kaggle",
    body: "File → Download Notebook. Kaggle has no PDF export at all, so this is the whole route.",
  },
];

const faqs = [
  {
    q: "Is my notebook uploaded?",
    a: "The converter reads your local file in your browser and does not upload it to a conversion server. External images in a notebook can make network requests, and this website loads Google AdSense. See Privacy details for the full explanation.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. No Python, no LaTeX, no account. Just the browser you are already using.",
  },
  {
    q: "How do I convert ipynb to PDF without LaTeX?",
    a: "Use this page. The notebook is rendered as HTML by JavaScript and the PDF is written by your browser's print engine, so no TeX distribution is involved at any point. The other LaTeX-free route is nbconvert's webpdf exporter, which needs Python and a Chromium download.",
  },
  {
    q: "Can I leave the code out?",
    a: "Yes. Turn off the Code switch and the PDF shows only your text and results. This is the equivalent of nbconvert's --no-input, without the command line.",
  },
  {
    q: "Does it work with Google Colab notebooks?",
    a: "Yes. Download the notebook from Colab with File → Download → .ipynb, then open it here. Colab saves standard nbformat 4 files, and outputs that were run in Colab are included.",
  },
  {
    q: "Why does Save as PDF open a print dialog?",
    a: "Because the browser's print engine is the best PDF writer that exists without a server. Choose Save as PDF as the destination; the file is written straight to disk with real, selectable text.",
  },
  {
    q: "Can I get HTML or a .py script instead of a PDF?",
    a: "Yes. The ipynb to HTML page uses the same renderer and writes a single .html file with the styles inside. The ipynb to PY page writes the code cells out as a script, with magics commented out so it runs.",
  },
  {
    q: "Can I still select text in the PDF?",
    a: "Yes. It is real text, so you can copy and search it — not a picture of a page.",
  },
  {
    q: "Can I change the paper size or margins?",
    a: "Yes. A4 or Letter, portrait or landscape, and the margins are all set in the print dialog, the same place you choose Save as PDF.",
  },
  {
    q: "What about Plotly charts and widgets?",
    a: "Anything that needs JavaScript to draw itself cannot exist in a PDF, with this tool or any other. If the notebook saved a static image next to the widget, that image is used.",
  },
  {
    q: "Does it work offline?",
    a: "After opening a notebook once to load the conversion code, you can convert local files while keeping this tab open offline. External images and notebooks opened from a URL still need a connection.",
  },
  {
    q: "Is there a file size limit?",
    a: "Only your browser's memory. Notebooks with hundreds of embedded images are the slow case, since each image is base64 text inside the file.",
  },
  {
    q: "Is it free?",
    a: "Yes. No account, no watermark, no file limit. The conversion runs on your machine, so there is no cost to pass on. The code is open source under the MIT licence.",
  },
];

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "PythonConverter",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      url: site.url,
      description:
        "Free browser-based converter that turns Jupyter notebook .ipynb files into PDF without uploading them.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: "https://opensource.org/licenses/MIT",
      sameAs: site.repo,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  const stats = [
    { value: "6", label: "Converters" },
    { value: "0", label: "Files uploaded" },
    { value: "100%", label: "In your browser" },
  ];

  const why = [
    { title: "Lightning-fast conversion", body: "Notebooks are parsed and rendered on your device, so there is no queue and no waiting on a server.", icon: "bolt" },
    { title: "Private by design", body: "Your .ipynb and .py files are read locally. Nothing is sent to a conversion server.", icon: "shield" },
    { title: "Every Python format", body: "PDF, HTML, .py scripts and back again, plus an online notebook viewer.", icon: "code" },
    { title: "Math, plots and code", body: "LaTeX equations, matplotlib figures, DataFrames and highlighted code survive the trip.", icon: "math" },
    { title: "No install, no LaTeX", body: "No Python environment, nbconvert or TeX distribution. Open the page and go.", icon: "markdown" },
    { title: "Free and open source", body: "No account, watermark or file limit. MIT licensed and open to inspect.", icon: "user" },
  ] as const;

  const testimonials = [
    { quote: "nbconvert kept failing on LaTeX. I dropped the notebook here and had a clean PDF in seconds.", name: "Sample review", role: "Data analyst", initials: "DA" },
    { quote: "I hide the code cells and send the write-up to stakeholders. It takes one switch.", name: "Sample review", role: "ML engineer", initials: "ML" },
    { quote: "Turning a .py script into a notebook for my class used to be a chore. Now it is a drop.", name: "Sample review", role: "Python teacher", initials: "PT" },
  ];

  const tilePos = ["left-[6%] top-[22%] bg-[#3776ab]", "right-[8%] top-[16%] bg-[#f37626]", "left-[16%] bottom-[10%] bg-[#10b981]", "right-[15%] bottom-[14%] bg-[#7c3aed]"];
  const tileText = [".py", "ipynb", "HTML", "PDF"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-5">
        {/* Hero */}
        <section className="print-hide relative pt-12 pb-10 text-center sm:pt-16">
          {tileText.map((t, i) => (
            <span key={t} className={`float-chip hidden lg:flex ${tilePos[i]}`}>{t}</span>
          ))}
          <span className="pill">Trusted by Python users everywhere</span>
          <h1 className="mx-auto mt-5 max-w-3xl text-[38px] leading-[1.1] font-semibold tracking-[-1.6px] text-ink sm:text-[58px] sm:tracking-[-2.2px]">
            Your Python Files, <br className="hidden sm:block" />
            Converted by <span className="text-brand">PythonConverter.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-ink-soft sm:text-[18px]">
            Turn Jupyter notebooks and Python scripts into PDF, HTML or .py files in seconds.
            Private, free and entirely in your browser.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <a href="#convert" className="btn">Convert a file</a>
            <Link href="/how-to-convert-jupyter-notebook-to-pdf" className="btn !bg-white !text-ink border border-line !shadow-none hover:!bg-brand-soft">How it works</Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-[1fr_1.15fr_1fr]">
            <div className="card !p-5">
              <p className="text-[12px] font-medium text-muted">Last conversion</p>
              <p className="mt-1 text-[22px] font-semibold text-ink">analysis.ipynb</p>
              <div className="mt-3 h-10 rounded-lg bg-brand-soft p-2">
                <svg viewBox="0 0 120 24" className="h-full w-full" aria-hidden="true"><path d="M0 18 L15 12 L30 15 L45 6 L60 10 L75 4 L90 9 L105 3 L120 7" fill="none" stroke="#10b981" strokeWidth="2" /></svg>
              </div>
              <p className="mt-2 text-[12px] font-medium text-emerald-600">12 cells · 3 plots</p>
            </div>
            <div className="card !p-5 shadow-[0_24px_50px_-20px_rgba(47,91,234,0.45)]">
              <p className="text-[12px] font-semibold text-ink">Convert</p>
              <div className="mt-3 space-y-2 font-mono text-[15px]">
                <div className="flex items-center justify-between rounded-lg bg-brand-soft px-3 py-2 text-ink"><span>notebook.ipynb</span><span className="text-[11px] text-muted">Input</span></div>
                <div className="flex items-center justify-between rounded-lg bg-brand-soft px-3 py-2 text-ink"><span>notebook.pdf</span><span className="text-[11px] text-muted">Output</span></div>
              </div>
              <a href="#convert" className="btn mt-4 w-full !py-2 text-[13px]">Convert</a>
            </div>
            <div className="card !p-5 text-center">
              <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-brand-soft text-brand"><Icon name="shield" size={22} /></span>
              <p className="mt-2 text-[22px] font-semibold text-ink">0 bytes</p>
              <p className="text-[12px] text-muted">uploaded to a server</p>
              <p className="mt-3 rounded-full bg-brand px-3 py-1.5 text-[12px] font-semibold text-white">Runs locally</p>
            </div>
          </div>
        </section>

        {/* Converter */}
        <section id="convert" className="print-area scroll-mt-24">
          <Converter />
        </section>

        <section aria-label="About this converter" className="print-hide mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-x-7 gap-y-3 text-[13px] text-muted">
          {badges.map((badge) => (
            <span key={badge.label} className="inline-flex items-center gap-2">
              <Icon name={badge.icon} size={18} />
              {badge.label === "Open source" ? (
                <a href={site.repo} className="hover:text-brand">{badge.label}</a>
              ) : (
                badge.label
              )}
            </span>
          ))}
        </section>

        {/* About */}
        <section className="print-hide mt-24 grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="pill">About</span>
            <h2 className="mt-4 text-[32px] font-semibold tracking-[-1px] text-ink sm:text-[40px]">
              Unlocking your Python notebooks.
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-soft">
              An <code className="font-mono text-[15px]">.ipynb</code> file is JSON: cells of Markdown and code plus
              the output they produced. PythonConverter renders all of it, in the same order, then hands
              you a file you can share, print or publish.
            </p>
            <div className="mt-8 flex gap-10">
              {stats.map((x) => (
                <div key={x.label}>
                  <p className="text-[28px] font-semibold text-ink">{x.value}</p>
                  <p className="text-[13px] text-muted">{x.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mx-auto h-[300px] w-full max-w-sm">
            <div className="absolute right-0 top-6 h-[210px] w-[88%] rotate-[8deg] rounded-2xl bg-gradient-to-br from-[#1b36a8] to-[#2f5bea] p-5 text-white shadow-xl">
              <p className="font-mono text-[12px] opacity-70">report.pdf</p>
            </div>
            <div className="absolute left-0 top-0 h-[230px] w-[88%] rotate-[-6deg] rounded-2xl bg-gradient-to-br from-[#2f5bea] to-[#4c7bff] p-5 text-white shadow-2xl">
              <p className="font-mono text-[12px] opacity-80">analysis.ipynb</p>
              <p className="mt-6 font-mono text-[15px] leading-7">
                <span className="text-[#bcd0ff]">import</span> pandas <span className="text-[#bcd0ff]">as</span> pd<br />
                df = pd.read_csv(<span className="text-[#bcd0ff]">&quot;data.csv&quot;</span>)<br />
                df.describe()
              </p>
              <p className="absolute bottom-4 right-5 text-[13px] font-semibold">Python 3</p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="print-hide navy-panel mt-24 px-6 py-14 text-center sm:px-12">
          <span className="inline-block rounded-full border border-white/25 px-4 py-1 text-[12px] font-semibold text-white">How it works</span>
          <h2 className="mt-4 text-[30px] font-semibold tracking-[-1px] text-white sm:text-[38px]">
            Your first conversion in 3 simple steps.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px]">We&rsquo;ve streamlined the process so you can get started without any hassle.</p>
          <ol className="mt-10 grid gap-5 text-left sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="navy-card">
                <span className="text-[34px] font-light text-white/40">0{index + 1}</span>
                <h3 className="mt-6 text-[20px] font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Why choose */}
        <section className="print-hide mt-24">
          <div className="grid items-end gap-4 md:grid-cols-2">
            <div>
              <span className="pill">Features</span>
              <h2 className="mt-4 text-[32px] font-semibold tracking-[-1px] text-ink sm:text-[40px]">
                Why Choose PythonConverter for your files?
              </h2>
            </div>
            <p className="text-[16px] leading-relaxed text-ink-soft">
              We&rsquo;ve removed the setup from notebook conversion, giving you the tools and the
              confidence to share your Python work in any format.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {why.map((item) => (
              <div key={item.title} className="card">
                <span className="card-icon"><Icon name={item.icon} size={26} /></span>
                <h3 className="mt-5 text-[19px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {keeps.map((item) => (
              <div key={item.title} className="card !p-5">
                <span className="card-icon !size-10"><Icon name={item.icon} size={22} /></span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="print-hide mt-24">
          <div className="text-center">
            <span className="pill">Compare</span>
            <h2 className="mt-4 text-[32px] font-semibold tracking-[-1px] text-ink sm:text-[40px]">
              Five ways to turn a notebook into a PDF
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
              LaTeX-based exports need a TeX installation; browser-based options use a print engine instead.
            </p>
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full min-w-[680px] text-left text-[15px]">
              <thead className="text-muted">
                <tr className="border-b border-line">
                  <th className="px-5 py-4 font-medium">Method</th>
                  <th className="px-5 py-4 font-medium">Needs installing</th>
                  <th className="px-5 py-4 font-medium">Hide code</th>
                  <th className="px-5 py-4 font-medium">Works offline</th>
                  <th className="px-5 py-4 font-medium">Usual failure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {methods.map((m, index) => (
                  <tr key={m.name} className={index === 0 ? "bg-brand-soft" : undefined}>
                    <td className="px-5 py-4 font-medium text-ink">{m.name}</td>
                    <td className="px-5 py-4 text-ink-soft">{m.install}</td>
                    <td className="px-5 py-4 text-ink-soft">{m.hideCode}</td>
                    <td className="px-5 py-4 text-ink-soft">{m.offline}</td>
                    <td className="px-5 py-4 text-ink-soft">{m.failure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center text-[16px] text-ink-soft">
            <Link href="/how-to-convert-jupyter-notebook-to-pdf" className="font-medium text-brand-dark hover:underline">
              Each method, step by step
            </Link>
          </p>
        </section>

        {/* Sources */}
        <section className="print-hide mt-24 text-center">
          <span className="pill">Sources</span>
          <h2 className="mt-4 text-[32px] font-semibold tracking-[-1px] text-ink sm:text-[40px]">From Colab, VS Code or Kaggle</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
            Wherever the notebook lives, the route is the same: get the <code className="font-mono text-[15px]">.ipynb</code> file onto your disk, then open it here.
          </p>
          <div className="mt-10 grid gap-5 text-left sm:grid-cols-3">
            {sources.map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-[19px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{item.body}</p>
                {item.href ? (
                  <Link href={item.href} className="mt-3 inline-block text-[14px] font-medium text-brand-dark hover:underline">{item.link}</Link>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-8 text-[16px] text-ink-soft">
            Only need to read it?{" "}
            <Link href="/ipynb-viewer" className="font-medium text-brand-dark hover:underline">Open the .ipynb viewer</Link>.
          </p>
        </section>

        {/* Testimonials */}
        <section className="print-hide mt-24 text-center">
          <span className="pill">Testimonials</span>
          <h2 className="mt-4 text-[32px] font-semibold tracking-[-1px] text-ink sm:text-[40px]">Don&rsquo;t just take our word for it.</h2>
          <div className="mt-10 grid gap-5 text-left sm:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.initials} className="card">
                <span className="text-[34px] leading-none text-brand">&ldquo;</span>
                <blockquote className="mt-1 text-[15px] leading-relaxed text-ink-soft">{t.quote}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft text-[13px] font-semibold text-brand-dark">{t.initials}</span>
                  <span className="text-[13px]"><span className="block font-semibold text-ink">{t.name}</span><span className="text-muted">{t.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* About / privacy */}
        <section id="how-it-works" className="print-hide mt-24 scroll-mt-24">
          <div className="card mx-auto max-w-3xl sm:p-10">
            <h2 className="text-[26px] font-semibold text-ink sm:text-[30px]">A small tool. An open process.</h2>
            <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink-soft">
              <p>
                Your browser reads the notebook and renders its saved contents. The converter does not execute
                your code or upload the file to a conversion server. You review the document, then use your
                browser&rsquo;s print dialog to save the PDF.
              </p>
              <p>
                You can inspect{" "}
                <a href={site.repo} className="font-medium text-brand-dark hover:underline">the source on GitHub</a>{" "}
                under the MIT licence. External notebook images can connect to their hosts, and the website loads
                Google AdSense. Our{" "}
                <Link href="/privacy" className="font-medium text-brand-dark underline underline-offset-2">privacy details</Link>{" "}
                explain these connections and local storage.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="print-hide mt-24">
          <div className="text-center">
            <span className="pill">FAQ</span>
            <h2 className="mt-4 text-[32px] font-semibold tracking-[-1px] text-ink sm:text-[40px]">Questions</h2>
          </div>
          <dl className="mx-auto mt-10 max-w-3xl divide-y divide-line-soft rounded-2xl border border-line bg-surface px-6 sm:px-8">
            {faqs.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="text-[18px] font-medium text-ink">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-center text-[16px] text-ink-soft">
            <Link href="/faq" className="font-medium text-brand-dark hover:underline">More questions, answered in detail</Link>
          </p>
        </section>
      </div>
    </>
  );
}
