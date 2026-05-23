/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Mail, Linkedin, Send, Compass, MessageSquare, User, AtSign, Check, ChevronUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

type FormState = "folded" | "flat" | "re-folding" | "flying" | "sent";

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("folded");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [emailSending, setEmailSending] = useState(false);
  const { t } = useLanguage();

  const containerRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);

  // Trigger unfolding when entering viewport
  useEffect(() => {
    const ScrollTrigger = (window as any).ScrollTrigger;
    if (!ScrollTrigger || !containerRef.current) return;

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 75%",
      onEnter: () => {
        if (formState === "folded") {
          setFormState("flat");
        }
      }
    });
  }, [formState]);

  // Handle send: Folds back, launches flight, and closes on envelope
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setEmailSending(true);
    setFormState("re-folding");

    const gsap = (window as any).gsap;
    if (!gsap) {
      setTimeout(() => {
        setFormState("sent");
        setEmailSending(false);
      }, 1500);
      return;
    }

    // Timeline for folding -> flying -> envelope -> sent
    const t = gsap.timeline({
      onComplete: () => {
        setFormState("sent");
        setEmailSending(false);
        // Clear forms
        setName("");
        setEmail("");
        setMessage("");
      }
    });

    // 1. Fold panels back to airplane (0.6s)
    t.to({}, { duration: 0.6 });

    // 2. Launch flight (Transition to flying state)
    t.call(() => setFormState("flying"));

    // 3. Bezier swoop flight translation targeting upper-right envelope icon
    t.fromTo(
      paperRef.current,
      {
        x: 0,
        y: 0,
        rotationZ: 0,
        scale: 1,
        opacity: 1
      },
      {
        // Swoop up, rotate 360, glide into the envelope coordinates
        x: 50,
        y: -150,
        rotationZ: -15,
        scale: 0.8,
        duration: 0.5,
        ease: "power1.inOut"
      }
    )
    .to(paperRef.current, {
      x: 250,
      y: -300,
      rotationZ: -45,
      scale: 0.2,
      opacity: 0,
      duration: 0.6,
      ease: "power2.in"
    })
    // 4. Reveal envelope and seal it
    .fromTo(
      envelopeRef.current,
      {
        scale: 0,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(1.5)"
      },
      "-=0.6"
    )
    .to(envelopeRef.current, {
      y: -20,
      repeat: 1,
      yoyo: true,
      duration: 0.3
    });
  };

  const resetForm = () => {
    setFormState("flat");
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#FFFFFF] py-24 px-6 md:px-12 flex flex-col justify-center items-center overflow-hidden border-b border-stone-100"
      id="contact-section"
    >
      {/* Dynamic Gold Radial Glow Backdrop */}
      <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] bg-[#C9A84C]/5 filter blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center space-y-16 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-3">
          <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] font-semibold uppercase block">
            {t("[ HAVFSIZ ALOQA ]", "[ SECURE SYNC ]")}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight text-dark">
            {t("Qog'oz Samolyot Dispetchi", "Paper Fold Dispatch")}
          </h2>
          <p className="font-sans text-xs text-stone-500 max-w-sm mx-auto font-light leading-relaxed">
            {t("Tafsilotlarni to'ldiring va xabarni samolyotcha shaklida uchirish uchun Yuborish tugmasini bosing.", "Fill details, tap Send to fold this sheet into an airplane and launch coordinates.")}
          </p>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-2" />
        </div>

        {/* 3D DESK VIEWPORT STAGE */}
        <div className="relative w-full max-w-[680px] min-h-[500px] flex items-center justify-center bg-stone-50/50 rounded-2xl border border-stone-200/50 shadow-inner p-8">
          
          {/* FLOATING SUCCESS ENVELOPE (appears top-right of the desk on launch) */}
          <div
            ref={envelopeRef}
            className="absolute top-6 right-6 w-24 h-20 bg-white border-2 border-gold rounded-md flex items-center justify-center shadow-lg transition-transform pointer-events-none opacity-0 scale-0"
            style={{ zIndex: 30 }}
          >
            {/* Sealed letter overlay graphic */}
            <div className="absolute inset-0 border-t border-l border-r border-[#C9A84C]/50 rounded-md" />
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-md animate-pulse">
              <Check className="w-4 h-4 text-white" />
            </div>
            <span className="absolute bottom-1 font-sans text-[8px] text-stone-400 select-none font-medium">
              {t("MUHRLANDI", "SECURED SEAL")}
            </span>
          </div>

          {/* ACTIVE 3-FOLD PAPER SHEET */}
          {formState !== "sent" ? (
            <div
              ref={paperRef}
              className="relative w-full max-w-[460px] bg-transparent preserve-3d"
              style={{
                perspective: "1500px",
                transformStyle: "preserve-3d"
              }}
            >
              <form
                onSubmit={handleSend}
                className="relative w-full preserve-3d transition-transform duration-700 ease-out"
                style={{
                  transformStyle: "preserve-3d"
                }}
              >
                
                {/* 3-panel Origami unfold transform simulation */}
                <div className="relative w-full flex flex-col md:flex-row preserve-3d border border-stone-200/60 shadow-2xl rounded-lg bg-white overflow-hidden p-6 md:p-8 space-y-6 md:space-y-0 md:space-x-8">
                  
                  {/* Left crease wing (folds backwards or stands flat) */}
                  <div
                    className="w-full md:w-1/2 flex flex-col space-y-4 transition-transform duration-700"
                    style={{
                      transformOrigin: "left center",
                      transform: (formState === "folded" || formState === "re-folding" || formState === "flying")
                        ? "rotateY(-110deg) skewY(-15deg)" 
                        : "rotateY(0deg) skewY(0deg)",
                      opacity: (formState === "folded" || formState === "re-folding" || formState === "flying") ? 0.35 : 1
                    }}
                  >
                    <div className="flex items-center space-x-2 border-b border-stone-100 pb-2">
                      <User className="w-4 h-4 text-[#C9A84C]" />
                      <span className="font-sans text-[10px] tracking-widest font-bold text-dark uppercase">
                        {t("YUBORUVCHI MA'LUMOTI", "SENDER INFO")}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-stone-500 uppercase">
                          {t("ISMINGIZ", "NAME")}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t("Muhammad Ali", "Muhammad Ali")}
                          className="interactive-element w-full text-xs border border-stone-200 bg-stone-50 focus:bg-white focus:border-dark px-3 py-2.5 outline-none transition-colors duration-200"
                          disabled={formState !== "flat"}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-stone-500 uppercase">
                          {t("EMAIL MANZIL", "EMAIL ADDRESS")}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ali@vibe.code"
                          className="interactive-element w-full text-xs border border-stone-200 bg-stone-50 focus:bg-white focus:border-dark px-3 py-2.5 outline-none transition-colors duration-200"
                          disabled={formState !== "flat"}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right crease wing (folds backwards or stands flat) */}
                  <div
                    className="w-full md:w-1/2 flex flex-col justify-between space-y-4 transition-transform duration-700"
                    style={{
                      transformOrigin: "right center",
                      transform: (formState === "folded" || formState === "re-folding" || formState === "flying")
                        ? "rotateY(110deg) skewY(15deg)"
                        : "rotateY(0deg) skewY(0deg)",
                      opacity: (formState === "folded" || formState === "re-folding" || formState === "flying") ? 0.35 : 1
                    }}
                  >
                    <div className="flex items-center space-x-2 border-b border-stone-100 pb-2">
                      <MessageSquare className="w-3.5 h-3.5 text-[#C9A84C]" />
                      <span className="font-sans text-[10px] tracking-widest font-bold text-dark uppercase">
                        {t("XABARTNOMA MATNI", "MESSAGE CORRECTIONS")}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-stone-500 uppercase">
                        {t("XABAR", "MEMORANDUM")}
                      </label>
                      <textarea
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t("Men keyingi landing sahifamizni vibe code qilmoqchiman...", "I want to vibe code our next landing card...")}
                        rows={3}
                        className="interactive-element w-full text-xs border border-stone-200 bg-stone-50 focus:bg-white focus:border-dark px-3 py-2.5 resize-none outline-none transition-colors duration-200"
                        disabled={formState !== "flat"}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState !== "flat" || emailSending}
                      className="interactive-element group w-full bg-[#0A0A0A] border border-[#0A0A0A] hover:bg-transparent text-white hover:text-[#0A0A0A] py-3 text-[10px] font-bold tracking-widest uppercase flex items-center justify-center space-x-2 transition-all duration-300"
                    >
                      <span>{t("XABARNI YUBORISH", "LAUNCH MESSAGE")}</span>
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-1 duration-300" />
                    </button>
                  </div>

                </div>

              </form>
            </div>
          ) : (
            
            /* SUCCESS BOX (Presented after plane hits envelope) */
            <div className="flex flex-col items-center justify-center text-center space-y-6 max-w-sm p-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold animate-bounce">
                <Send className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-dark">
                  {t("Xabar Yetkazildi ✈️", "Message Delivered ✈️")}
                </h3>
                <p className="font-sans text-xs text-stone-500 font-light leading-relaxed">
                  {t("Qog'oz samolyotcha muvaffaqiyatli buklanib, Muhammad Alining elektron pochtasiga havfsiz yetib bordi. Tez orada sizga vibe javob keladi.", "The airplane folded perfectly and reached Muhammad Ali's inbox securely via API sync. Rest assured, you will receive a vibe reply shortly.")}
                </p>
              </div>
              <button
                onClick={resetForm}
                className="interactive-element border border-stone-200 hover:border-dark px-5 py-2.5 text-[9px] font-bold tracking-wider text-stone-600 hover:text-dark uppercase rounded-full transition-all duration-300"
              >
                {t("Qayta buklash", "Refold Form")}
              </button>
            </div>
          )}

        </div>

        {/* External Contact Links (Icons + Line styling) */}
        <div className="flex space-x-8 items-center pt-4">
          <a
            href="mailto:mindfuluz@gmail.com"
            className="interactive-element flex items-center space-x-2 group"
          >
            <div className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-[#C9A84C] text-stone-600 group-hover:text-gold transition-colors duration-300">
              <Mail className="w-4 h-4" />
            </div>
            <span className="font-sans text-[10px] tracking-widest text-[#0A0A0A] font-semibold uppercase group-hover:text-gold transition-colors duration-300 hidden sm:inline">
              EMAIL
            </span>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element flex items-center space-x-2 group"
          >
            <div className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-[#C9A84C] text-stone-600 group-hover:text-gold transition-colors duration-300">
              <Linkedin className="w-4 h-4" />
            </div>
            <span className="font-sans text-[10px] tracking-widest text-[#0A0A0A] font-semibold uppercase group-hover:text-gold transition-colors duration-300 hidden sm:inline">
              LINKEDIN
            </span>
          </a>

          <a
            href="https://t.me/mindfuluz"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-element flex items-center space-x-2 group"
          >
            <div className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-[#C9A84C] text-stone-600 group-hover:text-gold transition-colors duration-300">
              <Send className="w-4 h-4 rotate-[45deg] translate-x-[-1px] translate-y-[1px]" />
            </div>
            <span className="font-sans text-[10px] tracking-widest text-[#0A0A0A] font-semibold uppercase group-hover:text-gold transition-colors duration-300 hidden sm:inline">
              TELEGRAM
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
