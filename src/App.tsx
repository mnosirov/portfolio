/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Globe, User, Cpu, Briefcase, Mail } from "lucide-react";
import Preloader from "./components/Preloader";
import HeroBook from "./components/HeroBook";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useLanguage } from "./context/LanguageContext";

export default function App() {
  const [isPreloading, setIsPreloading] = useState(true);
  const [scrollPerc, setScrollPerc] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  // 1. Core Scroll Progress calculation
  useEffect(() => {
    const calcScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      setScrollPerc((scrollY / totalHeight) * 100);
    };

    window.addEventListener("scroll", calcScroll);
    return () => window.removeEventListener("scroll", calcScroll);
  }, []);

  // 2. High-performance lerped Custom Trailing Cursor on desktops
  useEffect(() => {
    if (isPreloading) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const mouse = { x: -100, y: -100 };
    const targetCursor = { x: -100, y: -100 };
    const targetFollower = { x: -100, y: -100 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Add active state if hovering over links, buttons, or interactive zones
      const baseTarget = e.target as HTMLElement;
      if (
        baseTarget && (
          baseTarget.closest("a") ||
          baseTarget.closest("button") ||
          baseTarget.closest("input") ||
          baseTarget.closest("textarea") ||
          baseTarget.closest(".interactive-element") ||
          baseTarget.getAttribute("role") === "button"
        )
      ) {
        cursor.classList.add("active");
        follower.classList.add("active");
      } else {
        cursor.classList.remove("active");
        follower.classList.remove("active");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animId: number;
    const tick = () => {
      // Direct positioning for center element pointer
      targetCursor.x = mouse.x;
      targetCursor.y = mouse.y;

      // Lerping speed factor of 12% lag behind the follower circle frame
      targetFollower.x += (mouse.x - targetFollower.x) * 0.12;
      targetFollower.y += (mouse.y - targetFollower.y) * 0.12;

      cursor.style.left = `${targetCursor.x}px`;
      cursor.style.top = `${targetCursor.y}px`;

      follower.style.left = `${targetFollower.x}px`;
      follower.style.top = `${targetFollower.y}px`;

      animId = requestAnimationFrame(tick);
    };

    tick();

    // Force ScrollTrigger to refresh after mounting sections
    setTimeout(() => {
      const ScrollTrigger = (window as any).ScrollTrigger;
      if (ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    }, 150);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [isPreloading]);

  const exploreProjects = () => {
    const el = document.getElementById("works-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 1. Preloader Canvas Gate */}
      {isPreloading && <Preloader onComplete={() => setIsPreloading(false)} />}

      {/* 2. Page body when loaded */}
      {!isPreloading && (
        <div className="relative animate-fadeIn min-h-screen overflow-x-hidden">
          {/* Subtle noise map background */}
          <div className="noise-overlay" />

          {/* Thin scroll percentage bar */}
          <div
            className="fixed top-0 left-0 h-1 bg-[#C9A84C] z-50 transition-all duration-100"
            style={{ width: `${scrollPerc}%` }}
          />

          {/* Golden pointer trailing cursor follower circles */}
          <div ref={cursorRef} className="custom-cursor hidden lg:block" />
          <div ref={followerRef} className="custom-cursor-follower hidden lg:block" />

          {/* Custom Artisanal Morphing Hamburger Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="fixed top-6 left-6 z-[70] w-12 h-12 bg-white/80 backdrop-blur-md border border-stone-200/80 rounded-full flex md:hidden flex-col items-center justify-center gap-[5px] shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:border-[#C9A84C]/50 hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <div className={`w-5 h-[2px] bg-stone-800 rounded-full transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <div className={`w-5 h-[2px] bg-stone-800 rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : ""}`} />
            <div className={`w-5 h-[2px] bg-stone-800 rounded-full transition-all duration-300 ${menuOpen ? "-rotate-45 translate-y-[-7px]" : ""}`} />
          </button>

          {/* Full Screen Lux Minimalist Overlay Drawer */}
          <div
            className={`fixed inset-0 z-[65] bg-[#0A0A0A]/95 backdrop-blur-xl flex md:hidden flex-col justify-center items-center transition-all duration-500 ease-in-out ${
              menuOpen ? "opacity-100 pointer-events-auto scale-100" : "opacity-0 pointer-events-none scale-95"
            }`}
          >
            {/* Left side brand showcase panel on desktops */}
            <div className="hidden md:flex flex-col justify-between h-[350px] border-r border-white/10 pr-16 mr-16 text-left max-w-xs transition-all duration-700 delay-100 transform">
              <div>
                <img src="/logo.png" alt="Logo" className="h-10 w-auto object-contain brightness-0 invert" />
                <p className="font-sans text-xs text-stone-400 font-light mt-4 leading-relaxed">
                  {language === "uz" ? '"AI bilan o\'yla, qalb bilan yarat."' : '"Think with AI, build with soul."'}
                </p>
              </div>
              <div>
                <span className="font-sans text-[9px] tracking-[0.25em] text-[#C9A84C] font-semibold block uppercase">O'zbekiston</span>
                <span className="font-sans text-[9px] tracking-[0.2em] text-stone-500 block uppercase mt-1">Kreativ Texnolog</span>
              </div>
            </div>

            {/* Staggered Navigation items list */}
            <nav className="flex flex-col space-y-5 md:space-y-6 text-center md:text-left select-none">
              {[
                { id: "hero-section", labelUz: "ASOSIY / KITOB", labelEn: "MANIFESTO", num: "01" },
                { id: "about-section", labelUz: "HAQIDA", labelEn: "ABOUT ME", num: "02" },
                { id: "skills-section", labelUz: "KO'NIKMALAR", labelEn: "SKILLS", num: "03" },
                { id: "works-section", labelUz: "LOYIHALAR", labelEn: "PORTFOLIO", num: "04" },
                { id: "services-section", labelUz: "XIZMATLAR", labelEn: "SERVICES", num: "05" },
                { id: "testimonials-section", labelUz: "SHARHLAR", labelEn: "TESTIMONIALS", num: "06" },
                { id: "contact-section", labelUz: "BOG'LANISH", labelEn: "CONTACT", num: "07" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMenuOpen(false);
                    const el = document.getElementById(item.id);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex items-baseline justify-center md:justify-start gap-4 text-left cursor-pointer transition-all duration-300 hover:translate-x-3"
                >
                  <span className="font-sans text-[9px] md:text-[10px] font-bold tracking-widest text-[#C9A84C] opacity-50 group-hover:opacity-100 transition-opacity">
                    {item.num}
                  </span>
                  <span className="font-serif text-2xl md:text-4xl text-white font-light group-hover:text-gold tracking-wide transition-all duration-300">
                    {language === "uz" ? item.labelUz : item.labelEn}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          {/* Floating Premium Language Switcher Pill */}
          <div className="fixed top-6 right-6 md:top-8 md:right-10 z-[60] flex items-center bg-white/75 backdrop-blur-md border border-stone-200/80 rounded-full p-1 shadow-[0_10px_30px_rgba(0,0,0,0.06)] select-none transition-all duration-300 hover:border-[#C9A84C]/50 hover:bg-white/90">
            <div className="flex items-center pl-2.5 pr-1 py-1 text-[#C9A84C]">
              <Globe className="w-3.5 h-3.5" />
            </div>
            <div className="flex bg-stone-100/50 p-0.5 rounded-full">
              <button
                onClick={() => setLanguage("en")}
                className={`w-11 h-9 md:w-9 md:h-7 rounded-full text-xs md:text-[10px] font-bold tracking-widest transition-all duration-300 flex items-center justify-center cursor-pointer ${
                  language === "en"
                    ? "bg-[#0A0A0A] text-[#FFFFFF] shadow-md"
                    : "text-stone-500 hover:text-[#0A0A0A] hover:bg-stone-100"
                }`}
                aria-label="Switch to English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("uz")}
                className={`w-11 h-9 md:w-9 md:h-7 rounded-full text-xs md:text-[10px] font-bold tracking-widest transition-all duration-300 flex items-center justify-center cursor-pointer ${
                  language === "uz"
                    ? "bg-[#0A0A0A] text-[#FFFFFF] shadow-md"
                    : "text-stone-500 hover:text-[#0A0A0A] hover:bg-stone-100"
                }`}
                aria-label="O'zbek tiliga o'tkazish"
              >
                UZ
              </button>
            </div>
          </div>

          {/* App primary Sections */}
          <HeroBook onExploreClick={exploreProjects} />
          <AboutMe />
          <Skills />
          <Portfolio />
          <Services />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
