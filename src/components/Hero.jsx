import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  Sparkles,
  Code2,
  Database,
  Server,
  X,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  const heroRef = useRef(null);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in");
        }
      },
      { threshold: 0.1 },
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      value: "10+",
      label: "Projects",
      icon: Code2,
      gradient: "from-blue-500 to-cyan-400",
    },
    {
      value: "4+",
      label: "Years Learning",
      icon: Sparkles,
      gradient: "from-purple-500 to-pink-400",
    },
    {
      value: "100%",
      label: "Dedication",
      icon: Server,
      gradient: "from-cyan-400 to-blue-500",
    },
    {
      value: "24/7",
      label: "Learning",
      icon: Database,
      gradient: "from-indigo-500 to-purple-500",
    },
  ];

  const technologies = ["MongoDB", "Express", "React", "Node.js"];

  return (
    <section
      id="home"
      ref={heroRef}
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#050505]
        px-4
        pt-28
        pb-16
        sm:px-6
        lg:px-8
      "
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Blue Glow */}
        <div
          className="
            absolute
            -right-40
            top-10
            h-[420px]
            w-[420px]
            rounded-full
            bg-blue-500/10
            blur-[120px]
            sm:h-[550px]
            sm:w-[550px]
          "
        />

        {/* Purple Glow */}
        <div
          className="
            absolute
            -left-40
            bottom-0
            h-[400px]
            w-[400px]
            rounded-full
            bg-purple-500/10
            blur-[120px]
          "
        />

        {/* Pink/Cyan Center Glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[300px]
            w-[300px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-cyan-500/5
            blur-[110px]
          "
        />

        {/* Subtle Grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)]
            [background-size:50px_50px]
          "
        />
      </div>

      {/* Main Container */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-[calc(100vh-8rem)]
          max-w-6xl
          items-center
        "
      >
        <div className="w-full">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* LEFT CONTENT */}
            <div>
              {/* Greeting */}
              <div
                className="
                  mb-7
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-white/[0.08]
                  bg-white/[0.04]
                  px-4
                  py-2
                  text-xs
                  font-semibold
                  text-blue-400
                  shadow-[0_8px_30px_rgba(59,130,246,0.08)]
                  backdrop-blur-xl
                  animate-[slideUp_0.7s_ease-out]
                "
              >
                <span className="text-sm">👋</span>
                Hello, I'm
              </div>

              {/* Name */}
              <h1
                className="
                  mb-5
                  text-5xl
                  font-bold
                  tracking-[-0.045em]
                  text-white
                  animate-[slideUp_0.7s_ease-out_0.1s_both]
                "
              >
                {personalInfo.name}
              </h1>

              {/* Title */}
              <h2
                className="
                  mb-5
                  max-w-2xl
                  bg-gradient-to-r
                  from-blue-400
                  via-purple-400
                  to-pink-400
                  bg-clip-text
                  text-xl
                  font-bold
                  tracking-tight
                  text-transparent
                  sm:text-2xl
                  lg:text-3xl
                  animate-[slideUp_0.7s_ease-out_0.15s_both]
                "
              >
                {personalInfo.title}
              </h2>

              {/* Description */}
              <p
                className="
                  mb-8
                  max-w-xl
                  text-base
                  leading-7
                  text-gray-400
                  sm:text-lg
                  sm:leading-8
                  animate-[slideUp_0.7s_ease-out_0.2s_both]
                "
              >
                Full Stack Developer skilled in building scalable, responsive,
                and user-friendly web applications. Experienced in MongoDB,
                Express.js, React.js, and Node.js, with a focus on RESTful APIs,
                authentication, modern UI, and clean, efficient code.
              </p>

              {/* Buttons */}
              <div
                className="
                  mb-9
                  flex
                  flex-wrap
                  gap-3
                  animate-[slideUp_0.7s_ease-out_0.25s_both]
                "
              >
                {/* Resume */}
                <button
                  onClick={() => setShowResume(true)}
                  className="
                    group
                    inline-flex
                    items-center
                    gap-2
                    rounded-2xl
                    bg-gradient-to-r
                    from-blue-500
                    via-purple-500
                    to-pink-500
                    px-6
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-[0_10px_35px_rgba(99,102,241,0.25)]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-[0_15px_40px_rgba(168,85,247,0.35)]
                    active:scale-95
                  "
                >
                  <Download size={17} />
                  View Resume
                  <ArrowUpRight
                    size={15}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                  />
                </button>

                {/* Contact */}
                <a
                  href="#contact"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-2xl
                    border
                    border-white/[0.08]
                    bg-white/[0.04]
                    px-6
                    py-3.5
                    text-sm
                    font-semibold
                    text-gray-300
                    shadow-[0_8px_25px_rgba(0,0,0,0.25)]
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-blue-500/30
                    hover:bg-blue-500/[0.08]
                    hover:text-white
                    active:scale-95
                  "
                >
                  <Mail size={17} />
                  Contact Me
                </a>
              </div>

              {/* Tech Pills */}
              <div
                className="
                  flex
                  flex-wrap
                  gap-2.5
                  animate-[slideUp_0.7s_ease-out_0.3s_both]
                "
              >
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-full
                      border
                      border-white/[0.08]
                      bg-white/[0.03]
                      px-4
                      py-2
                      text-xs
                      font-medium
                      text-gray-400
                      shadow-[0_4px_15px_rgba(0,0,0,0.2)]
                      backdrop-blur-xl
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:border-blue-500/30
                      hover:bg-blue-500/[0.08]
                      hover:text-blue-300
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT STATS */}
            <div
              className="
                relative
                animate-[slideUp_0.8s_ease-out_0.2s_both]
              "
            >
              {/* Decorative Glow */}
              <div
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-1/2
                  h-72
                  w-72
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-purple-500/10
                  blur-[100px]
                "
              />

              <div className="relative grid grid-cols-2 gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="
                        group
                        relative
                        overflow-hidden
                        rounded-[26px]
                        border
                        border-white/[0.08]
                        bg-gradient-to-br
                        from-[#111827]
                        via-[#0c1320]
                        to-[#070b13]
                        p-6
                        text-center
                        shadow-[0_15px_40px_rgba(0,0,0,0.35)]
                        backdrop-blur-2xl
                        transition-all
                        duration-500
                        hover:-translate-y-2
                        hover:border-white/[0.15]
                        hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)]
                      "
                    >
                      {/* Card Glow */}
                      <div
                        className={`
                          absolute
                          -right-8
                          -top-8
                          h-24
                          w-24
                          rounded-full
                          bg-gradient-to-br
                          ${stat.gradient}
                          opacity-10
                          blur-2xl
                          transition-all
                          duration-500
                          group-hover:opacity-30
                        `}
                      />

                      {/* Icon */}
                      <div
                        className={`
                          relative
                          mx-auto
                          mb-4
                          flex
                          h-11
                          w-11
                          items-center
                          justify-center
                          rounded-xl
                          bg-gradient-to-br
                          ${stat.gradient}
                          text-white
                          shadow-lg
                          transition-all
                          duration-300
                          group-hover:scale-110
                        `}
                      >
                        <Icon size={18} />
                      </div>

                      {/* Number */}
                      <div
                        className={`
                          relative
                          bg-gradient-to-r
                          ${stat.gradient}
                          bg-clip-text
                          text-3xl
                          font-bold
                          tracking-tight
                          text-transparent
                          sm:text-4xl
                        `}
                      >
                        {stat.value}
                      </div>

                      {/* Label */}
                      <p className="relative mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                        {stat.label}
                      </p>

                      {/* Bottom Gradient Line */}
                      <div
                        className={`
                          absolute
                          bottom-0
                          left-1/2
                          h-0.5
                          w-0
                          -translate-x-1/2
                          bg-gradient-to-r
                          ${stat.gradient}
                          transition-all
                          duration-500
                          group-hover:w-1/2
                        `}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div
            className="
              mt-16
              flex
              justify-center
              lg:mt-20
              animate-[slideUp_0.8s_ease-out_0.5s_both]
            "
          >
            <a
              href="#about"
              className="
                group
                flex
                items-center
                gap-3
                rounded-full
                border
                border-white/[0.08]
                bg-white/[0.03]
                px-4
                py-2
                text-xs
                font-medium
                text-gray-500
                shadow-[0_8px_25px_rgba(0,0,0,0.25)]
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-blue-500/30
                hover:bg-blue-500/[0.08]
                hover:text-blue-300
              "
            >
              Scroll to explore
              <span
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-full
                  bg-white/[0.06]
                  text-blue-400
                  transition-all
                  duration-300
                  group-hover:bg-blue-500/10
                  group-hover:translate-y-1
                "
              >
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Resume Modal */}

      {/* Resume Modal */}
      {showResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#050505]">
            {/* Navbar */}
            <nav className="shrink-0 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Portfolio
                </span>
              </div>
            </nav>

            {/* Resume Header - BELOW NAVBAR */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6 sm:py-4">
              <h3 className="text-sm font-semibold text-white sm:text-lg">
                Resume - Praveen Suthar
              </h3>

              <div className="flex items-center gap-2 sm:gap-3">
                {/* Download */}
                <a
                  href={personalInfo.resumeUrl}
                  download="Praveen_Suthar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-3 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(99,102,241,0.3)] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <Download size={14} />
                  Download
                </a>
                {/* Cancel / Close */}
                <button
                  onClick={() => setShowResume(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition-all duration-300 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 sm:h-9 sm:w-9"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Resume PDF */}
            <div className="min-h-0 flex-1 bg-gray-900">
              <iframe
                src={personalInfo.resumeUrl}
                title="Praveen Suthar Resume"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
