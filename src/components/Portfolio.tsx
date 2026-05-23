/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface ProjectData {
  id: string;
  titleUz: string;
  titleEn: string;
  subtitleUz: string;
  subtitleEn: string;
  descriptionUz: string;
  descriptionEn: string;
  tagsUz: string[];
  tagsEn: string[];
  link: string;
  image: string;
}

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentRotationRef = useRef(0);
  const { t, language } = useLanguage();

  const projects: ProjectData[] = [
    {
      id: "proj1",
      titleUz: "AI Chatbot Interfeysi",
      titleEn: "AI Chatbot Interface",
      subtitleUz: "Claude API boshqaruvchisi",
      subtitleEn: "Claude API Orchestrator",
      descriptionUz: "Ko'p formatli fayllarni qabul qilish va semantik so'rovlar asosida tizimlangan JSON ma'lumotlarini ishlab chiqarish uchun mo'ljallangan maxsus aqlli agentlar markazi.",
      descriptionEn: "A custom highly-intelligent agent hub designed to ingest multi-format files and produce structured JSON payloads based on semantic queries.",
      tagsUz: ["AI Vositalari", "React", "Node.js"],
      tagsEn: ["AI Tools", "React", "Node.js"],
      link: "https://github.com",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj2",
      titleUz: "No-code SaaS Boshqaruv Paneli",
      titleEn: "No-code SaaS Dashboard",
      subtitleUz: "Webflow + Airtable yadrosi",
      subtitleEn: "Webflow + Airtable Core",
      descriptionUz: "Foydalanuvchilarni jalb qilish oqimlarini optimallashtirish uchun tarqatilgan marketing ko'rsatkichlari bilan sinxronlashtirilgan chiroyli real vaqtdagi tahliliy panel.",
      descriptionEn: "A gorgeous real-time analytics panel synchronized with distributed marketing metrics to optimize user acquisition streams.",
      tagsUz: ["No-Code", "Airtable", "Webflow"],
      tagsEn: ["No-Code", "Airtable", "Webflow"],
      link: "https://framer.com",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj3",
      titleUz: "SMM Avtomatlashtirish Tizimi",
      titleEn: "SMM Automation System",
      subtitleUz: "n8n + AI Synergy Core",
      subtitleEn: "n8n + AI Synergy Core",
      descriptionUz: "Postlarni rejalashtiruvchi, kontekstli promptlar yoradmidda matnlarni tarjima qiluvchi va asosiy samaradorlik ko'rsatkichlarini hisoboti qiluvchi avtonom agent platformasi.",
      descriptionEn: "An autonomous agent platform scheduling posts, translating copy with contextual prompts, and reporting key performance metrics.",
      tagsUz: ["n8n", "Make.com", "SMM"],
      tagsEn: ["n8n", "Make.com", "SMM"],
      link: "https://make.com",
      image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj4",
      titleUz: "Landing sahifa generatori",
      titleEn: "Landing Page Generator",
      subtitleUz: "Prompt-to-Code Platformasi",
      subtitleEn: "Prompt-to-Code Platform",
      descriptionUz: "Tizimsiz tabiiy promptlardan to'g'ridan-to'g'ri to'liq moslashuvchan landing sahifalarni yaratadigan yangi avlod veb generatori.",
      descriptionEn: "A next-generation generator generating fully responsive landing components straight from unstructured natural prompts.",
      tagsUz: ["Generativ AI", "Vite", "Tailwind"],
      tagsEn: ["Generative AI", "Vite", "Tailwind"],
      link: "https://github.com",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "proj5",
      titleUz: "Shaxsiy Brend Sayti",
      titleEn: "Personal Brand Site",
      subtitleUz: "Framer ijodiy tizimi",
      subtitleEn: "Framer Creative System",
      descriptionUz: "Yaratuvchilar uchun tengsiz konversiya ko'rsatkichlarini taqdim etish uchun nozik mikrozarbalarni o'z ichiga olgan premium minimalist portfolio sayti.",
      descriptionEn: "A premium minimalist portfolio site incorporating subtle micro-interactions to deliver unmatched conversion figures for creators.",
      tagsUz: ["No-Code", "Framer", "UI/UX"],
      tagsEn: ["No-Code", "Framer", "UI/UX"],
      link: "https://framer.com",
      image: "https://images.unsplash.com/photo-1618005198143-e5283b519a7f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Cylinder properties
  const radius = isMobile ? 180 : 350; // TranslateZ radius for the cards in 3D
  const totalCards = projects.length;
  const anglePerCard = 360 / totalCards;

  // Manual rotation helpers
  const handleLeftClick = () => {
    rotateTo(activeIdx - 1);
  };

  const handleRightClick = () => {
    rotateTo(activeIdx + 1);
  };

  const rotateTo = (targetIdx: number) => {
    // Standardize indexes to loop
    const normalizedIdx = (targetIdx % totalCards + totalCards) % totalCards;
    setActiveIdx(normalizedIdx);
    
    // Calculate shortest angular path to snap
    const rotDiff = (targetIdx - activeIdx) * -anglePerCard;
    const targetRot = rotation + rotDiff;

    setRotation(targetRot);
    currentRotationRef.current = targetRot;
  };

  // Touch and Mouse Slide drag rotation trigger actions
  const handleStart = (clientX: number) => {
    setIsDragging(true);
    startX.current = clientX;
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - startX.current;
    
    // Scale horizontal distance to angular degree
    const scaleFactor = 0.25; 
    const dragAngle = deltaX * scaleFactor;
    
    setRotation(currentRotationRef.current + dragAngle);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // Calculate nearest card slot based on total drag angles
    const finalRot = rotation;
    currentRotationRef.current = finalRot;

    // Determine targeted index slot from closest matching degree
    const currentAngle = (-finalRot) % 360;
    const normalizedAngle = (currentAngle + 360) % 360;
    
    let closestCardIndex = Math.round(normalizedAngle / anglePerCard) % totalCards;
    closestCardIndex = (totalCards - closestCardIndex) % totalCards;
    
    setActiveIdx(closestCardIndex);

    // Smoothly snap to that specific card angles
    const targetAngle = -closestCardIndex * anglePerCard;
    const turns = Math.round((finalRot - targetAngle) / 360);
    const snapRot = targetAngle + turns * 360;

    setRotation(snapRot);
    currentRotationRef.current = snapRot;
  };

  // Parallax backdrop scrolling triggers
  useEffect(() => {
    const ScrollTrigger = (window as any).ScrollTrigger;
    const gsap = (window as any).gsap;

    if (!ScrollTrigger || !gsap || !containerRef.current) return;

    // Create a graph parallax panning effect
    gsap.to(containerRef.current, {
      backgroundPosition: "0px 100px",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[110vh] w-full bg-[#FFFFFF] overflow-hidden py-24 flex flex-col justify-center items-center grid-bg select-none border-b border-stone-100"
      id="works-section"
    >
      {/* Background radial soft gold shading */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#C9A84C]/5 to-transparent filter blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col items-center space-y-16 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center space-y-3">
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] font-semibold uppercase block">
            {t("[ PORTFOLIO / ISHLARIM ]", "[ PORTFOLIO / WORKS ]")}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-dark">
            {t("Cheksiz 3D Karusel", "Infinite 3D Reel")}
          </h2>
          <p className="font-sans text-xs text-stone-500 max-w-sm mx-auto font-light leading-relaxed">
            {t("O'rganish uchun chapga/o'ngga sudrang. Loyiha haqida bilish uchun kartaga buring.", "Drag left/right to browse. Hover cards to project detailed structural specs.")}
          </p>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
        </div>

        {/* 3D Cylinder Carousel Outer Container */}
        <div
          className={`relative w-full max-w-[900px] flex items-center justify-center overflow-visible ${isMobile ? "h-[360px]" : "h-[450px]"}`}
          onMouseDown={(e) => handleStart(e.clientX)}
          onMouseMove={(e) => handleMove(e.clientX)}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={(e) => handleStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          onTouchEnd={handleEnd}
          style={{ cursor: isDragging ? "grabbing" : "grab" }}
        >
          {/* 3D Transform Hub */}
          <div
            className={`relative preserve-3d ${isMobile ? "w-[250px] h-[260px]" : "w-[320px] h-[340px]"}`}
            style={{
              perspective: "1200px",
              transformStyle: "preserve-3d"
            }}
          >
            {/* Cylinder rotation drum */}
            <div
              className="absolute inset-0 w-full h-full preserve-3d transition-transform duration-300 ease-out"
              style={{
                transform: `rotateY(${rotation}deg)`,
                transformStyle: "preserve-3d"
              }}
            >
              {projects.map((project, idx) => {
                const cardAngle = idx * anglePerCard;
                const isSelected = idx === activeIdx;

                return (
                  <div
                    key={project.id}
                    className="absolute inset-0 w-full h-full preserve-3d backface-hidden rounded-lg shadow-xl"
                    style={{
                      transform: `rotateY(${cardAngle}deg) translateZ(${radius}px) ${
                        isSelected ? "scale(1.03)" : "scale(0.9) opacity(0.55)"
                      }`,
                      transition: "opacity 0.4s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                      pointerEvents: isSelected ? "auto" : "none"
                    }}
                  >
                    {/* The project card itself */}
                    <div className="relative w-full h-full bg-[#FFFFFF] border border-stone-200 shadow-2xl rounded-lg overflow-hidden flex flex-col justify-between group/card">
                      
                      {/* Image Preview with grayscale hover reveal */}
                      <div className="relative w-full h-[50%] overflow-hidden bg-stone-100">
                        <img
                          src={project.image}
                          alt={t(project.titleUz, project.titleEn)}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale brightness-105 group-hover/card:grayscale-0 transition-all duration-750 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                        
                        <div className="absolute bottom-3 left-4">
                          <span className="font-sans text-[8px] tracking-[0.2em] font-bold text-[#FFFFFF] bg-[#C9A84C] px-2 py-0.5 rounded-sm uppercase">
                            {t(project.subtitleUz, project.subtitleEn)}
                          </span>
                        </div>
                      </div>

                      {/* Content panel */}
                      <div className="h-[50%] p-4 md:p-5 flex flex-col justify-between">
                        <div className="space-y-1">
                          <h3 className="font-serif text-lg md:text-xl font-bold text-dark group-hover/card:text-gold transition-colors duration-300">
                            {t(project.titleUz, project.titleEn)}
                          </h3>
                          <p className="font-sans text-[11px] text-stone-500 leading-relaxed font-light line-clamp-2">
                            {t(project.descriptionUz, project.descriptionEn)}
                          </p>
                        </div>

                        {/* Tech tags and arrow click redirect link */}
                        <div className="flex justify-between items-center border-t border-stone-100 pt-3">
                          <div className="flex gap-1.5 overflow-hidden">
                            {(language === "uz" ? project.tagsUz : project.tagsEn).map((tag) => (
                              <span
                                key={tag}
                                className="font-sans text-[8px] text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="interactive-element text-dark hover:text-gold transition-all duration-300 flex items-center space-x-1 font-sans text-[10px] font-bold tracking-widest uppercase"
                          >
                            <span>{t("OCHISH", "LAUNCH")}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Manual Arrow Controls + Carousel Dots indicators */}
        <div className="flex flex-col items-center space-y-4 pt-4">
          <div className="flex space-x-6 items-center">
            <button
              onClick={handleLeftClick}
              className="interactive-element w-10 h-10 border border-stone-300 hover:border-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 shadow-sm active:scale-95 text-stone-600 hover:text-dark"
              aria-label="Previous Project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {/* Pagination numbers */}
            <div className="font-serif text-sm tracking-wider">
              <span className="text-dark font-bold">0{activeIdx + 1}</span>
              <span className="text-stone-300 mx-1.5">/</span>
              <span className="text-stone-400">0{totalCards}</span>
            </div>

            <button
              onClick={handleRightClick}
              className="interactive-element w-10 h-10 border border-stone-300 hover:border-[#0A0A0A] rounded-full flex items-center justify-center transition-all duration-300 shadow-sm active:scale-95 text-stone-600 hover:text-dark"
              aria-label="Next Project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dots tracker line indicator */}
          <div className="flex space-x-2">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => rotateTo(i)}
                className={`w-1.5 h-1.5 rounded-full duration-300 transition-all ${
                  i === activeIdx ? "w-6 bg-[#C9A84C]" : "bg-stone-200"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
