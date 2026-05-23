/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { BrainCircuit, Code2, Zap, Share2, Compass, Cpu } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface SkillData {
  id: string;
  nameUz: string;
  nameEn: string;
  level: number;
  descriptionUz: string;
  descriptionEn: string;
  ico: any;
  sub: string;
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const [flippedCard, setFlippedCard] = useState<string | null>(null);
  const { t } = useLanguage();

  const skills: SkillData[] = [
    {
      id: "ai",
      nameUz: "AI Promptering",
      nameEn: "AI Prompting",
      level: 95,
      descriptionUz: "Claude 3.5 Sonnet, Gemini 1.5 Pro va GPT-4o modellarida murakkab promptlar daraxtini tuzish, zanjirli kontekst ish oqimlari va tuzilmali JSON tahlil strategiyalarini yozish.",
      descriptionEn: "Writing complex prompting trees, chained context workflows, and structured JSON parsing strategies on Claude 3.5 Sonnet, Gemini 1.5 Pro, and GPT-4o.",
      ico: BrainCircuit,
      sub: "Claude · Gemini · GPT-4"
    },
    {
      id: "web",
      nameUz: "Veb Dasturlash",
      nameEn: "Web Development",
      level: 90,
      descriptionUz: "Maftunkor, yuqori samarali frontend mikroxizmatlar va sahifalarini tezda yaratish hamda ishga tushirish uchun mustahkam Vibe Coding strategiyalarini qo'llash.",
      descriptionEn: "Applying robust Vibe Coding strategies to quickly generate, polish, and launch gorgeous high-performance frontend micro-services and landing cards.",
      ico: Code2,
      sub: "React · TypeScript · Tailwind"
    },
    {
      id: "nocode",
      nameUz: "No-code Vositalari",
      nameEn: "No-code Tools",
      level: 95,
      descriptionUz: "Mijoz talablarini Framer, Webflow, Lovable, Bolt va bubble tizimlarida funktsional mantiqqa bir zumda tarjima qilish.",
      descriptionEn: "Translating customer requirements into functional logic in Framer, Webflow, Lovable, Bolt, and bubble structures instantly.",
      ico: Zap,
      sub: "Framer · Webflow · Lovable"
    },
    {
      id: "smm",
      nameUz: "SMM va Marketing",
      nameEn: "SMM & Marketing",
      level: 85,
      descriptionUz: "Instagram/Telegram uchun kontent strategiyalari, vizual brending aktivlari, avtomatlashtirish skriptlari va barqaror hamjamiyatni kengaytirish uchun to'lov voronkalari tizimini boshqarish.",
      descriptionEn: "Managing content strategies, visual branding assets, automation scripts for Instagram/Telegram, and paid funnel systems for consistent community scaling.",
      ico: Share2,
      sub: "Content · Analytics · funnels"
    },
    {
      id: "uiux",
      nameUz: "UI/UX Dizayn",
      nameEn: "UI/UX Design",
      level: 88,
      descriptionUz: "Zamonaviy minimal bento joylashuvlari, chiroyli interaktiv komponentlar, aniq chiziqli tipografiya va yuqori kontrastli dizayn maketlarini yaratish.",
      descriptionEn: "Crafting modern minimal bento layouts, beautiful interactive components, precise line-work typography systems, and high contrast design layouts.",
      ico: Compass,
      sub: "Figma · Design Systems · Bento"
    },
    {
      id: "auto",
      nameUz: "Ish oqimini Avtomatlashtirish",
      nameEn: "Workflow Automation",
      level: 92,
      descriptionUz: "Ijtimoiy tarmoqlar ko'rsatkichlarini, ma'lumotlar bazasi jadvallarini va sun'iy intellekt avto-javob beruvchilarini avtonom sinxronlashtirish uchun n8n, Make.com va Zapier platformalarida serverless quvurlarini shakllantirish.",
      descriptionEn: "Structuring serverless pipelines on n8n, Make.com, and Zapier to autonomously sync social metrics, database sheets, and AI auto-responders.",
      ico: Cpu,
      sub: "n8n · Make · API Syncs"
    }
  ];

  useEffect(() => {
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;

    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    // Fly-in directions configuration for the holographic grids
    const directions = [
      { x: -300, y: -200, rotate: -25 }, // Top-Left flies from upper-left
      { x: 0, y: -300, rotate: 15 },    // Top-Center flies from overhead 
      { x: 300, y: -200, rotate: 25 },  // Top-Right flies from upper-right
      { x: -300, y: 200, rotate: -15 },  // Bottom-Left flies from lower-left
      { x: 0, y: 300, rotate: -25 },    // Bottom-Center flies from ground
      { x: 300, y: 200, rotate: 15 }     // Bottom-Right flies from lower-right
    ];

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const dir = directions[idx] || { x: 0, y: 200, rotate: 0 };

      // Set initial dispersed state
      gsap.set(card, {
        x: dir.x,
        y: dir.y,
        rotationZ: dir.rotate,
        rotationX: dir.rotate * 0.5,
        scale: 0.7,
        opacity: 0
      });

      // Animate card to standard center slot as user scrolls down
      gsap.to(card, {
        x: 0,
        y: 0,
        rotationZ: 0,
        rotationX: 0,
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 95%",
          end: "top 65%",
          scrub: 1.2
        }
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#F5F5F0] overflow-hidden py-24 px-6 md:px-12 flex flex-col justify-center border-b border-stone-100"
      id="skills-section"
    >
      {/* Decorative vertical blueprint lines */}
      <div className="absolute inset-x-12 inset-y-0 border-l border-r border-[#C9A84C]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full space-y-16 relative z-10">
        <div className="text-center space-y-3">
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] font-semibold uppercase block">
            {t("[ IMKONIYATLAR ]", "[ CAPABILITIES ]")}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-dark">
            {t("Holografik Ko'nikmalar", "Spec Tech Holograms")}
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
        </div>

        {/* Holographic cards structure grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {skills.map((skill, idx) => {
            const Icon = skill.ico;
            return (
              <div
                key={skill.id}
                ref={(el) => {
                  if (el) cardRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (window.innerWidth < 768) {
                    setFlippedCard(flippedCard === skill.id ? null : skill.id);
                  }
                }}
                className="w-full aspect-[4/3] max-h-[280px] perspective-1000 group relative cursor-pointer md:cursor-default"
              >
                {/* 3D rotate-card wrapper */}
                <div 
                  className="relative w-full h-full duration-[800ms] preserve-3d group-hover:[transform:rotateY(180deg)] rounded-lg shadow-[0_15px_35px_rgba(10,10,10,0.02)]"
                  style={{
                    transform: flippedCard === skill.id ? "rotateY(180deg)" : undefined
                  }}
                >
                  
                  {/* RGB Shimmer hover border effect */}
                  <div className="absolute -inset-[1px] bg-gradient-to-tr from-transparent via-transparent to-transparent group-hover:from-[#C9A84C]/60 group-hover:via-[#FFFFFF]/80 group-hover:to-[#0A0A0A]/40 rounded-lg -z-10 transition-all duration-700 blur-[0.5px] animate-pulse" />

                  {/* FRONT CARD (Holographic details) */}
                  <div className="absolute inset-0 bg-[#FFFFFF]/80 backdrop-blur-md border border-[#C9A84C]/15 rounded-lg p-8 flex flex-col justify-between backface-hidden z-20 overflow-hidden">
                    {/* Abstract tech watermarks on background */}
                    <div className="absolute top-0 right-0 w-24 h-24 border-r border-t border-[#C9A84C]/10 rounded-tr-lg" />
                    <div className="absolute -right-4 -bottom-4 font-serif text-[100px] leading-[1] text-[#C9A84C]/3 select-none pointer-events-none">
                      0{idx + 1}
                    </div>

                    <div className="flex justify-between items-start">
                      <div className="rounded-full bg-[#C9A84C]/10 p-4 border border-[#C9A84C]/30 text-[#C9A84C] group-hover:scale-105 group-hover:rotate-6 transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-sans text-[8px] tracking-[0.25em] text-[#C9A84C] font-semibold uppercase bg-[#C9A84C]/5 border border-[#C9A84C]/20 px-2 py-1 rounded-sm">
                        {t("FAOL SINXRON", "ACTIVE SYNC")}
                      </span>
                    </div>

                    <div className="space-y-1 relative">
                      <span className="font-sans text-[9px] tracking-widest text-[#C9A84C] font-medium block uppercase">
                        {skill.sub}
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl font-bold tracking-tight text-dark group-hover:text-gold transition-colors duration-300">
                        {t(skill.nameUz, skill.nameEn)}
                      </h3>
                    </div>

                    {/* Decorative grid pattern line */}
                    <div className="flex justify-between items-center text-[9px] text-gray-400 select-none">
                      <span>{t("KODLASH DIAGRAMMASI", "SPEC-CODING DIAGRAM")}</span>
                      <span>HOLO-V.{idx}B</span>
                    </div>
                  </div>

                  {/* BACK CARD (Metric reveal) */}
                  <div className="absolute inset-0 bg-[#0A0A0A] border border-[#C9A84C]/40 rounded-lg p-6 flex flex-col justify-between rotate-y-180 backface-hidden z-10 overflow-hidden">
                    {/* Aesthetic night blueprint mesh */}
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/90 pointer-events-none" />

                    <div className="flex justify-between items-center z-10">
                      <span className="font-sans text-[9px] tracking-[0.2em] text-[#C9A84C] font-bold uppercase">
                        {t("SPIES KO'RSATKICHI", "SPEC LEVEL CHART")}
                      </span>
                      <span className="font-sans text-[11px] font-bold text-white tracking-wider">
                        {skill.level}% {t("MOSLIK", "MATCH")}
                      </span>
                    </div>

                    {/* Progress details */}
                    <div className="space-y-3 z-10">
                      {/* Metric thick progress bar */}
                      <div className="w-full h-1.5 bg-white/10 overflow-hidden rounded-full border border-white/5">
                        {/* Shimmering width overlay */}
                        <div
                          className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E5C158] transition-all duration-1000 group-hover:w-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      <p className="font-sans text-[11px] md:text-xs text-stone-300 leading-normal font-light">
                        {t(skill.descriptionUz, skill.descriptionEn)}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[8px] text-[#C9A84C] font-semibold tracking-wider select-none z-10 uppercase">
                      <span>{t("SINAPSLAR OCHIQ", "SYNAPSES LIVE")}</span>
                      <span className="text-white">{t("NISHON_KOD", "REVERSE_FLIP_HOVER")}</span>
                    </div>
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
