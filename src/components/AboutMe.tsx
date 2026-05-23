/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

interface NodeData {
  nameUz: string;
  nameEn: string;
  x: number;
  y: number;
  z: number;
  color: number; // hex scalar
}

export default function AboutMe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [typingText, setTypingText] = useState("");
  const keywordLabels = useRef<HTMLDivElement[]>([]);
  const { t, language } = useLanguage();

  // Nodes for our Vibe Coder Mind Map
  const nodesData: NodeData[] = [
    { nameUz: "AI Promptering", nameEn: "AI Prompting", x: -2.2, y: 1.5, z: 0.5, color: 0xC9A84C },
    { nameUz: "Veb San'at", nameEn: "Web Craft", x: 2.2, y: -1.2, z: 0.8, color: 0x0A0A0A },
    { nameUz: "No-code", nameEn: "No-code", x: -1.8, y: -1.8, z: -0.5, color: 0xC9A84C },
    { nameUz: "SMM Brend", nameEn: "SMM Brand", x: 2.4, y: 1.6, z: -1.0, color: 0x0A0A0A },
    { nameUz: "Claude API", nameEn: "Claude API", x: -0.5, y: 2.0, z: -0.2, color: 0xC9A84C },
    { nameUz: "Gemini", nameEn: "Gemini", x: 1.0, y: -2.2, z: 0.3, color: 0xC9A84C },
    { nameUz: "Ijodkorlik", nameEn: "Creativity", x: 0.0, y: 0.0, z: 1.5, color: 0xC9A84C },
  ];

  const fullText = t(
    "Men Muhammad Ali — O'zbekistondan bo'lgan Vibe Coder'man. Men Claude, Gemini va zamonaviy no-code platformalari kabi sun'iy intellekt vositalari yordamida raqamli mahsulotlar yarataman. Mening yondashuvim: AI bilan fikrlash, qalb bilan yaratish.",
    "I'm Muhammad Ali — a Vibe Coder from Uzbekistan. I build digital products using the power of AI tools like Claude, Gemini, and modern no-code platforms. My approach: think with AI, create with soul."
  );

  // Typing Effect
  useEffect(() => {
    let charIndex = 0;
    let timeout: NodeJS.Timeout;

    const typeWriter = () => {
      if (charIndex < fullText.length) {
        setTypingText(fullText.substring(0, charIndex + 1));
        charIndex++;
        timeout = setTimeout(typeWriter, 35);
      }
    };

    // Setup an observer to only type when the card is in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          typeWriter();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, [fullText, language]);

  // Three.js Neural Net Viewport Projective Coordinates mapping
  useEffect(() => {
    const THREE = (window as any).THREE;
    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;

    if (!THREE || !canvasRef.current) return;

    const width = canvasRef.current.clientWidth || window.innerWidth;
    const height = canvasRef.current.clientHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    canvasRef.current.appendChild(renderer.domElement);

    // Create 3D Node Meshes
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);

    const nodeSpheres: any[] = [];
    const sphereGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const goldMaterial = new THREE.MeshBasicMaterial({ color: 0xC9A84C });
    const darkMaterial = new THREE.MeshBasicMaterial({ color: 0x0A0A0A });

    // Instantiation coordinates - initially highly scattered and far out
    const currentPositions: any[] = [];
    const destinationPositions: any[] = [];

    nodesData.forEach((node, i) => {
      const mat = node.color === 0xC9A84C ? goldMaterial : darkMaterial;
      const mesh = new THREE.Mesh(sphereGeo, mat);

      // Highly scattered initial state
      const startX = (Math.random() - 0.5) * 15;
      const startY = (Math.random() - 0.5) * 10;
      const startZ = (Math.random() - 0.5) * 10;

      mesh.position.set(startX, startY, startZ);
      nodeGroup.add(mesh);
      nodeSpheres.push(mesh);

      currentPositions.push(mesh.position);
      destinationPositions.push(new THREE.Vector3(node.x, node.y, node.z));
    });

    // Neural Connective Lines (rendered dynamically)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xC9A84C,
      transparent: true,
      opacity: 0.18,
    });

    const lineGeometries: any[] = [];
    const lines: any[] = [];

    // Create a connection network
    for (let i = 0; i < nodeSpheres.length; i++) {
      for (let j = i + 1; j < nodeSpheres.length; j++) {
        // Only draw lines between some nodes to simulate organic web structure
        if ((i + j) % 2 === 0 || i === 6 || j === 6) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            nodeSpheres[i].position,
            nodeSpheres[j].position,
          ]);
          const lineMesh = new THREE.Line(lineGeo, lineMaterial);
          scene.add(lineMesh);
          lineGeometries.push(lineGeo);
          lines.push(lineMesh);
        }
      }
    }

    // Interactive Floating secondary synapses (tiny dots)
    const backgroundCount = 40;
    const bgGeo = new THREE.BufferGeometry();
    const bgPositions = new Float32Array(backgroundCount * 3);

    for (let i = 0; i < backgroundCount; i++) {
      bgPositions[i * 3] = (Math.random() - 0.5) * 8;
      bgPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      bgPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }

    bgGeo.setAttribute("position", new THREE.BufferAttribute(bgPositions, 3));
    const bgMat = new THREE.PointsMaterial({
      color: 0xC9A84C,
      size: 0.05,
      transparent: true,
      opacity: 0.4,
    });
    const bgPoints = new THREE.Points(bgGeo, bgMat);
    scene.add(bgPoints);

    // ScrollTrigger assembly interpolation
    let assemblyFactor = { value: 0 };
    
    if (ScrollTrigger && gsap) {
      gsap.to(assemblyFactor, {
        value: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: 1.5,
        },
      });
    } else {
      assemblyFactor.value = 1; // absolute fallback
    }

    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Project 3D vector to 2D HTML absolute space
    const projectToScreen = (mesh: any, index: number) => {
      const vector = new THREE.Vector3();
      mesh.getWorldPosition(vector);
      vector.project(camera);

      // Convert projected vector to screen percentage
      const screenX = (vector.x * 0.5 + 0.5) * window.innerWidth;
      const screenY = (-vector.y * 0.5 + 0.5) * window.innerHeight;

      // Update the inline DOM overlay label position
      const labelEl = keywordLabels.current[index];
      if (labelEl) {
        // Check if the node is within view boundaries before displaying
        if (vector.z <= 1) {
          labelEl.style.transform = `translate3d(${screenX}px, ${screenY}px, 0)`;
          labelEl.style.opacity = `${assemblyFactor.value}`;
        } else {
          labelEl.style.opacity = "0";
        }
      }
    };

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Slow idle swinging group rotation
      nodeGroup.rotation.y = Math.sin(time * 0.1) * 0.2 + mouse.x * 0.15;
      nodeGroup.rotation.x = Math.cos(time * 0.1) * 0.15 + mouse.y * 0.15;

      // Interpolate positions from scattered to net coordinates
      nodeSpheres.forEach((sphere, i) => {
        const dest = destinationPositions[i];
        const start = currentPositions[i];

        // Magnetic assembly based on scroll trigger fraction
        sphere.position.x = THREE.MathUtils.lerp(start.x, dest.x + Math.sin(time + i) * 0.15, assemblyFactor.value);
        sphere.position.y = THREE.MathUtils.lerp(start.y, dest.y + Math.cos(time + i * 1.5) * 0.15, assemblyFactor.value);
        sphere.position.z = THREE.MathUtils.lerp(start.z, dest.z + Math.sin(time * 1.5 + i) * 0.1, assemblyFactor.value);

        // Render HTML coordinate alignments
        projectToScreen(sphere, i);
      });

      // Update lines buffer alignment matches
      lines.forEach((line, idx) => {
        line.geometry.setFromPoints([
          lineGeometries[idx].parameters?.points?.[0] || new THREE.Vector3(),
          lineGeometries[idx].parameters?.points?.[1] || new THREE.Vector3(),
        ]);
        // Trigger position updates
        line.geometry.dispose();
        line.geometry = new THREE.BufferGeometry().setFromPoints([
          lineGeometries[idx].userData?.nodeA?.position || line.geometry.attributes.position.array,
          lineGeometries[idx].userData?.nodeB?.position || line.geometry.attributes.position.array,
        ]);
      });

      // Regenerate Line meshes to match animated nodes
      let lineIndex = 0;
      for (let i = 0; i < nodeSpheres.length; i++) {
        for (let j = i + 1; j < nodeSpheres.length; j++) {
          if ((i + j) % 2 === 0 || i === 6 || j === 6) {
            const currentLine = lines[lineIndex];
            if (currentLine) {
              const pts = [nodeSpheres[i].position, nodeSpheres[j].position];
              currentLine.geometry.setFromPoints(pts);
              currentLine.geometry.attributes.position.needsUpdate = true;
            }
            lineIndex++;
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvasRef.current) return;
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
      if (renderer && renderer.domElement && canvasRef.current) {
        try {
          canvasRef.current.removeChild(renderer.domElement);
         } catch (_) {}
      }
      sphereGeo.dispose();
      goldMaterial.dispose();
      darkMaterial.dispose();
      lineMaterial.dispose();
      bgGeo.dispose();
      bgMat.dispose();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[110vh] w-full bg-[#FFFFFF] flex items-center justify-center overflow-hidden py-24 border-b border-stone-100"
      id="about-section"
    >
      {/* 3D Neural Net Canvas Backdrop */}
      <div ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* PROJECTATIVE SCREENSPACE COORDINATE LABELS OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden hidden md:block">
        {nodesData.map((node, i) => (
          <div
            key={node.nameEn}
            ref={(el) => {
              if (el) keywordLabels.current[i] = el;
            }}
            className="absolute left-0 top-0 transition-opacity duration-300 pointer-events-auto shadow-sm select-none"
            style={{ transform: "translate3d(-500px, -500px, 0)", opacity: 0 }}
          >
            {/* Magnetic keyword capsule matching clean gold layout */}
            <div className="bg-white/80 backdrop-blur-md border border-[#C9A84C]/30 px-3 py-1.5 rounded-full flex items-center space-x-1.5 hover:border-dark hover:-translate-y-0.5 transition-all duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
              <span className="font-sans text-[10px] md:text-xs tracking-wider text-dark font-semibold uppercase">
                {t(node.nameUz, node.nameEn)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Overlaid center copy: clean glassmorphic panel */}
      <div className="relative z-20 w-full max-w-2xl px-6">
        <div className="bg-[#FFFFFF]/70 backdrop-blur-xl border border-stone-200/50 p-8 md:p-12 shadow-[0_20px_50px_rgba(10,10,10,0.03)] rounded-lg space-y-6 md:space-y-8 relative overflow-hidden group">
          {/* Accent golden corner markers */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C]" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C]" />

          <div className="space-y-2">
            <span className="font-sans text-[10px] tracking-[0.4em] text-[#C9A84C] font-semibold uppercase block">
              {t("[ HAQIDA ]", "[ ABOUT ]")}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-dark font-medium md:tracking-tight select-text">
              {t("Inson ijodkorligi sun'iy intellekt bilan uchrashganda", "Where Human Creativity Meets Artificial Intelligence")}
            </h2>
          </div>

          {/* Typing interactive biography box */}
          <div className="min-h-[120px] md:min-h-[90px] text-stone-600 font-sans text-sm md:text-base font-light leading-relaxed select-text">
            <span>{typingText}</span>
            <span className="inline-block w-1.5 h-4 bg-gold ml-1 animate-pulse" />
          </div>

          <div className="h-[1px] w-full bg-stone-200/70" />

          {/* Minimal specs grid of stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 md:divide-x md:divide-stone-100">
            <div className="space-y-1">
              <span className="font-serif text-2xl font-bold text-dark block tracking-tight">{t("3+ yil", "3+ Years")}</span>
              <span className="font-sans text-[10px] tracking-widest text-[#C9A84C] font-semibold block uppercase">
                {t("Muntazam Tajriba", "Active Experience")}
              </span>
            </div>
            <div className="space-y-1 md:pl-6">
              <span className="font-serif text-2xl font-bold text-dark block tracking-tight">{t("50+ Loyiha", "50+ Projects")}</span>
              <span className="font-sans text-[10px] tracking-widest text-[#C9A84C] font-semibold block uppercase">
                {t("Muvaffaqiyatli Yetkazilgan", "Delivered Globally")}
              </span>
            </div>
            <div className="space-y-1 md:pl-6">
              <span className="font-serif text-2xl font-bold text-[#C9A84C] block tracking-tight">{t("AI-First", "AI-First")}</span>
              <span className="font-sans text-[10px] tracking-widest text-stone-400 font-semibold block uppercase">
                {t("Yangi avlod ish oqimi", "Next-Gen Workflows")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
