import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Award,
  ArrowUpRight,
  ShieldCheck,
  X,
  Download,
  FileText,
  Loader2,
} from "lucide-react";
import { certificatesData } from "../data/portfolioData";

const PdfViewer = lazy(() => import("./PdfViewer"));

export default function Certificates() {
  const ref = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-slide-up");
        }
      },
      { threshold: 0.05 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="certificates"
      ref={ref}
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-28 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-500/5 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-blue-500 to-purple-500" />

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
              Certificates
            </p>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certifications &
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
            Professional certifications that represent my continuous learning
            and commitment to improving my development skills.
          </p>
        </div>

        {/* Certificates */}
        <div className="space-y-5">
          {certificatesData.map((cert, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-r from-[#111827] via-[#0c1320] to-[#070b13] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-white/[0.15] sm:p-8"
            >
              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 group-hover:w-full" />

              <div className="flex flex-col gap-7 md:flex-row md:items-center">
                {/* Icon */}
                <div className="relative shrink-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-[0_10px_30px_rgba(99,102,241,0.25)]">
                    <Award size={28} className="text-white" />
                  </div>

                  {/* Verified Badge */}
                  <div className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#0c1320] bg-emerald-500">
                    <ShieldCheck size={13} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 md:hidden">
                      Certificate {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                      Certified
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-blue-300 sm:text-2xl">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-purple-400">
                    {cert.issuer}
                  </p>

                  <p className="mt-4 max-w-3xl text-sm leading-6 text-gray-400 sm:text-base">
                    {cert.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden shrink-0 md:flex">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-gray-500 transition-all duration-300 group-hover:border-blue-400/30 group-hover:bg-blue-500/10 group-hover:text-blue-400"
                  >
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              </div>

              {/* Mobile Arrow */}
              <div className="mt-6 flex justify-end md:hidden">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-gray-500 transition-colors group-hover:text-blue-400"
                >
                  <ArrowUpRight size={18} />
                </button>
              </div>

              {/* Decorative Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/[0.04] blur-3xl transition-all duration-500 group-hover:bg-blue-500/[0.08]" />
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-white/10" />
          <div className="h-1.5 w-1.5 rounded-full bg-purple-500/60" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-white/10" />
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCert &&
        createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedCert(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Modal */}
          <div
            className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0a0e17] shadow-[0_20px_80px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-8 sm:py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
                  <FileText size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs font-medium text-purple-400">
                    {selectedCert.issuer}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-gray-400 transition-colors hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-400"
              >
                <X size={18} />
              </button>
            </div>

            {/* Certificate Preview */}
            <div className="relative min-h-0 flex-1 p-3 sm:p-6">
              <Suspense
                fallback={
                  <div className="flex h-full min-h-[40vh] items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-black">
                    <Loader2 size={26} className="animate-spin text-blue-400" />
                    <p className="text-sm text-gray-400">
                      Loading certificate...
                    </p>
                  </div>
                }
              >
                <PdfViewer src={selectedCert.file} />
              </Suspense>
            </div>

            {/* Footer Actions */}
            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-white/[0.08] bg-[#070b13] px-4 py-3 sm:flex-row sm:items-center sm:justify-end sm:px-8 sm:py-4">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="flex w-full cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-2.5 text-sm font-semibold text-gray-300 transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white sm:w-auto"
              >
                Cancel
              </button>

              <a
                href={selectedCert.file}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(99,102,241,0.3)] transition-all duration-300 hover:shadow-[0_15px_35px_rgba(99,102,241,0.4)] sm:w-auto"
              >
                <Download size={17} />
                Download
              </a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
