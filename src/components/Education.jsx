import { useEffect, useRef } from "react";
import { GraduationCap, MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { educationData } from "../data/portfolioData";

export default function Education() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-slide-up");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="education"
      ref={ref}
      className="
        relative
        overflow-hidden
        bg-[#050505]
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* Background Glow */}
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

        {/* Pink Glow */}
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
            bg-pink-500/5
            blur-[120px]
          "
        />
      </div>

      {/* Main Container */}
      <div
        className="
          relative
          z-10
          mx-auto
          max-w-6xl
          px-5
          sm:px-8
          lg:px-10
        "
      >
        {/* Header */}
        <div className="mb-14 text-center lg:mb-16">
          <h2
            className="
              text-3xl
              font-bold
              tracking-tight
              text-white
              sm:text-4xl
              lg:text-5xl
            "
          >
            Academic Background
          </h2>

          {/* Gradient Line */}
          <div
            className="
              mx-auto
              mt-6
              h-1
              w-24
              rounded-full
              bg-gradient-to-r
              from-blue-500
              via-purple-500
              to-pink-500
            "
          />

          <p
            className="
              mx-auto
              mt-7
              max-w-2xl
              text-base
              leading-relaxed
              text-gray-400
              sm:text-lg
            "
          >
            My educational journey and academic achievements
          </p>
        </div>

        {/* Education */}
        <div className="mx-auto max-w-4xl">
          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/[0.08]
                  bg-gradient-to-br
                  from-[#111827]
                  via-[#0c1320]
                  to-[#070b13]
                  p-5
                  shadow-[0_8px_30px_rgba(0,0,0,0.30)]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-white/[0.15]
                  hover:shadow-[0_15px_45px_rgba(0,0,0,0.45)]
                  sm:p-7
                "
              >
                {/* Card Shine */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    rounded-2xl
                    bg-gradient-to-br
                    from-white/[0.04]
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                  "
                />

                {/* Top Gradient */}
                <div
                  className="
                    absolute
                    left-0
                    right-0
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-blue-500
                    via-purple-500
                    to-pink-500
                    opacity-50
                  "
                />

                <div className="relative flex flex-col gap-5 sm:flex-row">
                  {/* Education Icon */}
                  <div
                    className="
                      flex
                      h-14
                      w-14
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-500
                      via-purple-500
                      to-pink-500
                      shadow-[0_8px_25px_rgba(99,102,241,0.25)]
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  >
                    <GraduationCap
                      size={27}
                      strokeWidth={2}
                      className="text-white"
                    />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    {/* Degree */}
                    <h3
                      className="
                        text-xl
                        font-bold
                        tracking-tight
                        text-white
                        sm:text-2xl
                      "
                    >
                      {edu.degree}
                    </h3>

                    {/* Branch */}
                    <p
                      className="
                        mt-1
                        text-sm
                        font-semibold
                        text-blue-400
                        sm:text-base
                      "
                    >
                      {edu.branch}
                    </p>

                    {/* Info */}
                    <div
                      className="
                        mt-4
                        flex
                        flex-col
                        gap-2
                        text-sm
                        text-gray-400
                        sm:flex-row
                        sm:flex-wrap
                        sm:gap-x-6
                        sm:gap-y-2
                      "
                    >
                      {/* Institution */}
                      <span className="flex items-center gap-2">
                        <MapPin
                          size={15}
                          className="shrink-0 text-purple-400"
                        />
                        <span>
                          {edu.institution}, {edu.location}
                        </span>
                      </span>

                      {/* Duration */}
                      <span className="flex items-center gap-2">
                        <Calendar
                          size={15}
                          className="shrink-0 text-blue-400"
                        />
                        <span>{edu.duration}</span>
                      </span>
                    </div>

                    {/* Description */}
                    <p
                      className="
                        mt-5
                        max-w-3xl
                        text-sm
                        leading-7
                        text-gray-400
                        sm:text-[15px]
                      "
                    >
                      {edu.description}
                    </p>

                    {/* Bottom Row */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {/* CGPA */}
                      <div
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          border
                          border-blue-400/20
                          bg-blue-500/10
                          px-4
                          py-2
                          text-sm
                          font-semibold
                          text-blue-300
                        "
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                        CGPA: {edu.cgpa}
                      </div>

                      {/* Academic Badge */}
                      <div
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          border
                          border-white/[0.08]
                          bg-white/[0.035]
                          px-4
                          py-2
                          text-xs
                          font-medium
                          text-gray-400
                        "
                      >
                        Academic
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div
                    className="
                      absolute
                      right-0
                      top-0
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/[0.06]
                      bg-white/[0.025]
                      opacity-0
                      transition-all
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      group-hover:opacity-100
                    "
                  >
                    <ArrowUpRight size={16} className="text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
