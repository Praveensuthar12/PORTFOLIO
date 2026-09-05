import { useEffect, useRef } from "react";
import { Calendar, Briefcase, ArrowUpRight } from "lucide-react";
import { experienceData } from "../data/portfolioData";

export default function Experience() {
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
      id="experience"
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
            Work Experience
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
            My professional journey and experience
          </p>
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            {/* Timeline Line */}
            <div
              className="
                absolute
                left-[20px]
                top-5
                bottom-5
                w-px
                bg-gradient-to-b
                from-blue-500/60
                via-purple-500/40
                to-pink-500/20
                sm:left-[28px]
              "
            />

            <div className="space-y-8 sm:space-y-10">
              {experienceData.map((exp, index) => (
                <div
                  key={index}
                  className="
                    group
                    relative
                    pl-14
                    sm:pl-20
                  "
                >
                  {/* Timeline Dot */}
                  <div
                    className="
                      absolute
                      left-[8px]
                      top-7
                      flex
                      h-6
                      w-6
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-blue-400/30
                      bg-[#080d17]
                      shadow-[0_0_20px_rgba(59,130,246,0.25)]
                      sm:left-[16px]
                    "
                  >
                    <div
                      className="
                        h-2
                        w-2
                        rounded-full
                        bg-gradient-to-r
                        from-blue-400
                        to-purple-500
                      "
                    />
                  </div>

                  {/* Experience Card */}
                  <div
                    className="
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
                        opacity-40
                      "
                    />

                    <div className="relative">
                      {/* Header */}
                      <div
                        className="
                          mb-5
                          flex
                          flex-col
                          gap-4
                          sm:flex-row
                          sm:items-start
                          sm:justify-between
                        "
                      >
                        {/* Role & Company */}
                        <div className="flex gap-3">
                          {/* Briefcase Icon */}
                          <div
                            className="
                              flex
                              h-11
                              w-11
                              shrink-0
                              items-center
                              justify-center
                              rounded-xl
                              bg-gradient-to-br
                              from-blue-500
                              to-purple-500
                              shadow-lg
                            "
                          >
                            <Briefcase size={20} className="text-white" />
                          </div>

                          <div>
                            <h3
                              className="
                                text-lg
                                font-bold
                                tracking-tight
                                text-white
                                sm:text-xl
                              "
                            >
                              {exp.role}
                            </h3>

                            <p
                              className="
                                mt-1
                                text-sm
                                font-medium
                                text-blue-400
                              "
                            >
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        {/* Date + Type */}
                        <div
                          className="
                            flex
                            flex-wrap
                            items-center
                            gap-2
                            sm:justify-end
                          "
                        >
                          <div
                            className="
                              flex
                              items-center
                              gap-2
                              rounded-full
                              border
                              border-white/[0.08]
                              bg-white/[0.035]
                              px-3
                              py-1.5
                              text-xs
                              font-medium
                              text-gray-400
                            "
                          >
                            <Calendar size={13} />
                            <span>{exp.duration}</span>
                          </div>

                          <span
                            className="
                              rounded-full
                              border
                              border-purple-400/20
                              bg-purple-500/10
                              px-3
                              py-1.5
                              text-xs
                              font-semibold
                              text-purple-300
                            "
                          >
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p
                        className="
                          mb-5
                          max-w-3xl
                          text-sm
                          leading-7
                          text-gray-400
                          sm:text-[15px]
                        "
                      >
                        {exp.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="
                              rounded-full
                              border
                              border-white/[0.08]
                              bg-white/[0.025]
                              px-3
                              py-1.5
                              text-xs
                              font-medium
                              text-gray-300
                              transition-all
                              duration-200
                              hover:border-blue-400/30
                              hover:bg-blue-500/10
                              hover:text-blue-300
                            "
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Arrow */}
                      <div
                        className="
                          absolute
                          bottom-0
                          right-0
                          flex
                          h-8
                          w-8
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-white/[0.06]
                          bg-white/[0.025]
                          opacity-0
                          transition-all
                          duration-300
                          group-hover:translate-x-0.5
                          group-hover:-translate-y-0.5
                          group-hover:opacity-100
                        "
                      >
                        <ArrowUpRight size={15} className="text-gray-400" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
