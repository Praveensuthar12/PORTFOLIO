import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "../data/portfolioData";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.slice(1));

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);

        if (element && element.getBoundingClientRect().top <= 140) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (href) => {
    setActive(href);
    setMobileOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`
          fixed
          left-1/2
          top-4
          z-50
          w-[calc(100%-24px)]
          max-w-5xl
          -translate-x-1/2
          rounded-[24px]
          border
          transition-all
          duration-500
          ease-out
          ${
            scrolled
              ? `
                border-white/[0.12]
                bg-[#080b12]/90
                shadow-[0_15px_45px_rgba(0,0,0,0.45)]
                backdrop-blur-2xl
              `
              : `
                border-white/[0.08]
                bg-[#080b12]/75
                shadow-[0_8px_30px_rgba(0,0,0,0.30)]
                backdrop-blur-xl
              `
          }
        `}
      >
        <div className="px-3 sm:px-4">
          <div className="flex h-14 items-center justify-between">
            {/* LOGO */}
            <a
              href="#home"
              onClick={() => handleNavClick("#home")}
              className="
                group
                flex
                items-center
                rounded-xl
                transition-all
                duration-300
                hover:scale-105
              "
            >
              <div
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-[12px]
                  bg-gradient-to-br
                  from-blue-500
                  via-purple-500
                  to-pink-500
                  text-sm
                  font-bold
                  text-white
                  shadow-[0_5px_20px_rgba(99,102,241,0.30)]
                  transition-all
                  duration-300
                  group-hover:rotate-3
                  group-hover:shadow-[0_8px_25px_rgba(168,85,247,0.40)]
                "
              >
                PS
              </div>
            </a>

            {/* DESKTOP NAV */}
            <div className="hidden items-center md:flex">
              <div
                className="
                  flex
                  items-center
                  gap-1
                  rounded-2xl
                  border
                  border-white/[0.06]
                  bg-white/[0.03]
                  p-1
                  backdrop-blur-xl
                "
              >
                {navLinks.map((link) => {
                  const isActive = active === link.href;

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`
                        relative
                        rounded-xl
                        px-3.5
                        py-2
                        text-[13px]
                        font-medium
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "text-white"
                            : "text-gray-500 hover:text-gray-200"
                        }
                      `}
                    >
                      {isActive && (
                        <span
                          className="
                            absolute
                            inset-0
                            -z-10
                            rounded-xl
                            border
                            border-white/[0.08]
                            bg-white/[0.07]
                            shadow-[0_4px_15px_rgba(0,0,0,0.25)]
                            animate-[fadeIn_0.25s_ease-out]
                          "
                        />
                      )}

                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-2">
              {/* DESKTOP CONTACT */}
              <a
                href="#contact"
                onClick={() => handleNavClick("#contact")}
                className="
                  group
                  hidden
                  items-center
                  gap-1.5
                  rounded-xl
                  bg-gradient-to-r
                  from-blue-500
                  via-purple-500
                  to-pink-500
                  px-4
                  py-2.5
                  text-xs
                  font-semibold
                  text-white
                  shadow-[0_5px_20px_rgba(99,102,241,0.25)]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:shadow-[0_9px_28px_rgba(168,85,247,0.35)]
                  active:scale-95
                  sm:flex
                "
              >
                Let's Talk
                <ArrowUpRight
                  size={14}
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </a>

              {/* MOBILE BUTTON */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/[0.08]
                  bg-white/[0.05]
                  text-gray-300
                  transition-all
                  duration-300
                  hover:border-blue-500/30
                  hover:bg-blue-500/[0.08]
                  hover:text-blue-400
                  active:scale-90
                  md:hidden
                "
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X
                    size={20}
                    strokeWidth={2}
                    className="animate-[rotateIn_0.2s_ease-out]"
                  />
                ) : (
                  <Menu
                    size={20}
                    strokeWidth={2}
                    className="animate-[fadeIn_0.2s_ease-out]"
                  />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`
            overflow-hidden
            transition-all
            duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            md:hidden
            ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="border-t border-white/[0.08] px-3 pb-3 pt-2">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = active === link.href;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`
                      group
                      flex
                      items-center
                      justify-between
                      rounded-2xl
                      px-4
                      py-3.5
                      text-sm
                      font-medium
                      transition-all
                      duration-300
                      ${
                        isActive
                          ? `
                            bg-gradient-to-r
                            from-blue-500
                            via-purple-500
                            to-pink-500
                            text-white
                            shadow-[0_7px_25px_rgba(99,102,241,0.25)]
                          `
                          : `
                            text-gray-400
                            hover:bg-white/[0.05]
                            hover:text-white
                          `
                      }
                    `}
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight
                      size={16}
                      className={`
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "opacity-100"
                            : "translate-x-[-6px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }
                      `}
                    />
                  </a>
                );
              })}
            </div>

            {/* MOBILE CONTACT */}
            <a
              href="#contact"
              onClick={() => handleNavClick("#contact")}
              className="
                mt-2
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-2xl
                border
                border-white/[0.08]
                bg-white/[0.04]
                px-4
                py-3.5
                text-sm
                font-semibold
                text-gray-300
                transition-all
                duration-300
                hover:border-blue-500/30
                hover:bg-blue-500/[0.08]
                hover:text-white
                active:scale-[0.98]
              "
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </nav>

      {/* MOBILE BACKDROP */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="
            fixed
            inset-0
            z-40
            bg-black/50
            backdrop-blur-[3px]
            animate-[fadeIn_0.3s_ease-out]
            md:hidden
          "
        />
      )}
    </>
  );
}
