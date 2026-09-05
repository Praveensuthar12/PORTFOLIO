import { useEffect, useRef } from "react";
import {
  Briefcase,
  Target,
  Code2,
  Palette,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { aboutData } from "../data/portfolioData";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-slide-up");
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description:
        "Writing maintainable and scalable code following best practices.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Palette,
      title: "Modern Design",
      description:
        "Creating beautiful and intuitive user interfaces that users love.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: TrendingUp,
      title: "Continuous Learning",
      description: "Always exploring new technologies and improving my skills.",
      gradient: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-[#050505] px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* ================= BACKGROUND GLOW ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-purple-500/10 blur-[130px]" />

        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* ================= HEADER ================= */}
        <div className="mb-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-400 shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            About Me
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Who I{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Am
            </span>
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

          <p className="mx-auto max-w-2xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">
            Get to know more about my journey, passion, and what drives me as a
            developer.
          </p>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid gap-5 lg:grid-cols-[1.6fr_0.8fr]">
          {/* ================= WHO I AM ================= */}
          <div
            className="
              group relative overflow-hidden rounded-[28px]
              border border-white/[0.08]
              bg-gradient-to-br from-[#111827] via-[#0c1320] to-[#070b13]
              p-7
              shadow-[0_15px_50px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
              transition-all duration-500
              hover:-translate-y-1
              hover:border-white/[0.15]
              hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]
              sm:p-9
              animate-[slideUp_0.8s_ease-out_0.2s_both]
            "
          >
            {/* Card Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/10 blur-[70px] transition-all duration-500 group-hover:bg-blue-500/20" />

            {/* Heading */}
            <div className="relative mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-[0_8px_25px_rgba(99,102,241,0.25)] transition-transform duration-300 group-hover:scale-105">
                <Code2 size={22} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Introduction
                </p>

                <h3 className="text-2xl font-bold tracking-tight text-white">
                  Who I Am
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="relative space-y-5">
              <p className="text-[15px] leading-7 text-gray-400 sm:text-base sm:leading-8">
                {aboutData.summary}
              </p>

              <div className="h-px w-full bg-gradient-to-r from-white/[0.08] via-purple-500/20 to-transparent" />

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/10 text-blue-400">
                  <Briefcase size={17} />
                </div>

                <div>
                  <h4 className="mb-1 text-sm font-semibold text-white">
                    Professional Background
                  </h4>

                  <p className="text-sm leading-6 text-gray-400">
                    {aboutData.background}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-8 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 group-hover:w-32" />
          </div>

          {/* ================= CAREER OBJECTIVE ================= */}
          <div
            className="
              group relative overflow-hidden rounded-[28px]
              border border-white/[0.08]
              bg-gradient-to-br from-[#111827] via-[#0c1320] to-[#070b13]
              p-7
              shadow-[0_15px_50px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
              transition-all duration-500
              hover:-translate-y-1
              hover:border-white/[0.15]
              hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]
              sm:p-8
              animate-[slideUp_0.8s_ease-out_0.3s_both]
            "
          >
            {/* Decorative Circle */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/10 blur-2xl" />

            <div className="relative">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-[0_8px_25px_rgba(168,85,247,0.25)] transition-transform duration-300 group-hover:scale-105">
                <Target size={22} />
              </div>

              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-purple-400">
                My Vision
              </p>

              <h3 className="mb-5 text-2xl font-bold tracking-tight text-white">
                Career Objective
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {aboutData.objective}
              </p>

              <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-blue-400">
                <span>Building the future</span>

                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
            </div>

            {/* Bottom Accent */}
            <div className="absolute bottom-0 right-8 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 group-hover:w-32" />
          </div>
        </div>

        {/* ================= HIGHLIGHTS ================= */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group relative overflow-hidden rounded-[26px]
                  border border-white/[0.08]
                  bg-gradient-to-br from-[#111827] via-[#0c1320] to-[#070b13]
                  p-6
                  shadow-[0_12px_40px_rgba(0,0,0,0.3)]
                  backdrop-blur-xl
                  transition-all duration-500
                  hover:-translate-y-2
                  hover:border-white/[0.15]
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]
                "
                style={{
                  animation: `slideUp 0.7s ease-out ${0.4 + index * 0.1}s both`,
                }}
              >
                {/* Glow */}
                <div
                  className={`
                    pointer-events-none absolute -right-8 -top-8
                    h-24 w-24 rounded-full
                    bg-gradient-to-br ${item.gradient}
                    opacity-10 blur-2xl
                    transition-opacity duration-500
                    group-hover:opacity-20
                  `}
                />

                {/* Icon */}
                <div
                  className={`
                    relative mb-5 flex h-12 w-12 items-center justify-center
                    rounded-2xl bg-gradient-to-br ${item.gradient}
                    text-white
                    shadow-[0_8px_25px_rgba(0,0,0,0.25)]
                    transition-all duration-300
                    group-hover:scale-110
                  `}
                >
                  <Icon size={21} />
                </div>

                {/* Title */}
                <h3 className="relative mb-2 text-base font-bold text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="relative text-sm leading-6 text-gray-400">
                  {item.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute bottom-6 right-6 flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-gray-500 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:text-blue-400">
                  <ArrowUpRight size={15} />
                </div>

                {/* Bottom Line */}
                <div
                  className={`
                    absolute bottom-0 left-6 h-0.5 w-10 rounded-full
                    bg-gradient-to-r ${item.gradient}
                    transition-all duration-500
                    group-hover:w-20
                  `}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
