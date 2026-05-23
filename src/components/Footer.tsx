/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { Mail, Linkedin, Globe, MessageSquare } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ScrollTrigger = (window as any).ScrollTrigger;
    const gsap = (window as any).gsap;

    if (!ScrollTrigger || !gsap || !footerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    // Slide up like a drawer drawer when scrolling in
    gsap.fromTo(
      footerRef.current,
      {
        yPercent: 80,
      },
      {
        yPercent: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 1.2,
        },
      }
    );
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-30 bg-[#0A0A0A] text-[#FFFFFF] py-10 md:py-12 border-t border-stone-800 shadow-[0_-15px_30px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 text-stone-400">
        
        {/* Left: Copyright */}
        <div className="flex flex-col space-y-1 text-center md:text-left">
          <span className="font-sans text-xs tracking-wider">
            © {new Date().getFullYear()} Muhammad Ali Nosirov
          </span>
          <span className="font-sans text-[9px] tracking-widest text-stone-600 block uppercase">
            {t("VIBE CODER · SUN'IY INTELLEKT MUTAXASSISI", "VIBE CODER · AI-FIRST EXPERT")}
          </span>
        </div>

        {/* Center: Golden Monogram with back to top anchor trigger */}
        <div className="flex flex-col items-center select-none">
          <button
            onClick={scrollToTop}
            className="interactive-element group relative flex items-center justify-center w-12 h-12 rounded-full border border-[#C9A84C]/40 hover:border-white transition-all duration-300"
            title={t("Yuqoriga qaytish", "Swoop to top")}
          >
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="h-5 w-auto object-contain brightness-0 invert opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" 
            />
            <span className="absolute -bottom-5 max-h-0 overflow-hidden font-sans text-[7.5px] uppercase tracking-widest text-stone-500 group-hover:max-h-5 group-hover:bottom-[-20px] duration-300 select-none">
              {t("TEPAGA", "SCROLL_TOP")}
            </span>
          </button>
        </div>

        {/* Right: Minimal line-style icons */}
        <div className="flex space-x-4 items-center">
          <a
            href="mailto:mindfuluz@gmail.com"
            className="interactive-element w-8 h-8 rounded-full border border-stone-800 hover:border-[#C9A84C] flex items-center justify-center text-stone-500 hover:text-gold transition-colors duration-300"
            aria-label="Email"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element w-8 h-8 rounded-full border border-stone-800 hover:border-[#C9A84C] flex items-center justify-center text-stone-500 hover:text-gold transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://t.me/mindfuluz"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element w-8 h-8 rounded-full border border-stone-800 hover:border-[#C9A84C] flex items-center justify-center text-stone-500 hover:text-gold transition-colors duration-300"
            aria-label="Telegram"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
