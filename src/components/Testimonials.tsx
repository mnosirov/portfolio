/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface Testimonial {
  id: string;
  name: string;
  roleUz: string;
  roleEn: string;
  org: string;
  quoteUz: string;
  quoteEn: string;
  stars: number;
}

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [time, setTime] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileIdx, setMobileIdx] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const list: Testimonial[] = [
    {
      id: "test1",
      name: "Diyorbek Mirzaev",
      roleUz: "Raqamli Strateg",
      roleEn: "Digital Strategist",
      org: "MediaFlow Tashkent",
      quoteUz: "Muhammad Ali bizni avtomatlashtirishimizni butunlay o'zgartirdi. Ilgari bizning jamoaga diagrammalarni rejalashtirish uchun 8 soat vaqt ketardi, endi uning n8n quvurlari bilan bir necha daqiqada bajariladi.",
      quoteEn: "Muhammad Ali completely transformed our automation. What used to take our content team 8 hours of prompt mapping now triggers within minutes on his n8n nodes.",
      stars: 5
    },
    {
      id: "test2",
      name: "Elena Petrova",
      roleUz: "Hammuassis",
      roleEn: "Co-Founder",
      org: "Zenith Tech",
      quoteUz: "Uning vizual ijrosi mukammal. Veb-saytlar dizaynini interaktiv san'at asari kabi his qiladi. Ham prompt mexanikasini, ham yuqori sifatli dizaynni mukammal tushunadigan noyob hamda tezkor vibe koder.",
      quoteEn: "His visual execution is flawless. He thinks of website layouts like interactive art pieces. A rare vibe coder who perfectly understands both prompt mechanics and high-end design.",
      stars: 5
    },
    {
      id: "test3",
      name: "Abduvahob Ganiev",
      roleUz: "Mahsulot egasi",
      roleEn: "Product Owner",
      org: "Logix Apps",
      quoteUz: "Muhammad bilan hamkorlik qilish juda oson kechdi. U aql bovar qilmaydigan rivojlanish tezligiga ega. Biz landing sahifamizni uch haftaning o'rniga uch kunda ishga tushirdik.",
      quoteEn: "Collaborating with Muhammad was effortless. He has a brilliant, Gemini-boosted development speed. We launched our landing cards in three days instead of three weeks.",
      stars: 5
    }
  ];

  // Ellipse configuration properties for the planetary orbital paths
  const orbits = [
    { a: 280, b: 90, tilt: 15, speed: 0.0015, phase: 0 },
    { a: 340, b: 120, tilt: -20, speed: -0.0012, phase: Math.PI * 0.7 },
    { a: 400, b: 150, tilt: 5, speed: 0.0010, phase: Math.PI * 1.4 }
  ];

  // Animation cycle matching 60FPS
  useEffect(() => {
    let animId: number;
    let localTime = 0;

    const animate = () => {
      // Rotate coordinates as long as no bubble has active click focus
      if (!focusedId) {
        localTime += 1.2;
        setTime(localTime);
      }
      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animId);
  }, [focusedId]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[105vh] w-full bg-[#F5F5F0] overflow-hidden py-24 flex flex-col justify-center items-center select-none"
      id="testimonials-section"
    >
      {/* Drifting golden starfield background particles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gold rounded-full w-0.5 h-0.5"
            style={{
              top: `${(i * 17) % 100}%`,
              left: `${(i * 31) % 100}%`,
              opacity: (i % 5) * 0.2 + 0.1,
              animation: `pulse ${4 + (i % 3)}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col items-center justify-between space-y-12 relative z-10 px-6">
        
        {/* Module Title */}
        <div className="text-center space-y-2">
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] font-semibold uppercase block">
            {t("[ ISHONCH ]", "[ TRUST ]")}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-dark">
            {t("Mijozlar Fikrlari", "Orbiting Orbitals")}
          </h2>
          <p className="font-sans text-xs text-stone-500 max-w-sm mx-auto font-light leading-relaxed">
            {t("Fazo bo'ylab aylanayotgan fikrlar. Kosmik harakatdan to'xtatish va markazlashtirish uchun istalgan shar ustiga bosing.", "Orbiting planet cards. Click any bubble to pull to center focus and freeze space views.")}
          </p>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
        </div>

        {/* Orbit Platform Stage */}
        {!isMobile ? (
          <div className="relative w-full max-w-[960px] h-[520px] flex items-center justify-center overflow-visible">
            
            {/* CENTER SUN (Glowing centerpiece) */}
            <div
              className={`absolute w-36 h-36 md:w-44 md:h-44 rounded-full flex flex-col items-center justify-center border border-[#C9A84C]/50 bg-white shadow-[0_0_60px_rgba(201,168,76,0.12)] z-20 hover:scale-105 duration-500 ease-out transition-all ${
                focusedId ? "scale-90 opacity-15" : ""
              }`}
            >
              {/* Spinning inner orbit circles */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-[#C9A84C]/15 animate-spin" style={{ animationDuration: "12s" }} />
              <div className="absolute inset-2 w-full h-full rounded-full border border-[#C9A84C]/5" />
              
              <div className="text-center p-4">
                <span className="font-sans text-[8px] tracking-[0.3em] text-[#C9A84C] font-bold block uppercase mb-1">
                  {t("FIKRLAR", "FEEDBACK")}
                </span>
                <span className="font-serif text-base md:text-lg font-bold text-dark block leading-tight">
                  {t("Ular Nima Deyishadi", "What They Say")}
                </span>
              </div>
            </div>

            {/* PLANETARY BUBBLE NODES */}
            {list.map((test, index) => {
              const orbit = orbits[index];
              const isFocused = test.id === focusedId;
              const isAnyFocused = focusedId !== null;

              // Calculate x, y, z elliptical coordinates based on time parameter
              const angle = (time * orbit.speed) + orbit.phase;
              
              // Parametric ellipse calculation equations
              let x = orbit.a * Math.cos(angle);
              let y = orbit.b * Math.sin(angle);
              
              // apply orbit path tilt (inclination) rotation
              const tiltRad = (orbit.tilt * Math.PI) / 180;
              const rotY = y * Math.cos(tiltRad);
              const rotX = x * Math.sin(tiltRad);
              
              // Render depth factor (Z component) to control scaling and card layer stacks
              const z = rotX; // Map index z coordinate alignment
              const scale = ((z + orbit.a) / (orbit.a * 2)) * 0.35 + 0.65; // scale from 0.65 to 1.0
              const opacity = isAnyFocused && !isFocused ? 0.15 : ((z + orbit.a) / (orbit.a * 2)) * 0.6 + 0.4;
              
              // If focused, center it absolutely
              const translateStyle = isFocused
                ? {
                    transform: "translate3d(0, 0, 0) scale(1)",
                    opacity: 1,
                    zIndex: 50
                  }
                : {
                    transform: `translate3d(${x}px, ${rotY}px, 0) scale(${scale})`,
                    opacity: opacity,
                    zIndex: Math.round(scale * 30) // cards in front are stacked higher than card bubbles behind the sun
                  };

              return (
                <div
                  key={test.id}
                  onClick={() => {
                    if (!isFocused) setFocusedId(test.id);
                  }}
                  style={translateStyle}
                  className={`absolute w-[260px] md:w-[320px] bg-white border border-[#C9A84C]/25 hover:border-dark p-6 shadow-[0_15px_40px_rgba(10,10,10,0.04)] rounded-xl transition-all duration-700 ease-out cursor-pointer hover:-translate-y-1 overflow-hidden ${
                    isFocused ? "shadow-2xl border-[#C9A84C] max-w-[420px]" : ""
                  }`}
                >
                  {/* Background quote illustration marks */}
                  <div className="absolute right-3 top-3 text-[#C9A84C]/5 select-none pointer-events-none">
                    <Quote className="w-14 h-14" />
                  </div>

                  <div className="flex flex-col justify-between space-y-4">
                    {/* Rating Stars row */}
                    <div className="flex space-x-1">
                      {[...Array(test.stars)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-gold fill-gold" />
                      ))}
                    </div>

                    <p className="font-sans text-xs md:text-sm text-stone-600 italic leading-relaxed font-light">
                      "{t(test.quoteUz, test.quoteEn)}"
                    </p>

                    <div className="border-t border-stone-100 pt-3 flex justify-between items-end">
                      <div>
                        <h4 className="font-serif text-sm font-bold text-dark">{test.name}</h4>
                        <span className="font-sans text-[9px] tracking-wider text-stone-400 font-semibold block uppercase">
                          {t(test.roleUz, test.roleEn)} · <span className="text-[#C9A84C]">{test.org}</span>
                        </span>
                      </div>

                      {/* Reveal dynamic button if focused to slide bubble back into active orbit */}
                      {isFocused && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setFocusedId(null);
                          }}
                          className="interactive-element bg-[#0A0A0A] text-white hover:bg-[#C9A84C] px-3 py-1.5 text-[8.5px] font-bold tracking-widest rounded-full uppercase duration-300"
                          title={t("Fazo yo'liga qaytarish", "Release back to space")}
                        >
                          {t("YOPISH", "CLOSE")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Mobile reviews deck swiper */
          <div className="w-full max-w-sm flex flex-col items-center space-y-6">
            <div className="relative w-full p-6 bg-white border border-[#C9A84C]/25 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] min-h-[220px] flex flex-col justify-between">
              {/* Backquote emblem overlay background */}
              <div className="absolute right-3 top-3 text-[#C9A84C]/5 select-none pointer-events-none">
                <Quote className="w-14 h-14" />
              </div>

              <div className="flex flex-col justify-between h-full space-y-4">
                {/* Rating stars row */}
                <div className="flex space-x-1">
                  {[...Array(list[mobileIdx].stars)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-gold fill-gold" />
                  ))}
                </div>

                {/* Text quote body */}
                <p className="font-sans text-xs text-stone-600 italic leading-relaxed font-light">
                  "{t(list[mobileIdx].quoteUz, list[mobileIdx].quoteEn)}"
                </p>

                {/* Footer credentials row */}
                <div className="border-t border-stone-100 pt-3 flex justify-between items-end">
                  <div>
                    <h4 className="font-serif text-sm font-bold text-dark">{list[mobileIdx].name}</h4>
                    <span className="font-sans text-[9px] tracking-wider text-stone-400 font-semibold block uppercase">
                      {t(list[mobileIdx].roleUz, list[mobileIdx].roleEn)} · <span className="text-[#C9A84C]">{list[mobileIdx].org}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pager dot navigation controls */}
            <div className="flex space-x-2.5">
              {list.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setMobileIdx(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === mobileIdx ? "w-6 bg-[#C9A84C]" : "w-2 bg-stone-200"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
