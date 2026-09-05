import { useEffect, useRef } from "react";
import { ExternalLink, Github, Check, ArrowUpRight } from "lucide-react";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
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
      id="projects"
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
          max-w-7xl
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
              lg:text-5xxl
            "
          >
            Featured Work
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
            A selection of projects I've built using modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="
                group
                relative
                flex
                h-full
                flex-col
                overflow-hidden
                rounded-2xl
                border
                border-white/[0.08]
                bg-gradient-to-br
                from-[#111827]
                via-[#0c1320]
                to-[#070b13]
                p-6
                shadow-[0_8px_30px_rgba(0,0,0,0.30)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-white/[0.15]
                hover:shadow-[0_15px_45px_rgba(0,0,0,0.45)]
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

              <div className="relative flex h-full flex-col">
                {/* Project Number + Arrow */}
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-gradient-to-br
                      from-blue-500
                      to-purple-500
                      text-sm
                      font-bold
                      text-white
                      shadow-[0_8px_25px_rgba(99,102,241,0.20)]
                      transition-transform
                      duration-300
                      group-hover:scale-105
                    "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/[0.08]
                      bg-white/[0.025]
                      text-gray-500
                      transition-all
                      duration-300
                      group-hover:border-blue-400/20
                      group-hover:text-blue-400
                    "
                  >
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                {/* Project Name */}
                <h3
                  className="
                    text-xl
                    font-bold
                    tracking-tight
                    text-white
                  "
                >
                  {project.name}
                </h3>

                {/* Tagline */}
                <p
                  className="
                    mt-1.5
                    text-sm
                    font-semibold
                    text-blue-400
                  "
                >
                  {project.tagline}
                </p>

                {/* Description */}
                <p
                  className="
                    mt-4
                    text-sm
                    leading-7
                    text-gray-400
                  "
                >
                  {project.description}
                </p>

                {/* Features */}
                <div className="mt-6">
                  <p
                    className="
                      mb-3
                      text-[11px]
                      font-bold
                      uppercase
                      tracking-[0.15em]
                      text-gray-500
                    "
                  >
                    Key Features
                  </p>

                  <ul className="space-y-2.5">
                    {project.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="
                          flex
                          items-start
                          gap-2.5
                          text-sm
                          leading-5
                          text-gray-300
                        "
                      >
                        <span
                          className="
                            mt-0.5
                            flex
                            h-5
                            w-5
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-blue-500/10
                            text-blue-400
                          "
                        >
                          <Check size={12} strokeWidth={2.5} />
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Content */}
                <div className="mt-auto pt-7">
                  {/* Technologies */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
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
                          hover:border-purple-400/30
                          hover:bg-purple-500/10
                          hover:text-purple-300
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* GitHub */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        border
                        border-white/[0.08]
                        bg-white/[0.035]
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-gray-300
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:border-white/[0.15]
                        hover:bg-white/[0.06]
                        hover:text-white
                        active:scale-95
                      "
                    >
                      <Github size={16} />
                      Code
                    </a>

                    {/* Live Demo */}
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-gradient-to-r
                        from-blue-500
                        via-purple-500
                        to-pink-500
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        shadow-[0_8px_25px_rgba(99,102,241,0.18)]
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:shadow-[0_12px_30px_rgba(99,102,241,0.30)]
                        active:scale-95
                      "
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
