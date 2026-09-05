import { useEffect, useRef } from "react";
import { skillCategories } from "../data/portfolioData";

export default function Skills() {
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

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const iconGradients = [
    "from-sky-500 to-blue-500",
    "from-purple-500 to-pink-500",
    "from-emerald-500 to-green-500",
    "from-pink-500 to-rose-500",
    "from-indigo-500 to-blue-500",
    "from-purple-500 to-fuchsia-500",
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="
        relative overflow-hidden
        bg-[#050505]
        py-24 sm:py-28 lg:py-32
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="
          absolute left-1/2 top-20
          -translate-x-1/2
          w-[500px] h-[300px]
          bg-blue-500/10
          blur-[120px]
          rounded-full
        "
        />

        <div
          className="
          absolute right-0 bottom-0
          w-[350px] h-[250px]
          bg-purple-500/10
          blur-[120px]
          rounded-full
        "
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14 lg:mb-16">
          <h2
            className="
              text-3xl sm:text-4xl lg:text-5xl
              font-bold
              tracking-tight
              text-white
            "
          >
            Skills & Expertise
          </h2>

          {/* Small gradient line */}
          <div
            className="
              mx-auto mt-6
              h-1 w-24
              rounded-full
              bg-gradient-to-r
              from-blue-500 via-purple-500 to-pink-500
            "
          />

          <p
            className="
              max-w-2xl
              mx-auto
              mt-7
              text-base sm:text-lg
              leading-relaxed
              text-gray-400
            "
          >
            A comprehensive overview of my technical skills and expertise across
            various domains
          </p>
        </div>

        {/* Skills Grid */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-5 lg:gap-7
          "
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="
                  group
                  relative
                  rounded-2xl
                  border border-white/[0.08]
                  bg-gradient-to-br
                  from-[#111827]
                  via-[#0c1320]
                  to-[#070b13]
                  p-6
                  min-h-[205px]

                  shadow-[0_8px_30px_rgba(0,0,0,0.25)]

                  transition-all
                  duration-300
                  ease-out

                  hover:-translate-y-1
                  hover:border-white/[0.15]
                  hover:shadow-[0_15px_45px_rgba(0,0,0,0.4)]
                "
              >
                {/* Subtle card glow */}
                <div
                  className="
                    absolute
                    inset-0
                    rounded-2xl
                    bg-gradient-to-br
                    from-white/[0.03]
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                    pointer-events-none
                  "
                />

                <div className="relative">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    {/* Icon */}
                    <div
                      className={`
                        w-11 h-11
                        rounded-xl
                        flex items-center justify-center
                        bg-gradient-to-br
                        ${iconGradients[index % iconGradients.length]}
                        shadow-lg
                        shrink-0
                      `}
                    >
                      <Icon size={21} strokeWidth={2} className="text-white" />
                    </div>

                    {/* Title */}
                    <div>
                      <h3
                        className="
                          text-[16px]
                          font-semibold
                          text-white
                        "
                      >
                        {category.title}
                      </h3>

                      <p
                        className="
                          mt-0.5
                          text-xs
                          text-gray-500
                        "
                      >
                        {category.skills.length}{" "}
                        {category.skills.length === 1
                          ? "core skill"
                          : "core skills"}
                      </p>
                    </div>
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="
                          inline-flex
                          items-center
                          rounded-full
                          border
                          border-white/[0.08]
                          bg-white/[0.025]
                          px-3 py-2

                          text-sm
                          font-medium
                          text-gray-200

                          transition-all
                          duration-200

                          hover:border-blue-400/30
                          hover:bg-blue-500/[0.08]
                          hover:text-white
                        "
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
