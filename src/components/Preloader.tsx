/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [hasFinished, setHasFinished] = useState(false);
  const [maText, setMaText] = useState("");

  useEffect(() => {
    // 1. Typing effect for "MA"
    const textToType = "MA";
    let textIndex = 0;
    const typingInterval = setInterval(() => {
      if (textIndex < textToType.length) {
        setMaText(textToType.substring(0, textIndex + 1));
        textIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 450);

    // 2. Loading Counter progress
    const duration = 2800; // ~2.8 seconds
    const intervalTime = 30;
    let currentProgress = 0;
    const increment = (100 / (duration / intervalTime));

    const progressInterval = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        setProgress(100);
        triggerExplosionAndFinish();
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, intervalTime);

    // 3. Three.js Golden Particle Sphere Simulation
    const THREE = (window as any).THREE;
    const gsap = (window as any).gsap;

    if (!THREE || !mountRef.current) return;

    const width = mountRef.current.clientWidth || window.innerWidth;
    const height = mountRef.current.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Particles creation
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const targetPositions = new Float32Array(particleCount * 3);

    // Populate initial random scattered positions and target sphere positions
    for (let i = 0; i < particleCount; i++) {
      const idx = i * 3;

      // Randomly scattered in a large cube
      initialPositions[idx] = (Math.random() - 0.5) * 15;
      initialPositions[idx + 1] = (Math.random() - 0.5) * 15;
      initialPositions[idx + 2] = (Math.random() - 0.5) * 15;

      // Sphere surface coordinates (Radius = 1.6)
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.6;

      targetPositions[idx] = r * Math.sin(phi) * Math.cos(theta);
      targetPositions[idx + 1] = r * Math.sin(phi) * Math.sin(theta);
      targetPositions[idx + 2] = r * Math.cos(phi);

      // Start position equals initial scattered position
      positions[idx] = initialPositions[idx];
      positions[idx + 1] = initialPositions[idx + 1];
      positions[idx + 2] = initialPositions[idx + 2];
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Custom shader or particle texture (using canvas to draw a small circular gold glow particle)
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d");
    if (pCtx) {
      const gradient = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(201, 168, 76, 1)");
      gradient.addColorStop(0.3, "rgba(201, 168, 76, 0.8)");
      gradient.addColorStop(1, "rgba(201, 168, 76, 0)");
      pCtx.fillStyle = gradient;
      pCtx.fillRect(0, 0, 16, 16);
    }

    const texture = new THREE.Texture(pCanvas);
    texture.needsUpdate = true;

    const material = new THREE.PointsMaterial({
      size: 0.08,
      map: texture,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      color: 0xC9A84C,
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    let animationId: number;
    let isExploded = false;
    let explosionFactor = 0;

    // Animation Loop
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const posAttr = geometry.attributes.position;
      const currentProgressRatio = Math.min(currentProgress / 100, 1.0);

      // Sphere rotation speed
      particleSystem.rotation.y += 0.005;
      particleSystem.rotation.x += 0.002;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;

        // Transition from initial scattered positions to sphere positions based on progress
        let t = currentProgressRatio;
        // Add slight unique phase delay to each particle for asynchronous gathering effect
        const particlePhase = (i / particleCount) * 0.15;
        const localT = Math.max(0, Math.min(1, (t - particlePhase) / (1 - particlePhase || 1)));

        // Ease-out Cubic interpolation
        const ease = 1 - Math.pow(1 - localT, 3);

        if (!isExploded) {
          posAttr.array[idx] = THREE.MathUtils.lerp(initialPositions[idx], targetPositions[idx], ease);
          posAttr.array[idx + 1] = THREE.MathUtils.lerp(initialPositions[idx + 1], targetPositions[idx + 1], ease);
          posAttr.array[idx + 2] = THREE.MathUtils.lerp(initialPositions[idx + 2], targetPositions[idx + 2], ease);
        } else {
          // Explode outwards from center
          const dirX = targetPositions[idx];
          const dirY = targetPositions[idx + 1];
          const dirZ = targetPositions[idx + 2];

          // Move outwards along normal vectors
          posAttr.array[idx] = targetPositions[idx] + dirX * explosionFactor * 5;
          posAttr.array[idx + 1] = targetPositions[idx + 1] + dirY * explosionFactor * 5;
          posAttr.array[idx + 2] = targetPositions[idx + 2] + dirZ * explosionFactor * 5;
        }
      }

      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    function triggerExplosionAndFinish() {
      isExploded = true;
      if (gsap) {
        const tweenTarget = { val: 0 };
        gsap.to(tweenTarget, {
          val: 1,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            explosionFactor = tweenTarget.val;
          },
          onComplete: () => {
            // Trigger vertical screen split after particle blast clears
            setHasFinished(true);
            setTimeout(() => {
              onComplete();
            }, 850);
          }
        });
      } else {
        // Fallback if GSAP fails load
        setHasFinished(true);
        onComplete();
      }
    }

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(typingInterval);
      clearInterval(progressInterval);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (renderer && renderer.domElement && mountRef.current) {
        try {
          mountRef.current.removeChild(renderer.domElement);
        } catch (_) {}
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white transition-all duration-700 ${
        hasFinished ? "pointer-events-none opacity-0 invisible" : ""
      }`}
    >
      {/* Visual vertical split curtain reveal */}
      <div
        className={`fixed top-0 bottom-0 left-0 w-1/2 bg-white transition-transform duration-800 cubic-bezier(0.85, 0, 0.15, 1) ${
          hasFinished ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        className={`fixed top-0 bottom-0 right-0 w-1/2 bg-white transition-transform duration-800 cubic-bezier(0.85, 0, 0.15, 1) ${
          hasFinished ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Internal loader interface */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center transition-opacity duration-500 ${
          hasFinished ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* ThreeJS mount screen */}
        <div ref={mountRef} className="absolute inset-0 w-[450px] h-[450px] -translate-y-6 pointer-events-none" />

        {/* Monogram / Logo in center */}
        <div className="absolute flex items-center justify-center w-32 h-32">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-24 h-24 object-contain transition-all duration-700 ease-out"
            style={{
              opacity: progress / 100,
              transform: `scale(${0.8 + (progress / 100) * 0.2})`,
            }}
          />
        </div>

        {/* Counter and status below */}
        <div className="absolute bottom-[-140px] flex flex-col items-center w-64 space-y-4">
          <span className="font-sans text-xs font-medium tracking-[0.2em] text-[#C9A84C] select-none">
            ALIGNING VIBES
          </span>

          {/* Progress bar and numeric tick */}
          <div className="w-full h-[1px] bg-gray-100 overflow-hidden relative">
            <div
              className="h-full bg-[#C9A84C] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between w-full font-serif text-[11px] text-gray-400">
            <span>TASTING AI CODES</span>
            <span className="font-sans tracking-wide text-dark font-medium">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
