import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="print-hide mx-auto mt-24 max-w-6xl px-5">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2f5bea] to-[#1b36a8] px-8 py-14 text-center text-white sm:px-14">
        <span className="float-chip left-[6%] top-[18%] hidden bg-white/15 sm:flex">.py</span>
        <span className="float-chip right-[7%] bottom-[16%] hidden bg-white/15 sm:flex">PDF</span>
        <h2 className="text-[30px] font-semibold tracking-[-1px] sm:text-[40px]">Ready to Convert Your Python?</h2>
        <p className="mx-auto mt-3 max-w-lg text-[16px] text-white/80">
          It&rsquo;s free and runs in your browser. Drop a notebook or script and have a clean file in seconds.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/#convert" className="btn !bg-white !text-brand-dark">Start Converting</Link>
          <Link href="/faq" className="btn btn-ghost">Read the FAQ</Link>
        </div>
      </div>
    </section>
  );
}
