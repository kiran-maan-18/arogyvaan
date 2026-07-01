"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";

const LEAVES = [
  { top: "18%", left: "12%", size: 34, delay: "0s", rotate: -12 },
  { top: "72%", left: "20%", size: 22, delay: "1.2s", rotate: 20 },
  { top: "30%", left: "82%", size: 28, delay: "0.6s", rotate: 8 },
  { top: "68%", left: "78%", size: 40, delay: "1.8s", rotate: -20 },
  { top: "10%", left: "50%", size: 20, delay: "2.4s", rotate: 15 },
  { top: "85%", left: "48%", size: 26, delay: "0.9s", rotate: -6 },
];

function Leaf({
  size,
  className,
}: {
  size: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2C7 6 3 10 3 15a9 9 0 0 0 9 7 9 9 0 0 0 9-7c0-5-4-9-9-13Z"
        fill="url(#leafGradient)"
        opacity="0.8"
      />
      <path d="M12 4v18" stroke="#0D121C" strokeOpacity="0.25" strokeWidth="0.6" />
      <defs>
        <linearGradient id="leafGradient" x1="3" y1="2" x2="21" y2="22">
          <stop stopColor="#3D6B52" />
          <stop offset="1" stopColor="#C9A84C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (sessionStorage.getItem("arogyvan-loader-shown")) {
      setVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("arogyvan-loader-shown", "1");
        document.body.style.overflow = previousOverflow;
        setVisible(false);
      },
    });

    tl.set([line1Ref.current, line2Ref.current, logoRef.current], {
      opacity: 0,
      y: 24,
    })
      .to(line1Ref.current, { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" }, 0.4)
      .to(line1Ref.current, { opacity: 0, y: -20, duration: 0.7, ease: "power2.in" }, 2.2)
      .to(line2Ref.current, { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" }, 2.5)
      .to(line2Ref.current, { opacity: 0, y: -20, duration: 0.7, ease: "power2.in" }, 4.3)
      .to(logoRef.current, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, 4.6)
      .to(containerRef.current, { opacity: 0, duration: 1, ease: "power2.inOut" }, 5.9);

    return () => {
      tl.kill();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function toggleSound() {
    const audio = audioRef.current;
    if (!audio) return;
    if (soundOn) {
      audio.pause();
      setSoundOn(false);
      return;
    }
    audio
      .play()
      .then(() => setSoundOn(true))
      .catch(() => setSoundOn(false));
  }

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-bg"
    >
      <div className="pointer-events-none absolute inset-0">
        {LEAVES.map((leaf, i) => (
          <div
            key={i}
            className="absolute animate-drift"
            style={{
              top: leaf.top,
              left: leaf.left,
              animationDelay: leaf.delay,
              transform: `rotate(${leaf.rotate}deg)`,
            }}
          >
            <Leaf size={leaf.size} />
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-24 opacity-40">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-64 w-10 animate-float rounded-full bg-gradient-to-t from-cream/10 via-cream/5 to-transparent blur-xl"
              style={{ animationDelay: `${i * 0.8}s`, animationDuration: "5s" }}
            />
          ))}
        </div>
      </div>

      <div className="relative flex h-24 items-center justify-center text-center">
        <p
          ref={line1Ref}
          className="absolute font-heading text-4xl italic text-cream md:text-6xl"
        >
          Ancient Rituals.
        </p>
        <p
          ref={line2Ref}
          className="absolute font-heading text-4xl italic text-cream md:text-6xl"
        >
          Modern Wellness.
        </p>
        <div ref={logoRef} className="absolute flex flex-col items-center gap-2">
          <span className="font-luxury text-3xl tracking-[0.15em] text-gold md:text-4xl">
            AROGYVAN
          </span>
          <span className="text-xs tracking-[0.3em] text-cream/50 uppercase">
            Wellness &amp; Naturally
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "Mute ambient sound" : "Play ambient sound"}
        className="absolute bottom-8 right-8 flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/50 transition-colors hover:text-gold"
      >
        {soundOn ? (
          <Volume2 className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <VolumeX className="h-4 w-4" strokeWidth={1.5} />
        )}
      </button>
      <audio ref={audioRef} src="/audio/ambient.mp3" loop />
    </div>
  );
}
