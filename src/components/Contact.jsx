import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const ref = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: personalInfo.email,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      console.error("Failed to send message:", err);
      setError(
        "Something went wrong while sending your message. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: null,
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "praveensuthar",
      href: personalInfo.github,
      gradient: "from-gray-500 to-gray-700",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "praveensuthar",
      href: personalInfo.linkedin,
      gradient: "from-blue-500 to-indigo-600",
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-28 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-16 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-blue-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              Contact
            </span>

            <span className="h-px w-10 bg-gradient-to-l from-transparent to-purple-500" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let's Build Something
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Great Together.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Have a project in mind, a job opportunity, or just want to say
            hello? I'd love to hear from you.
          </p>
        </div>

        {/* Main Contact Area */}
        <div className="grid overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-[#101722] via-[#0b111b] to-[#06090e] shadow-[0_25px_80px_rgba(0,0,0,0.45)] lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left Side */}
          <div className="relative overflow-hidden border-b border-white/[0.08] p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
            {/* Decorative Circle */}
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/[0.04]" />
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/[0.04]" />

            <div className="relative">
              {/* Icon */}
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-[0_12px_35px_rgba(99,102,241,0.3)]">
                <MessageCircle size={26} className="text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Let's Talk
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
                I'm always open to discussing new projects, creative ideas,
                opportunities, and ways we can work together.
              </p>

              {/* Contact Information */}
              <div className="mt-10 space-y-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon;
                  const Wrapper = link.href ? "a" : "div";

                  const wrapperProps = link.href
                    ? {
                        href: link.href,
                        target: link.href.startsWith("http")
                          ? "_blank"
                          : undefined,
                        rel: link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined,
                      }
                    : {};

                  return (
                    <Wrapper
                      key={link.label}
                      {...wrapperProps}
                      className="group flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.05]"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${link.gradient}`}
                      >
                        <Icon size={18} className="text-white" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                          {link.label}
                        </p>

                        <p className="mt-0.5 truncate text-sm font-medium text-gray-200">
                          {link.value}
                        </p>
                      </div>

                      {link.href && (
                        <ArrowUpRight
                          size={16}
                          className="text-gray-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400"
                        />
                      )}
                    </Wrapper>
                  );
                })}
              </div>

              {/* Availability */}
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-emerald-400/10 bg-emerald-500/[0.04] px-4 py-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>

                <span className="text-xs font-medium text-emerald-300">
                  Available for opportunities
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Start a conversation
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                Send me a message
              </h3>
            </div>

            {submitted ? (
              <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 shadow-[0_15px_40px_rgba(16,185,129,0.25)]">
                  <Send size={30} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white">Message Sent!</h3>

                <p className="mt-2 text-sm text-gray-400">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400"
                    >
                      Your Name
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none transition-all duration-300 focus:border-blue-400/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-blue-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400"
                    >
                      Email Address
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none transition-all duration-300 focus:border-purple-400/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-purple-500/10"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-400"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={8}
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none transition-all duration-300 focus:border-pink-400/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-pink-500/10"
                  />
                </div>

                {/* Submit */}
                {error && (
                  <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.06] px-4 py-3 text-sm text-red-300">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(99,102,241,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(99,102,241,0.35)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <Send
                    size={18}
                    className={`transition-transform duration-300 group-hover:translate-x-1 ${sending ? "animate-spin" : ""}`}
                  />
                  {sending ? "Sending..." : "Send Message"}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-10 text-center">
          <p className="text-xs text-gray-600">
            I usually respond within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}
