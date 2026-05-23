/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface HeroBookProps {
  onExploreClick: () => void;
}

export default function HeroBook({ onExploreClick }: HeroBookProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const rightPageRef = useRef<HTMLDivElement>(null);
  const leftPageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isClosed, setIsClosed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mousePosRef = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const [avatar, setAvatar] = useState(() => {
    return localStorage.getItem("user_avatar") || "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=600";
  });

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setAvatar(reader.result);
          localStorage.setItem("user_avatar", reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle subtle mouse parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      const y = (clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      const coords = { x, y };
      setMousePos(coords);
      mousePosRef.current = coords;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    // 1. Initialize ambient dust particles in background using Three.js
    const THREE = (window as any).THREE;
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;

    if (!THREE || !canvasContainerRef.current) return;

    const width = canvasContainerRef.current.clientWidth || window.innerWidth;
    const height = canvasContainerRef.current.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    canvasContainerRef.current.appendChild(renderer.domElement);

    // Golden dust particles
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 15;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    // Simple dot texture for dust motes
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const ctx = pCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(201, 168, 76, 0.6)");
      grad.addColorStop(1, "rgba(201, 168, 76, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.Texture(pCanvas);
    texture.needsUpdate = true;

    const particleMat = new THREE.PointsMaterial({
      size: 0.15,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Animation variables for Three.js
    let animId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const elapsedTime = clock.getElapsedTime();

      // Slow drift & waving representing dust in a quiet sun-lit room
      const pos = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] -= 0.004; // fall slowly
        pos[i * 3] += Math.sin(elapsedTime + i) * 0.002; // drift side to side

        // resets
        if (pos[i * 3 + 1] < -5) {
          pos[i * 3 + 1] = 5;
          pos[i * 3] = (Math.random() - 0.5) * 15;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Rotate camera angle slightly based on mouse pos ref
      const currentMouse = mousePosRef.current;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, currentMouse.x * 0.8, 0.05);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, -currentMouse.y * 0.8, 0.05);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    tick();

    // Responsive Canvas resizing
    const handleResize = () => {
      if (!canvasContainerRef.current) return;
      const w = canvasContainerRef.current.clientWidth;
      const h = canvasContainerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 2. Page Turn Roll triggers via GSAP and ScrollTrigger
    let pageTurnTimeline: any = null;
    let mm: any = null;
    let timerId: any = null;

    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      mm = gsap.matchMedia();

      timerId = setTimeout(() => {
        if (!sectionRef.current || !rightPageRef.current || !leftPageRef.current || !bookRef.current) return;

        mm.add("(min-width: 768px)", () => {
          pageTurnTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom+=150% top",
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
              onUpdate: (self: any) => {
                // Close the book when scroll hits 85%
                if (self.progress > 0.8) {
                  setIsClosed(true);
                } else {
                  setIsClosed(false);
                }
              }
            }
          });

          // Target the page flip
          pageTurnTimeline.to(rightPageRef.current, {
            rotateY: -175,
            xPercent: -50,
            scaleX: 0.95,
            skewY: -4,
            ease: "none",
            duration: 1,
          });

          // Subtle shadow overlay showing page fold gradient density
          pageTurnTimeline.fromTo(leftPageRef.current, 
            { filter: "brightness(1)" },
            {
              filter: "brightness(0.85)",
              duration: 0.5,
              ease: "none"
            }, 
            0
          );

          // Book shrinkage close animation (Easter Egg element setup)
          pageTurnTimeline.to(bookRef.current, {
            scale: 0.1,
            yPercent: -100,
            xPercent: 120,
            opacity: 0,
            duration: 0.5,
          });
          
          ScrollTrigger.refresh();
        });

        // Safe state on mobile matching
        mm.add("(max-width: 767px)", () => {
          setIsClosed(false);
        });
      }, 150);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
      if (timerId) clearTimeout(timerId);

      if (mm) {
        mm.revert();
      }

      if (pageTurnTimeline) {
        pageTurnTimeline.kill();
      }
      
      const st = (window as any).ScrollTrigger;
      if (st) {
        const activeTriggers = st.getAll();
        activeTriggers.forEach((trigger: any) => {
          if (trigger.trigger === sectionRef.current) {
            trigger.kill();
          }
        });
      }

      if (renderer && renderer.domElement && canvasContainerRef.current) {
        try {
          canvasContainerRef.current.removeChild(renderer.domElement);
        } catch (_) {}
      }
      particleGeo.dispose();
      particleMat.dispose();
      texture.dispose();
    };
  }, []);

  // Handle inline styling for soft mouse-tilting parallax
  const tiltStyle = {
    transform: `rotateX(${-mousePos.y * 8}deg) rotateY(${mousePos.x * 12}deg)`,
    transition: "transform 0.15s ease-out"
  };

  const reOpenBook = () => {
    // Scrolls back up to open the book again
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-white flex items-center justify-center overflow-hidden py-12 md:py-24"
      id="hero-section"
    >
      {/* 3D Dust Canvas layer */}
      <div ref={canvasContainerRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Header watermark brand text floating in white space */}
      <div className="absolute top-10 left-10 z-10 hidden md:block select-none pointer-events-none">
        <span className="font-serif text-[11px] tracking-[0.3em] text-[#C9A84C] font-semibold">
          MUHAMMAD ALI NOSIROV
        </span>
      </div>

      <div className="absolute top-10 right-10 z-20 hidden md:flex gap-4 text-xs font-semibold tracking-widest text-[#0A0A0A]">
        <button
          onClick={() => {
            const el = document.getElementById("about-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hover:text-gold transition-colors duration-200"
        >
          {t("HAQIDA", "ABOUT")}
        </button>
        <button
          onClick={() => {
            const el = document.getElementById("skills-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hover:text-gold transition-colors duration-200"
        >
          {t("KO'NIKMALAR", "SKILLS")}
        </button>
        <button
          onClick={() => {
            const el = document.getElementById("works-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hover:text-gold transition-colors duration-200"
        >
          {t("LOYIHALAR", "WORKS")}
        </button>
        <button
          onClick={() => {
            const el = document.getElementById("contact-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="hover:text-gold transition-colors duration-200"
        >
          {t("ALOQA", "CONTACT")}
        </button>
      </div>

      {/* Realist interactive 3D book centered */}
      <div
        ref={bookRef}
        style={isMobile ? {} : tiltStyle}
        className="relative z-10 w-full max-w-[940px] px-4 md:px-0 md:aspect-[16/10] md:max-h-[580px] h-auto flex justify-center items-center perspective-1000"
      >
        {/* Shadow floor base */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] h-8 bg-black/5 filter blur-xl rounded-full pointer-events-none hidden md:block" />

        {/* 3D Book Layout: Spine acts as center hinging axis */}
        <div className="relative w-full h-auto md:h-full flex flex-col md:flex-row justify-between bg-transparent preserve-3d gap-6 md:gap-0">
          
          {/* LEFT PAGE (Static anchor) */}
          <div
            ref={leftPageRef}
            style={{ filter: "brightness(1)" }}
            className="w-full md:w-1/2 h-auto md:h-full bg-[#FFFFFF] border-b md:border-b-0 md:border-r border-[#EEEEEE] rounded-2xl md:rounded-r-none md:rounded-l-lg shadow-[0_15px_30px_rgba(0,0,0,0.04)] md:shadow-[-15px_15px_30px_rgba(0,0,0,0.08)] flex flex-col justify-between p-6 md:p-12 relative overflow-hidden"
          >
            {/* Subtle paper canvas textures, borders, and page margin line */}
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-[#F2F2EC]/30 hidden md:block" />
            <div className="absolute inset-y-0 left-6 bg-red-100/40 w-[1px] hidden md:block" />

            {/* Micro layout content inside left page */}
            <div className="flex justify-between items-center text-[10px] text-gray-400 select-none">
              <span>{t("PORTFOLIO BIRINCHI BOB", "PORTFOLIO CHAPTER I")}</span>
              <span>{t("INDEKS: HISS", "INDEX: VIBE")}</span>
            </div>

            {/* Profile circular portrait or elegant placeholder illustration with luxury shadow */}
            <div className="my-auto flex flex-col items-center justify-center space-y-4">
              <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                {/* Outer decorative golden spinning frame */}
                <div className="absolute -inset-1.5 rounded-full border border-gold/40 animate-spin group-hover:border-gold/80 transition-colors" style={{ animationDuration: "12s" }} />
                <div className="absolute -inset-2.5 rounded-full border border-dashed border-gold/15 animate-spin group-hover:border-gold/35 transition-colors" style={{ animationDuration: "25s" }} />

                {/* Main image avatar */}
                <div className="relative w-36 h-36 md:w-52 md:h-52 rounded-full overflow-hidden border-2 border-white shadow-2xl bg-gradient-to-tr from-stone-100 via-white to-stone-50 flex items-center justify-center">
                  <img
                    src={avatar}
                    alt="Muhammad Ali Portrait"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  {/* Interactive hover upload filter overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-300">
                    <Camera className="w-6 h-6 mb-1 text-gold-light animate-pulse" />
                    <span className="font-sans text-[8px] tracking-[0.2em] uppercase text-white font-medium">
                      {t("O'zgartirish", "Change Image")}
                    </span>
                  </div>

                  {/* Decorative caption */}
                  <div className="absolute bottom-2 inset-x-0 mx-auto w-32 bg-black/75 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-full text-center">
                    <span className="font-sans text-[8px] text-white tracking-[0.25em] font-medium uppercase select-none">
                      VIBE CODER
                    </span>
                  </div>
                </div>

                {/* Hidden native input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              <div className="text-center md:pt-4">
                <span className="font-serif italic text-base md:text-xl text-stone-500 font-light block">
                  {t('"AI bilan o\'yla, qalb bilan yarat"', '"Think with AI, build with soul"')}
                </span>
                <span className="font-sans text-[9px] tracking-widest text-[#C9A84C] font-semibold block uppercase mt-1">
                  {t("O'zbekiston · Kreativ Texnolog", "Uzbekistan · Creative Technologist")}
                </span>
              </div>
            </div>

            <div className="flex justify-between text-[9px] text-stone-400 select-none">
              <span>{t("©2025 BARCHA HUQUQLAR HIMOAYALANGAN - M.A.N.", "©2025 ALL RIGHTS RESERVED - M.A.N.")}</span>
              <span>P. 01</span>
            </div>
          </div>

          {/* PAGE SPINE (Subtle shadows where pages fold together) */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-4 bg-gradient-to-r from-stone-300 via-stone-100 to-stone-300 z-20 shadow-inner hidden md:block" />

          {/* RIGHT PAGE (Turns on scroll to open section underneath) */}
          <div
            ref={rightPageRef}
            className="w-full md:w-1/2 h-auto md:h-full bg-[#FFFFFF] rounded-2xl md:rounded-l-none md:rounded-r-lg shadow-[0_15px_30px_rgba(0,0,0,0.04)] md:shadow-[15px_15px_30px_rgba(0,0,0,0.08)] flex flex-col justify-between p-6 md:p-12 relative overflow-hidden preserve-3d origin-left z-10"
          >
            {/* Subtle shadow where it connects to the spine */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-l from-transparent to-[#F2F2EC]/30 hidden md:block" />

            <div className="flex justify-between items-center text-[10px] text-gray-400 select-none">
              <span>{t("MANIFEST", "MANIFESTO")}</span>
              <span>P. 02</span>
            </div>

            {/* Typography content: Muhammad Ali Nosirov */}
            <div className="my-auto flex flex-col justify-center space-y-4 md:space-y-6">
              <div className="space-y-1">
                <span className="font-sans text-[11px] font-semibold tracking-[0.3em] text-[#C9A84C] block uppercase">
                  MUHAMMAD ALI NOSIROV
                </span>
                <h1 className="font-serif text-3xl md:text-[44px] leading-[1.1] font-bold text-dark tracking-tight">
                  {t("Yaratish. Boshqarish.", "Design. Orchestrate.")}<br />
                  <span className="italic font-light">Vibe Code.</span>
                </h1>
              </div>

              <div className="h-[1px] w-12 bg-[#0A0A0A]/10" />

              <p className="font-sans text-xs md:text-sm text-stone-600 leading-relaxed font-light">
                {t("Vibe Coder · AI Mutaxassisi · Veb va No-kod. Men shunchaki kod yozmayman — men intellektni boshqaraman. Ertangi kun veb-saytlarini AI, ijodkorlik va cheksiz imkoniyatlar bilan quryapman.", "Vibe Coder · AI Specialist · Web & No-code. I don't just write code — I orchestrate intelligence. Building tomorrow's web with AI, creativity, and zero limits.")}
              </p>

              {/* Minimal Call to Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={onExploreClick}
                  className="interactive-element group inline-flex items-center justify-between text-[11px] font-semibold tracking-widest text-[#FFFFFF] bg-[#0A0A0A] border border-[#0A0A0A] hover:bg-transparent hover:text-[#0A0A0A] px-5 py-3 transition-all duration-300 ease-out text-left uppercase"
                >
                  {t("Ishlarimni ko'rish", "View My Work")}
                  <span className="ml-3 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById("contact-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="interactive-element inline-flex items-center justify-center text-[11px] font-semibold tracking-widest text-[#0A0A0A] bg-transparent border border-[#0A0A0A]/20 hover:border-[#0A0A0A] px-5 py-3 transition-all duration-300 ease-out uppercase"
                >
                  {t("Bog'lanish", "Contact Me")}
                </button>
              </div>
            </div>

            {/* Mini tagline bottom */}
            <div className="flex justify-between items-center select-none">
              <span className="font-serif italic text-[11px] text-stone-400">
                {t("Insoniy ijod va Gemini 3.5 yoradmidda yaratildi", "Created with human touch & Gemini 3.5")}
              </span>
              <span className="font-sans text-[9px] tracking-[0.2em] text-[#C9A84C] font-semibold">
                {t("UZB // AI", "UZB // AI")}
              </span>
            </div>
          </div>
          
        </div>
      </div>

      {/* EASTER EGG NAVIGATION FLAGGING ICON (Shrinks from the open book to float in upper right!) */}
      {isClosed && (
        <button
          onClick={reOpenBook}
          className="fixed top-24 right-8 z-40 bg-white border border-stone-200/80 hover:border-gold p-3 rounded-full flex items-center justify-center group shadow-md transition-all duration-500 hover:scale-105 active:scale-95"
          title={t("Kitobini ochish", "Open Manifesto Book")}
        >
          {/* Circular miniature open book vector icon */}
          <div className="relative w-5 h-5 flex items-center justify-center">
            {/* Pages illustration */}
            <div className="absolute left-[3px] w-2 h-4 border-l border-y border-stone-400 rounded-l-sm group-hover:bg-[#C9A84C]/10 transition-all duration-300" />
            <div className="absolute right-[3px] w-2 h-4 border-r border-y border-stone-400 rounded-r-sm group-hover:scale-x-[-1] transition-all duration-300" />
            <div className="w-[1px] h-4 bg-[#C9A84C]" />
          </div>
          <span className="max-w-0 overflow-hidden font-sans text-[8px] tracking-[0.15em] font-semibold text-stone-500 uppercase group-hover:max-w-xs group-hover:ml-2 transition-all duration-500">
            {t("KITOB", "BOOK OPEN")}
          </span>
        </button>
      )}

      {/* Dynamic bottom absolute scroll cue indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none select-none z-10 hidden md:flex">
        <span className="font-sans text-[9px] tracking-widest text-stone-400 font-medium">{t("VARAQLASH UCHUN SCROLL QILING", "SCROLL TO FLIP")}</span>
        <div className="w-[1px] h-8 bg-[#C9A84C]/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#C9A84C] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
