/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { Monitor, Cpu, Settings, LineChart, Layers, HelpCircle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface ServiceData {
  id: string;
  titleUz: string;
  titleEn: string;
  ico: any;
  bulletsUz: string[];
  bulletsEn: string[];
  descriptionUz: string;
  descriptionEn: string;
}

export default function Services() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const { t, language } = useLanguage();

  const services: ServiceData[] = [
    {
      id: "ser1",
      titleUz: "Veb Dasturlash",
      titleEn: "Web Development",
      descriptionUz: "Sun'iy intellekt bilan zamonaviy React texnologiyalarini birlashtirgan tezkor va oqlangan kod yechimlari.",
      descriptionEn: "Fast, elegant code builds using modern React combined with AI generation.",
      ico: Monitor,
      bulletsUz: ["Vibe Coding jadallashtirish", "React + Tailwind moslashuvchanligi", "Optimallashtirilgan Core Web Vitals ko'rsatkichlari"],
      bulletsEn: ["Vibe Coding acceleration", "React + Tailwind responsiveness", "Optimized Core Web Vitals"]
    },
    {
      id: "ser2",
      titleUz: "AI Integratsiyalari",
      titleEn: "AI Integrations",
      descriptionUz: "Mijoz ma'lumotlarini avtonom qayta ishlash uchun Gemini va Claude intellektidan foydalaning.",
      descriptionEn: "Harness Gemini and Claude intelligence to handle client data autonomously.",
      ico: Cpu,
      bulletsUz: ["API ulanish quvurlari", "Tizim promptlarini maxsus sozlash", "Strukturalangan JSON javob analizatorlari"],
      bulletsEn: ["API connectivity pipelines", "Custom system prompts config", "Structured JSON output parsers"]
    },
    {
      id: "ser3",
      titleUz: "No-code Yechimlar",
      titleEn: "No-code Builds",
      descriptionUz: "Mukammal vizual kanvallarda tuzilgan maftunkor interaktiv veb-saytlar.",
      descriptionEn: "Visually striking interactive sites compiled on high fidelity visual canvases.",
      ico: Layers,
      bulletsUz: ["Framer vizual interfeyslari", "Katta miqyosli Webflow loyihalari", "Tezkor vizual o'zgarishlar va yetkazib berish"],
      bulletsEn: ["Framer visual interfaces", "Webflow enterprise instances", "Fast visual revisions & delivery"]
    },
    {
      id: "ser4",
      titleUz: "SMM Strategiya",
      titleEn: "SMM Strategy",
      descriptionUz: "Avtomatlashtirilgan, maxsus brend skriptlari orqali ko'rsatkichlar va mijozlarni saqlab qolishni kengaytiring.",
      descriptionEn: "Scale metrics and client retention via automated, brand-specific scripts.",
      ico: LineChart,
      bulletsUz: ["AI-generated kopirayting", "Vizual shablonlar dizayni", "Ko'p kanalli tarqatish shablonlari"],
      bulletsEn: ["AI-generated copy trees", "Visual template designs", "Multi-channel broadcast templates"]
    },
    {
      id: "ser5",
      titleUz: "Ish oqimini Avtomatlashtirish",
      titleEn: "Workflow Automation",
      descriptionUz: "Serverless va aqlli API ulanishlari yordamida qo'lda ma'lumot kiritishni yo'q qiling.",
      descriptionEn: "Eliminate manual data entries using serverless, smart API nodes.",
      ico: Settings,
      bulletsUz: ["n8n.io tarqatilgan avtomatlashtirish", "Zapier va Make.com ko'priklari", "Avtomatik ma'lumotlar bazasi jurnallari"],
      bulletsEn: ["n8n.io distributed automation", "Zapier and Make.com bridges", "Automatic database logging logs"]
    },
    {
      id: "ser6",
      titleUz: "AI Konsalting",
      titleEn: "AI Consulting",
      descriptionUz: "Ish oqimlaringizni zamonaviy sun'iy intellekt agent imkoniyatlariga moslashtiring.",
      descriptionEn: "Align your operational workflows with modern agent capabilities.",
      ico: HelpCircle,
      bulletsUz: ["Prompt injeneringi darslari", "Asbob-chaqiruv sozlash rejalari", "Integratsiyani amalga oshirish tekshiruvi"],
      bulletsEn: ["Instruction prompting clinics", "Tool-calling setup blueprints", "Integration feasibility checks"]
    }
  ];

  const titleString = t("Muhandislik xizmatlari", "Engineered Services");

  useEffect(() => {
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;

    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Magnetic split-text animation for heading letters
    const letters = headingRef.current?.querySelectorAll(".letter");
    if (letters && letters.length > 0) {
      gsap.fromTo(
        letters,
        {
          opacity: 0,
          scale: 0.2,
          x: () => (Math.random() - 0.5) * 150,
          y: () => (Math.random() - 0.5) * 100,
          rotation: () => (Math.random() - 0.5) * 60,
        },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          rotation: 0,
          duration: 1.2,
          stagger: 0.05,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 90%",
            end: "top 60%",
            scrub: 1,
          },
        }
      );
    }

    // 2. Unfolding Origami crease animation on cards
    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const topFold = card.querySelector(".origami-top");
      const botFold = card.querySelector(".origami-bottom");

      // Initial crease collapsed angles
      gsap.set(topFold, { transformOrigin: "top center", rotationX: -95, opacity: 0 });
      gsap.set(botFold, { transformOrigin: "bottom center", rotationX: 95, opacity: 0 });

      // Build sequential steps timeline
      const t = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          end: "top 68%",
          scrub: 1.2,
        }
      });

      t.to(topFold, {
        rotationX: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      })
      .to(botFold, {
        rotationX: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, "-=0.4");
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#FFFFFF] overflow-hidden py-24 px-6 md:px-12 flex flex-col justify-center border-b border-stone-100"
      id="services-section"
    >
      {/* Absolute decorative blueprint compass grids */}
      <div className="absolute top-10 right-10 w-44 h-44 rounded-full border border-[#C9A84C]/5 select-none pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto w-full space-y-20 relative z-10">
        
        {/* Slit Letter Magnetic Heading */}
        <div className="text-center space-y-4">
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] font-semibold uppercase block">
            {t("[ REAl XIZMATLAR ]", "[ WHAT I ACTUALLY DO ]")}
          </span>
          <h2
            ref={headingRef}
            className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-dark flex justify-center flex-wrap"
          >
            {titleString.split("").map((char, index) => (
              <span
                key={index}
                className="letter inline-block preserve-3d whitespace-pre"
                style={{ display: "inline-block" }}
              >
                {char}
              </span>
            ))}
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
        </div>

        {/* Unfolding Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, idx) => {
            const Icon = service.ico;
            return (
              <div
                key={service.id}
                ref={(el) => {
                  if (el) cardsRef.current[idx] = el;
                }}
                className="w-full text-left bg-transparent rounded-lg"
              >
                {/* 3D folds inner structure box */}
                <div className="relative w-full aspect-[4/3] max-h-[300px] flex flex-col justify-between preserve-3d bg-transparent">
                  
                  {/* TOP CREASE (Fold 1) */}
                  <div className="origami-top h-1/2 bg-[#F5F5F0] border border-stone-200/60 border-b-transparent p-6 md:p-8 flex items-start space-x-4 rounded-t-lg shadow-sm">
                    <div className="rounded-full bg-white p-3 border border-stone-200 text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <span className="font-sans text-[9px] tracking-widest text-[#C9A84C] font-semibold block uppercase">
                        {t("YECHIM", "SOLUTIONS")} [ 0{idx + 1} ]
                      </span>
                      <h3 className="font-serif text-lg md:text-xl font-bold tracking-tight text-dark">
                        {t(service.titleUz, service.titleEn)}
                      </h3>
                      <p className="font-sans text-[11px] text-stone-500 font-light leading-normal pr-4">
                        {t(service.descriptionUz, service.descriptionEn)}
                      </p>
                    </div>
                  </div>

                  {/* BOTTOM CREASE (Fold 2 - Unfolds matching top crease) */}
                  <div className="origami-bottom h-1/2 bg-[#FFFFFF] border border-stone-200/60 border-t border-t-stone-200/40 p-6 md:p-8 flex flex-col justify-between rounded-b-lg shadow-md">
                    <div className="space-y-1.5 md:space-y-2 mt-[-10px]">
                      {(language === "uz" ? service.bulletsUz : service.bulletsEn).map((bullet) => (
                        <div key={bullet} className="flex items-center space-x-2 text-stone-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                          <span className="font-sans text-[10.5px] font-light tracking-wide">{bullet}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-[8px] text-gray-400 select-none pt-2 border-t border-stone-100 uppercase">
                      <span>{t("FIZIK QATLAM KREASI", "RIGID PHYSICS CREASE")}</span>
                      <span className="text-[#C9A84C] font-bold">{t("YOYILDI", "UNFOLDED")}</span>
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
