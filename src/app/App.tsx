import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import img1 from "../WhatsApp Image 2026-07-28 at 11.46.36.jpeg";
import img2 from "../WhatsApp Image 2026-07-28 at 11.46.38.jpeg";
import img3 from "../WhatsApp Image 2026-07-28 at 11.46.39.jpeg";
import img4 from "../WhatsApp Image 2026-07-28 at 11.46.39 (1).jpeg";
import img5 from "../WhatsApp Image 2026-07-28 at 11.46.39 (2).jpeg";



/* ─── Injected keyframes ─────────────────────────────────────────────────── */
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Nunito:wght@300;400;500;600;700&family=Dancing+Script:wght@400;600;700&display=swap');

  * { box-sizing: border-box; }

  html, body, #root { height: 100%; margin: 0; padding: 0; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(181,126,220,0.4); border-radius: 2px; }

  @keyframes twinkle {
    0%, 100% { opacity: 0.2; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.4); }
  }
  @keyframes floatUp {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.8; }
    100% { transform: translateY(-110vh) rotate(30deg); opacity: 0; }
  }
  @keyframes firefly {
    0%   { transform: translate(0,0); opacity: 0.2; }
    25%  { transform: translate(40px,-30px); opacity: 0.9; }
    50%  { transform: translate(-20px,-60px); opacity: 0.5; }
    75%  { transform: translate(50px,-90px); opacity: 0.8; }
    100% { transform: translate(0,-120px); opacity: 0; }
  }
  @keyframes aurora {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes envelopeGlow {
    0%, 100% { filter: drop-shadow(0 0 15px #B57EDC) drop-shadow(0 0 40px #7E57C2); }
    50%       { filter: drop-shadow(0 0 30px #FFD54F) drop-shadow(0 0 60px #B57EDC); }
  }
  @keyframes floatEnvelope {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-18px); }
  }
  @keyframes pulse-heart {
    0%, 100% { transform: scale(1); opacity: 0.8; }
    50%       { transform: scale(1.3); opacity: 1; }
  }
  @keyframes writeSignature {
    to { stroke-dashoffset: 0; }
  }
  @keyframes goldenRain {
    0%   { transform: translateY(-10px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
  }
  @keyframes butterfly {
    0%   { transform: translateX(-60px) translateY(0) scaleX(1); opacity: 0; }
    10%  { opacity: 1; }
    50%  { transform: translateX(50vw) translateY(-80px) scaleX(-1); }
    90%  { opacity: 1; }
    100% { transform: translateX(110vw) translateY(-120px) scaleX(1); opacity: 0; }
  }
  @keyframes floatBand {
    0%, 100% { transform: translateY(0) rotate(-3deg); }
    50%       { transform: translateY(-12px) rotate(3deg); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes counterPop {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.15); }
    100% { transform: scale(1); }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
`;

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function rnd(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function fireConfetti() {
  const end = Date.now() + 2000;
  const colors = ["#B57EDC", "#FFD54F", "#F8BBD0", "#7E57C2", "#ffffff"];
  const frame = () => {
    confetti({ particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }, colors });
    confetti({ particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

/* ─── Animated Background ────────────────────────────────────────────────── */
function AnimatedBackground({ brightened = false }: { brightened?: boolean }) {
  const stars = useRef(
    Array.from({ length: 160 }, (_, i) => ({
      id: i,
      x: rnd(0, 100),
      y: rnd(0, 100),
      size: rnd(1, 3.5),
      delay: rnd(0, 5),
      dur: rnd(2, 6),
    }))
  ).current;

  const hearts = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: rnd(5, 95),
      size: rnd(12, 28),
      delay: rnd(0, 12),
      dur: rnd(10, 20),
    }))
  ).current;

  const fireflies = useRef(
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: rnd(5, 95),
      y: rnd(20, 80),
      delay: rnd(0, 8),
      dur: rnd(6, 14),
    }))
  ).current;

  const butterflies = useRef(
    Array.from({ length: 3 }, (_, i) => ({
      id: i,
      y: rnd(15, 55),
      delay: rnd(5, 30),
      dur: rnd(14, 22),
    }))
  ).current;

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {/* Aurora gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: brightened
            ? "linear-gradient(135deg, #1a0a3e 0%, #2d0a5e 25%, #3d1060 50%, #1a1060 75%, #0a0828 100%)"
            : "linear-gradient(135deg, #0a0818 0%, #120828 25%, #180838 50%, #0e0a28 75%, #08061a 100%)",
          backgroundSize: "400% 400%",
          animation: "aurora 15s ease infinite",
          transition: "background 1s ease",
        }}
      />

      {/* Stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationName: "twinkle",
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
            opacity: brightened ? 1 : 0.5,
          }}
        />
      ))}

      {/* Floating hearts */}
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute select-none pointer-events-none"
          style={{
            left: `${h.x}%`,
            bottom: "-40px",
            fontSize: h.size,
            animationName: "floatUp",
            animationDuration: `${h.dur}s`,
            animationDelay: `${h.delay}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            opacity: 0.6,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Fireflies */}
      {fireflies.map((f) => (
        <div
          key={f.id}
          className="absolute rounded-full"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: 5,
            height: 5,
            background: "#FFD54F",
            boxShadow: "0 0 8px 3px rgba(255,213,79,0.7)",
            animationName: "firefly",
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
          }}
        />
      ))}

      {/* Butterflies */}
      {butterflies.map((b) => (
        <div
          key={b.id}
          className="absolute text-2xl select-none pointer-events-none"
          style={{
            top: `${b.y}%`,
            left: 0,
            animationName: "butterfly",
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
            animationTimingFunction: "ease-in-out",
            animationIterationCount: "infinite",
          }}
        >
          🦋
        </div>
      ))}

      {/* Soft radial glow at center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: brightened
            ? "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(181,126,220,0.18) 0%, transparent 70%)"
            : "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(126,87,194,0.08) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

/* ─── Envelope Screen ────────────────────────────────────────────────────── */
function EnvelopeScreen({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleClick = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, 1800);
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center" style={{ zIndex: 20 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="flex flex-col items-center gap-8"
      >
        {/* Envelope */}
        <button
          onClick={handleClick}
          className="relative cursor-pointer border-0 bg-transparent p-0 focus:outline-none"
          aria-label="Open envelope"
        >
          <div
            style={{
              animationName: opening ? "none" : "floatEnvelope",
              animationDuration: "3s",
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              filter: "drop-shadow(0 0 20px #B57EDC) drop-shadow(0 0 50px #7E57C280)",
              transition: "transform 1.8s cubic-bezier(0.34,1.56,0.64,1)",
              transform: opening ? "scale(1.2) rotate(5deg)" : "scale(1)",
              animation: opening ? "none" : "floatEnvelope 3s ease-in-out infinite",
            }}
          >
            <svg
              width="200"
              height="150"
              viewBox="0 0 200 150"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Envelope body */}
              <rect x="5" y="40" width="190" height="105" rx="8" fill="rgba(181,126,220,0.2)" stroke="#B57EDC" strokeWidth="2" />
              {/* Envelope bottom triangles */}
              <path d="M5 145 L100 85 L195 145Z" fill="rgba(181,126,220,0.15)" stroke="#B57EDC" strokeWidth="1.5" />
              {/* Envelope side flaps */}
              <path d="M5 40 L100 90 L5 145" fill="rgba(126,87,194,0.15)" stroke="#B57EDC" strokeWidth="1" />
              <path d="M195 40 L100 90 L195 145" fill="rgba(126,87,194,0.15)" stroke="#B57EDC" strokeWidth="1" />

              {/* Envelope top flap */}
              <motion.path
                d="M5 40 L100 90 L195 40Z"
                fill="rgba(181,126,220,0.25)"
                stroke="#B57EDC"
                strokeWidth="2"
                animate={opening ? { d: "M5 40 L100 0 L195 40Z", fill: "rgba(181,126,220,0.05)" } : {}}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />

              {/* Heart seal */}
              <motion.text
                x="100"
                y="115"
                textAnchor="middle"
                fontSize="28"
                animate={opening ? { opacity: 0 } : { opacity: 1 }}
              >
                💌
              </motion.text>

              {/* Letter peeking out when opening */}
              <motion.rect
                x="40"
                y="50"
                width="120"
                height="80"
                rx="4"
                fill="rgba(240,230,255,0.9)"
                initial={{ y: 90, opacity: 0 }}
                animate={opening ? { y: 10, opacity: 1 } : { y: 90, opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              />
            </svg>
          </div>
        </button>

        {/* Text */}
        <motion.div
          className="text-center space-y-3"
          animate={opening ? { opacity: 0, scale: 0.9 } : { opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
              color: "#f0e6ff",
              letterSpacing: "0.02em",
              textShadow: "0 0 20px rgba(181,126,220,0.6)",
            }}
          >
            Someone made something special just for you...
          </p>
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.95rem",
              color: "rgba(196,168,232,0.8)",
            }}
          >
            Open only if you&apos;re ready ❤️
          </p>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "0.85rem",
              color: "#FFD54F",
              marginTop: "8px",
            }}
          >
            ✦ click the envelope ✦
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ─── Letter Screen ──────────────────────────────────────────────────────── */
function LetterScreen({ onContinue }: { onContinue: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 400); }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{ zIndex: 20 }}
    >
      {/* Golden particle burst */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${rnd(10, 90)}%`,
              top: `${rnd(10, 90)}%`,
              width: rnd(4, 10),
              height: rnd(4, 10),
              background: i % 3 === 0 ? "#FFD54F" : i % 3 === 1 ? "#B57EDC" : "#F8BBD0",
              animationName: "goldenRain",
              animationDuration: `${rnd(3, 8)}s`,
              animationDelay: `${rnd(0, 3)}s`,
              animationTimingFunction: "linear",
              animationIterationCount: "infinite",
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={visible ? { scaleY: 1, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top center" }}
        className="relative max-w-2xl w-full"
      >
        <div
          className="relative rounded-2xl p-8 md:p-12"
          style={{
            background: "linear-gradient(135deg, rgba(240,230,255,0.97) 0%, rgba(255,240,250,0.97) 100%)",
            boxShadow: "0 0 60px rgba(181,126,220,0.5), 0 0 120px rgba(126,87,194,0.3), 0 30px 80px rgba(0,0,0,0.4)",
            border: "1px solid rgba(181,126,220,0.4)",
          }}
        >
          {/* Paper texture overlay */}
          <div
            className="absolute inset-0 rounded-2xl opacity-20 pointer-events-none"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(181,126,220,0.3) 28px, rgba(181,126,220,0.3) 29px)",
            }}
          />

          {/* Red left margin line */}
          <div
            className="absolute left-16 md:left-20 top-0 bottom-0 w-px rounded"
            style={{ background: "rgba(248,187,208,0.6)" }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative space-y-4"
            style={{
              fontFamily: "'Dancing Script', cursive",
              color: "#2d1a4a",
              lineHeight: 1.9,
            }}
          >
            <p style={{ fontSize: "clamp(1.1rem, 3vw, 1.35rem)" }}>
              Dear <strong style={{ color: "#7E57C2", fontSize: "clamp(1.2rem, 3.5vw, 1.5rem)" }}>Rutuja ❤️</strong>
            </p>

            <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)", fontWeight: 600 }}>
              Happy Friendship Day!
            </p>

            <p style={{ fontSize: "clamp(0.9rem, 2.2vw, 1.1rem)" }}>
              Today isn&apos;t just another day...
            </p>
            <p style={{ fontSize: "clamp(0.9rem, 2.2vw, 1.1rem)" }}>
              It&apos;s a reminder of how lucky I am to have someone as amazing as you in my life.
            </p>

            <div style={{ fontSize: "clamp(0.88rem, 2vw, 1.05rem)" }} className="space-y-1">
              <p>Thank you for every smile,</p>
              <p>every late-night conversation,</p>
              <p>every laugh,</p>
              <p>every crazy moment,</p>
              <p>and every memory we&apos;ve created together.</p>
            </div>

            <p style={{ fontSize: "clamp(0.88rem, 2vw, 1.05rem)" }}>
              Life genuinely became brighter after you became a part of it.
            </p>

            <p style={{ fontSize: "clamp(0.88rem, 2vw, 1.05rem)" }}>
              No matter where life takes us,<br />
              I hope we always stay this close.
            </p>

            <p style={{ fontSize: "1.5rem" }}>❤️</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-8 flex justify-center"
          >
            <button
              onClick={onContinue}
              className="px-10 py-3 rounded-full font-semibold text-white transition-all hover:scale-105 active:scale-95"
              style={{
                fontFamily: "'Nunito', sans-serif",
                background: "linear-gradient(135deg, #B57EDC, #7E57C2)",
                boxShadow: "0 0 25px rgba(181,126,220,0.5), 0 8px 20px rgba(0,0,0,0.2)",
                letterSpacing: "0.05em",
              }}
            >
              Continue ✨
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Memories Section ───────────────────────────────────────────────────── */
const memories = [
  {
    caption: "The selfie I&apos;ll always smile at ❤️",
    emoji: "🤳",
    isFeatured: true,
    bg: "linear-gradient(135deg, #B57EDC30, #FFD54F20)",
    placeholder: img1,
  },
  {
    caption: "Our endless laughter 😂",
    emoji: "😂",
    bg: "linear-gradient(135deg, #F8BBD020, #B57EDC20)",
    placeholder: img2,
  },
  {
    caption: "That unforgettable day 🌸",
    emoji: "🌸",
    bg: "linear-gradient(135deg, #F8BBD030, #FFD54F15)",
    placeholder: img3,
  },
  {
    caption: "The memories I&apos;ll always keep close.",
    emoji: "🌟",
    bg: "linear-gradient(135deg, #7E57C220, #B57EDC20)",
    placeholder: img4,
  },
  {
    caption: "Always here for each other 🤝",
    emoji: "🤝",
    bg: "linear-gradient(135deg, #FFD54F20, #B57EDC20)",
    placeholder: img5,
  },
];

function PolaroidCard({ memory, index }: { memory: typeof memories[0]; index: number }) {
  const rotate = (index % 2 === 0 ? 1 : -1) * rnd(1.5, 4.5);
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: rotate - 10 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
      className="relative cursor-default shrink-0"
      style={{
        width: memory.isFeatured ? "clamp(200px, 30vw, 280px)" : "clamp(160px, 22vw, 220px)",
        transform: `rotate(${rotate}deg)`,
        filter: memory.isFeatured
          ? "drop-shadow(0 0 20px rgba(255,213,79,0.7)) drop-shadow(0 8px 30px rgba(0,0,0,0.4))"
          : "drop-shadow(0 8px 24px rgba(0,0,0,0.35))",
        transition: "filter 0.3s ease",
      }}
    >
      <div
        className="rounded-sm"
        style={{
          background: "#fffef8",
          padding: "12px 12px 40px 12px",
          boxShadow: memory.isFeatured
            ? "0 0 0 3px #FFD54F, 0 0 30px rgba(255,213,79,0.5)"
            : "0 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        {/* Photo area */}
        <div
          className="w-full overflow-hidden rounded-sm relative"
          style={{
            aspectRatio: "1",
            background: memory.bg,
          }}
        >
          <img
            src={memory.placeholder}
            alt={memory.caption}
            className="w-full h-full object-cover"
          />
          {memory.isFeatured && (
            <div
              className="absolute top-2 left-2 right-2 text-center text-xs font-bold"
              style={{ fontFamily: "'Dancing Script', cursive", color: "#7E57C2", fontSize: "0.9rem" }}
            >
              ⭐ Our Favorite ⭐
            </div>
          )}
        </div>
        {/* Caption */}
        <p
          className="mt-3 text-center leading-tight"
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(0.75rem, 2vw, 0.9rem)",
            color: "#3d2060",
            letterSpacing: "0.01em",
          }}
          dangerouslySetInnerHTML={{ __html: memory.caption }}
        />
      </div>
    </motion.div>
  );
}

function MemoriesSection() {
  return (
    <section className="py-20 px-4 relative" id="memories">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2rem, 6vw, 3.5rem)",
          color: "#f0e6ff",
          textShadow: "0 0 30px rgba(181,126,220,0.6)",
          letterSpacing: "-0.01em",
        }}
      >
        Our Beautiful Memories ❤️
      </motion.h2>

      <div
        className="flex flex-wrap justify-center items-end gap-6 max-w-5xl mx-auto"
        style={{ perspective: "1000px" }}
      >
        {memories.map((m, i) => (
          <PolaroidCard key={i} memory={m} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ─── Journey Counters ───────────────────────────────────────────────────── */
function AnimatedCounter({ target, label, emoji, suffix = "+" }: {
  target: number;
  label: string;
  emoji: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center gap-3 p-8 rounded-2xl"
      style={{
        background: "rgba(181,126,220,0.08)",
        border: "1px solid rgba(181,126,220,0.25)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
        minWidth: 180,
      }}
    >
      <span style={{ fontSize: "2.5rem" }}>{emoji}</span>
      <span
        className="font-bold"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2.5rem, 8vw, 4rem)",
          color: "#FFD54F",
          textShadow: "0 0 20px rgba(255,213,79,0.5)",
          animation: started ? "counterPop 0.6s ease-out" : "none",
        }}
      >
        {count.toLocaleString()}{suffix}
      </span>
      <span
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "clamp(0.85rem, 2vw, 1rem)",
          color: "#c4a8e8",
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </div>
  );
}

function JourneySection() {
  return (
    <section className="py-20 px-4 relative">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem, 5vw, 3rem)",
          color: "#f0e6ff",
          textShadow: "0 0 25px rgba(181,126,220,0.5)",
        }}
      >
        ⏳ Our Journey
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
        <AnimatedCounter target={365} label="Days of Friendship" emoji="🌟" />
        <AnimatedCounter target={9999} label="Endless Laughs" emoji="😂" />
        <AnimatedCounter target={500} label="Countless Memories" emoji="📸" />
        <AnimatedCounter target={100} label="Unlimited Support" emoji="🤝" suffix="%" />
      </div>
    </section>
  );
}

/* ─── Why You're Special ─────────────────────────────────────────────────── */
const reasons = [
  { icon: "❤️", text: "You always know how to make me smile." },
  { icon: "🌸", text: "Your happiness makes my day better." },
  { icon: "✨", text: "You're one of the kindest people I've ever met." },
  { icon: "😊", text: "Life feels lighter when you're around." },
  { icon: "🤍", text: "Thank you for simply being YOU." },
];

function WhySpecialSection() {
  return (
    <section className="py-20 px-4 relative">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem, 5vw, 3rem)",
          color: "#f0e6ff",
          textShadow: "0 0 25px rgba(181,126,220,0.5)",
        }}
      >
        🌸 Why You&apos;re Special
      </motion.h2>

      <div className="flex flex-col gap-5 max-w-2xl mx-auto">
        {reasons.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            whileHover={{ scale: 1.03, x: 6 }}
            className="flex items-center gap-5 p-6 rounded-2xl"
            style={{
              background: "rgba(181,126,220,0.08)",
              border: "1px solid rgba(181,126,220,0.2)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            <span style={{ fontSize: "2rem" }}>{r.icon}</span>
            <p
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                color: "#e8d5ff",
                fontWeight: 500,
              }}
            >
              {r.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── Mini Quiz ──────────────────────────────────────────────────────────── */
const quizData = [
  {
    q: "Who usually replies first? 📱",
    options: ["Soham 😅", "Rutuja ⚡", "We reply simultaneously 🤣"],
    correct: 1,
  },
  {
    q: "Who laughs louder? 😂",
    options: ["Soham definitely", "Rutuja, always", "We're equally chaotic"],
    correct: 2,
  },
  {
    q: "What's our favorite thing to do? 🌟",
    options: ["Talk for hours", "Share memes", "All of the above ✨"],
    correct: 2,
  },
];

function QuizSection() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);

  const allAnswered = Object.keys(answers).length === quizData.length;

  const handleAnswer = (qIdx: number, optIdx: number) => {
    if (answers[qIdx] !== undefined) return;
    const updated = { ...answers, [qIdx]: optIdx };
    setAnswers(updated);
    if (optIdx === quizData[qIdx].correct) {
      fireConfetti();
    }
    if (Object.keys(updated).length === quizData.length) {
      setTimeout(() => setShowResult(true), 500);
    }
  };

  return (
    <section className="py-20 px-4 relative">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-4"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem, 5vw, 3rem)",
          color: "#f0e6ff",
          textShadow: "0 0 25px rgba(181,126,220,0.5)",
        }}
      >
        🎮 How Well Do You Know Us?
      </motion.h2>
      <p
        className="text-center mb-12"
        style={{ fontFamily: "'Nunito', sans-serif", color: "#c4a8e8", fontSize: "1rem" }}
      >
        Let&apos;s find out 😄
      </p>

      <div className="flex flex-col gap-8 max-w-2xl mx-auto">
        {quizData.map((q, qi) => (
          <motion.div
            key={qi}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: qi * 0.1 }}
            className="rounded-2xl p-6"
            style={{
              background: "rgba(181,126,220,0.08)",
              border: "1px solid rgba(181,126,220,0.2)",
              backdropFilter: "blur(12px)",
            }}
          >
            <p
              className="mb-4 font-semibold"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                color: "#f0e6ff",
              }}
            >
              {q.q}
            </p>
            <div className="flex flex-col gap-3">
              {q.options.map((opt, oi) => {
                const chosen = answers[qi] === oi;
                const correct = q.correct === oi;
                const revealed = answers[qi] !== undefined;

                return (
                  <button
                    key={oi}
                    onClick={() => handleAnswer(qi, oi)}
                    disabled={revealed}
                    className="text-left px-5 py-3 rounded-xl transition-all"
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontSize: "0.95rem",
                      background: revealed
                        ? correct
                          ? "rgba(255,213,79,0.25)"
                          : chosen
                          ? "rgba(181,126,220,0.15)"
                          : "rgba(255,255,255,0.04)"
                        : "rgba(255,255,255,0.06)",
                      border: revealed
                        ? correct
                          ? "1px solid rgba(255,213,79,0.7)"
                          : chosen
                          ? "1px solid rgba(181,126,220,0.4)"
                          : "1px solid rgba(255,255,255,0.05)"
                        : "1px solid rgba(181,126,220,0.25)",
                      color: revealed && correct ? "#FFD54F" : "#e8d5ff",
                      cursor: revealed ? "default" : "pointer",
                      transform: chosen ? "scale(1.02)" : "scale(1)",
                    }}
                  >
                    {revealed && correct ? "✨ " : ""}{opt}
                    {revealed && correct ? " ✨" : ""}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mt-12 text-center p-8 rounded-2xl max-w-lg mx-auto"
            style={{
              background: "rgba(255,213,79,0.12)",
              border: "1px solid rgba(255,213,79,0.4)",
              backdropFilter: "blur(16px)",
            }}
          >
            <p style={{ fontSize: "3rem" }}>🎉</p>
            <p
              className="mt-3 font-bold"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.2rem, 3vw, 1.5rem)",
                color: "#FFD54F",
              }}
            >
              You know us so well!
            </p>
            <p
              className="mt-2"
              style={{ fontFamily: "'Nunito', sans-serif", color: "#c4a8e8", fontSize: "0.95rem" }}
            >
              That&apos;s what makes this friendship so beautiful 💜
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Final Surprise ─────────────────────────────────────────────────────── */
function FinalSurpriseSection({ activated }: { activated: boolean }) {
  return (
    <section className="py-24 px-4 relative">
      {/* Flower petals when activated */}
      {activated && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl"
              style={{
                left: `${rnd(5, 95)}%`,
                top: "-40px",
                animationName: "goldenRain",
                animationDuration: `${rnd(4, 9)}s`,
                animationDelay: `${rnd(0, 4)}s`,
                animationTimingFunction: "ease-in",
                animationIterationCount: "infinite",
              }}
            >
              {["🌸", "🌺", "🌹", "✨", "💛"][i % 5]}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {["If I had to choose my best friend again...", "I'd still choose YOU.", "Every.", "Single.", "Time."].map(
            (line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.3 }}
                style={{
                  fontFamily: i === 0 ? "'Nunito', sans-serif" : "'Playfair Display', serif",
                  fontSize:
                    i === 0
                      ? "clamp(1rem, 3vw, 1.3rem)"
                      : i === 1
                      ? "clamp(2rem, 7vw, 4rem)"
                      : "clamp(2.5rem, 9vw, 5.5rem)",
                  color: i >= 2 ? "#FFD54F" : "#f0e6ff",
                  fontStyle: i === 1 ? "italic" : "normal",
                  textShadow:
                    i >= 2
                      ? "0 0 40px rgba(255,213,79,0.6)"
                      : i === 1
                      ? "0 0 30px rgba(181,126,220,0.6)"
                      : "none",
                  lineHeight: i >= 2 ? 1 : 1.5,
                  fontWeight: i >= 2 ? 700 : i === 1 ? 600 : 400,
                  marginTop: i === 2 ? "2rem" : "0.5rem",
                  display: "block",
                }}
              >
                {line}
              </motion.p>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Friendship Day Message ─────────────────────────────────────────────── */
function FriendshipDaySection() {
  return (
    <section className="py-20 px-4 text-center relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: "spring" }}
        className="max-w-2xl mx-auto space-y-6"
      >
        <motion.div
          animate={{
            background: [
              "linear-gradient(90deg, #B57EDC, #FFD54F, #F8BBD0, #7E57C2)",
              "linear-gradient(90deg, #FFD54F, #F8BBD0, #7E57C2, #B57EDC)",
              "linear-gradient(90deg, #F8BBD0, #7E57C2, #B57EDC, #FFD54F)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          style={{
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            backgroundSize: "200% 100%",
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 9vw, 5.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Happy Friendship Day
        </motion.div>

        <div style={{ fontSize: "3rem" }}>💜</div>

        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(1.3rem, 4vw, 2rem)",
            color: "#f0e6ff",
            lineHeight: 1.8,
          }}
        >
          Happy Friendship Day,<br />
          <strong style={{ color: "#FFD54F", fontSize: "1.2em" }}>Rutuja ❤️</strong>
        </p>

        <p
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "#c4a8e8",
            fontStyle: "italic",
          }}
        >
          May your smile always stay this beautiful.
        </p>
      </motion.div>
    </section>
  );
}

/* ─── Digital Friendship Band ────────────────────────────────────────────── */
function BandSection() {
  return (
    <section className="py-20 px-4 text-center relative">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-12"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem, 5vw, 3rem)",
          color: "#f0e6ff",
          textShadow: "0 0 25px rgba(181,126,220,0.5)",
        }}
      >
        🤝 Digital Friendship Band
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: "spring", stiffness: 80 }}
        className="inline-block"
        style={{ animation: "floatBand 4s ease-in-out infinite" }}
      >
        <svg width="320" height="160" viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Wrist */}
          <ellipse cx="160" cy="100" rx="80" ry="40" fill="rgba(248,187,208,0.15)" stroke="rgba(248,187,208,0.3)" strokeWidth="1" />
          <ellipse cx="160" cy="90" rx="75" ry="35" fill="rgba(248,187,208,0.1)" />

          {/* Band - main body */}
          <rect x="80" y="70" width="160" height="40" rx="12" fill="url(#bandGrad)" opacity="0.95" />

          {/* Band pattern */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={95 + i * 28} y="75" width="18" height="30" rx="4" fill="rgba(255,255,255,0.12)" />
          ))}

          {/* Band text */}
          <text x="160" y="94" textAnchor="middle" fill="white" fontSize="12" fontFamily="Dancing Script, cursive" fontWeight="600">
            Friends Forever
          </text>

          {/* Hearts on band */}
          <text x="90" y="93" fontSize="11" textAnchor="middle">💜</text>
          <text x="230" y="93" fontSize="11" textAnchor="middle">💜</text>

          {/* Buckle */}
          <rect x="148" y="76" width="24" height="28" rx="6" fill="url(#buckleGrad)" stroke="rgba(255,213,79,0.6)" strokeWidth="1.5" />
          <text x="160" y="94" textAnchor="middle" fontSize="14">✦</text>

          <defs>
            <linearGradient id="bandGrad" x1="80" y1="70" x2="240" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B57EDC" />
              <stop offset="40%" stopColor="#7E57C2" />
              <stop offset="70%" stopColor="#F8BBD0" />
              <stop offset="100%" stopColor="#FFD54F" />
            </linearGradient>
            <linearGradient id="buckleGrad" x1="148" y1="76" x2="172" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD54F" />
              <stop offset="100%" stopColor="#FFA000" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-6"
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(1.4rem, 4vw, 2rem)",
          color: "#FFD54F",
          textShadow: "0 0 20px rgba(255,213,79,0.5)",
        }}
      >
        Friends Forever 💜
      </motion.p>
    </section>
  );
}

/* ─── Signature Section ──────────────────────────────────────────────────── */
function SignatureSection() {
  const [draw, setDraw] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTimeout(() => setDraw(true), 400); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 px-4 text-center relative">
      <div className="max-w-xl mx-auto space-y-8">
        {/* Animated signature SVG */}
        <div className="flex justify-center">
          <svg
            width="340"
            height="120"
            viewBox="0 0 340 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* "With lots of love," line */}
            <path
              d="M20 30 Q40 20 60 30 Q80 40 100 28 Q120 16 140 30"
              stroke="#B57EDC"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              style={{
                strokeDasharray: 200,
                strokeDashoffset: draw ? 0 : 200,
                transition: "stroke-dashoffset 2s ease-in-out",
              }}
            />
            {/* "Soham" cursive letters */}
            <path
              d="M40 80 C40 65 55 60 65 70 C75 80 70 95 55 90 C42 87 38 72 50 68
                 M70 75 C70 60 90 60 95 70 C100 80 95 90 85 88
                 M100 65 C100 80 105 90 115 85 C125 80 120 70 110 72
                 M120 75 C125 65 135 62 140 70 C145 78 142 90 135 88
                 M145 65 C148 80 150 90 155 88 C160 86 162 78 158 70 C155 65 148 68 147 78"
              stroke="#FFD54F"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 600,
                strokeDashoffset: draw ? 0 : 600,
                transition: "stroke-dashoffset 3s ease-in-out 0.5s",
              }}
            />
            {/* Heart dot */}
            <text
              x="170"
              y="85"
              fontSize="22"
              style={{
                opacity: draw ? 1 : 0,
                transition: "opacity 0.5s ease 3.5s",
              }}
            >
              ❤️
            </text>
            {/* Underline flourish */}
            <path
              d="M30 100 Q100 115 170 100 Q200 95 220 105"
              stroke="#B57EDC"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              style={{
                strokeDasharray: 250,
                strokeDashoffset: draw ? 0 : 250,
                transition: "stroke-dashoffset 1.5s ease-in-out 3s",
              }}
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 2, duration: 1 }}
          className="space-y-3"
        >
          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
              color: "#f0e6ff",
              lineHeight: 1.6,
            }}
          >
            With lots of love,<br />
            <span style={{ color: "#FFD54F", fontSize: "1.3em" }}>Soham ❤️</span>
          </p>
          <p
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
              color: "#c4a8e8",
              fontStyle: "italic",
            }}
          >
            Thank you for being the best friend anyone could ask for.
          </p>
        </motion.div>

        {/* Stars decoration */}
        <div
          style={{
            fontSize: "1.5rem",
            letterSpacing: "0.5rem",
            color: "#FFD54F",
            textShadow: "0 0 10px rgba(255,213,79,0.5)",
          }}
        >
          ✦ ✦ ✦
        </div>
      </div>
    </section>
  );
}

/* ─── Floating Secret Heart ──────────────────────────────────────────────── */
function FloatingSecretHeart({ onFound }: { onFound: () => void }) {
  const [pos] = useState({ x: rnd(75, 90), y: rnd(40, 70) });
  const [found, setFound] = useState(false);

  const handle = () => {
    if (found) return;
    setFound(true);
    onFound();
  };

  if (found) return null;
  return (
    <button
      onClick={handle}
      className="fixed border-0 bg-transparent p-0 cursor-pointer focus:outline-none"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        zIndex: 40,
        animation: "pulse-heart 2s ease-in-out infinite",
        fontSize: "1.8rem",
        filter: "drop-shadow(0 0 8px rgba(181,126,220,0.8))",
      }}
      title="Click me..."
      aria-label="Secret heart"
    >
      💜
    </button>
  );
}

/* ─── Floating Compliments ───────────────────────────────────────────────── */
const compliments = [
  "You have the best smile ✨",
  "You're awesome 💜",
  "Never change 🌸",
  "You're appreciated more than you know 🤍",
];

function FloatingCompliment() {
  const [active, setActive] = useState<{ text: string; x: number; y: number; id: number } | null>(null);
  const idRef = useRef(0);

  useEffect(() => {
    const show = () => {
      const text = compliments[Math.floor(Math.random() * compliments.length)];
      setActive({ text, x: rnd(15, 70), y: rnd(20, 80), id: ++idRef.current });
      setTimeout(() => setActive(null), 3500);
    };
    const timer = setInterval(show, 8000);
    const t0 = setTimeout(show, 3000);
    return () => { clearInterval(timer); clearTimeout(t0); };
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ duration: 0.6 }}
          className="fixed pointer-events-none px-5 py-3 rounded-2xl"
          style={{
            left: `${active.x}%`,
            top: `${active.y}%`,
            zIndex: 35,
            background: "rgba(181,126,220,0.2)",
            border: "1px solid rgba(181,126,220,0.4)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 4px 20px rgba(181,126,220,0.3)",
            fontFamily: "'Dancing Script', cursive",
            fontSize: "1rem",
            color: "#f0e6ff",
            whiteSpace: "nowrap",
          }}
        >
          {active.text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Moon Easter Egg ────────────────────────────────────────────────────── */
function MoonEasterEgg() {
  const [msg, setMsg] = useState(false);

  return (
    <>
      <button
        onClick={() => setMsg(true)}
        className="fixed border-0 bg-transparent p-0 cursor-pointer focus:outline-none text-3xl"
        style={{ top: "12px", right: "60px", zIndex: 50 }}
        aria-label="Moon"
      >
        🌙
      </button>
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed px-6 py-3 rounded-2xl"
            style={{
              top: "52px",
              right: "20px",
              zIndex: 50,
              background: "rgba(181,126,220,0.25)",
              border: "1px solid rgba(181,126,220,0.5)",
              backdropFilter: "blur(16px)",
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1rem",
              color: "#f0e6ff",
              boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
            }}
          >
            You found my secret 🌙
            <button
              onClick={() => setMsg(false)}
              className="ml-3 text-xs opacity-60 hover:opacity-100"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Music Button ───────────────────────────────────────────────────────── */
function MusicButton() {
  const [on, setOn] = useState(false);
  return (
    <button
      onClick={() => setOn(!on)}
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full flex items-center justify-center border-0 cursor-pointer transition-all hover:scale-110"
      style={{
        zIndex: 50,
        background: "rgba(181,126,220,0.25)",
        border: "1px solid rgba(181,126,220,0.5)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 20px rgba(181,126,220,0.3)",
        animation: on ? "spin-slow 4s linear infinite" : "none",
        fontSize: "1.3rem",
      }}
      aria-label={on ? "Mute music" : "Play music"}
      title="Music (placeholder)"
    >
      {on ? "🎵" : "🎶"}
    </button>
  );
}

/* ─── Save Memory Button ─────────────────────────────────────────────────── */
function SaveButton() {
  const [saving, setSaving] = useState(false);
  const handleSave = async () => {
    setSaving(true);
    // html2canvas is listed as a dependency but we simulate gracefully
    await new Promise((r) => setTimeout(r, 1500));
    setSaving(false);
    fireConfetti();
    alert("Memory saved! 💾❤️ (Tip: Press Ctrl/Cmd+P to print/save as PDF)");
  };

  return (
    <div className="flex justify-center py-12">
      <button
        onClick={handleSave}
        disabled={saving}
        className="px-10 py-4 rounded-full font-semibold text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-60"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: "1.05rem",
          background: "linear-gradient(135deg, #B57EDC, #7E57C2, #FFD54F)",
          backgroundSize: "200% 100%",
          animation: "shimmer 3s linear infinite",
          boxShadow: "0 0 30px rgba(181,126,220,0.5), 0 8px 25px rgba(0,0,0,0.25)",
          letterSpacing: "0.04em",
          border: "none",
          cursor: "pointer",
        }}
      >
        {saving ? "Saving... ✨" : "Save This Memory ❤️"}
      </button>
    </div>
  );
}

/* ─── Secret Heart Overlay ───────────────────────────────────────────────── */
function SecretOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center"
      style={{ zIndex: 60, background: "rgba(10,8,24,0.92)", backdropFilter: "blur(6px)" }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${rnd(0, 100)}%`,
              top: `${rnd(0, 100)}%`,
              width: rnd(3, 8),
              height: rnd(3, 8),
              background: i % 2 === 0 ? "#FFD54F" : "#B57EDC",
              animationName: "twinkle",
              animationDuration: `${rnd(1, 3)}s`,
              animationDelay: `${rnd(0, 2)}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              boxShadow: i % 2 === 0 ? "0 0 6px rgba(255,213,79,0.8)" : "0 0 6px rgba(181,126,220,0.8)",
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        className="text-center space-y-6 px-8"
      >
        <div style={{ fontSize: "5rem" }}>💜</div>
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
            color: "#f0e6ff",
            textShadow: "0 0 30px rgba(181,126,220,0.7)",
          }}
        >
          I still have one more surprise...
        </p>
        <button
          onClick={onClose}
          className="px-10 py-3 rounded-full font-semibold text-white border-0 cursor-pointer transition-all hover:scale-105"
          style={{
            fontFamily: "'Nunito', sans-serif",
            background: "linear-gradient(135deg, #B57EDC, #FFD54F)",
            boxShadow: "0 0 30px rgba(181,126,220,0.5)",
            fontSize: "1rem",
          }}
        >
          Show me ✨
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ─── Star Click Easter Egg ──────────────────────────────────────────────── */
function StarClickTracker() {
  const [clicks, setClicks] = useState(0);
  const [msg, setMsg] = useState(false);

  const handleClick = () => {
    const n = clicks + 1;
    setClicks(n);
    if (n >= 5) {
      setMsg(true);
      fireConfetti();
      setTimeout(() => setMsg(false), 4000);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="fixed border-0 bg-transparent p-0 cursor-pointer text-2xl focus:outline-none"
        style={{ top: "12px", left: "60px", zIndex: 50 }}
        aria-label="Clickable star"
        title="Click me 5 times..."
      >
        ⭐
      </button>
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed px-6 py-3 rounded-2xl"
            style={{
              top: "52px",
              left: "20px",
              zIndex: 50,
              background: "rgba(255,213,79,0.2)",
              border: "1px solid rgba(255,213,79,0.5)",
              backdropFilter: "blur(16px)",
              fontFamily: "'Dancing Script', cursive",
              fontSize: "1rem",
              color: "#FFD54F",
              boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
            }}
          >
            I knew you&apos;d explore everything 😄
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Main App ───────────────────────────────────────────────────────────── */
type Phase = "envelope" | "letter" | "main";

export default function App() {
  const [phase, setPhase] = useState<Phase>("envelope");
  const [secretFound, setSecretFound] = useState(false);
  const [showSecretOverlay, setShowSecretOverlay] = useState(false);
  const [brightened, setBrightened] = useState(false);

  const handleOpenEnvelope = useCallback(() => setPhase("letter"), []);
  const handleLetterContinue = useCallback(() => {
    setPhase("main");
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
  }, []);

  const handleSecretFound = useCallback(() => {
    setSecretFound(true);
    setShowSecretOverlay(true);
    setBrightened(true);
    fireConfetti();
  }, []);

  const handleSecretClose = useCallback(() => {
    setShowSecretOverlay(false);
    document.getElementById("final-surprise")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_STYLES }} />

      <div
        style={{
          minHeight: "100vh",
          fontFamily: "'Nunito', sans-serif",
          overflowX: "hidden",
          position: "relative",
        }}
      >
        <AnimatedBackground brightened={brightened} />

        {/* Easter eggs - visible across all phases */}
        <MoonEasterEgg />
        <StarClickTracker />
        <MusicButton />
        <FloatingCompliment />

        {phase === "envelope" && (
          <EnvelopeScreen onOpen={handleOpenEnvelope} />
        )}

        <AnimatePresence>
          {phase === "letter" && (
            <LetterScreen onContinue={handleLetterContinue} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showSecretOverlay && (
            <SecretOverlay onClose={handleSecretClose} />
          )}
        </AnimatePresence>

        {/* Secret floating heart - appears after letter phase */}
        {phase === "main" && !secretFound && (
          <FloatingSecretHeart onFound={handleSecretFound} />
        )}

        {/* Main scrollable content */}
        {phase === "main" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative"
            style={{ zIndex: 10 }}
          >
            <MemoriesSection />
            <JourneySection />
            <WhySpecialSection />
            <QuizSection />
            <div id="final-surprise">
              <FinalSurpriseSection activated={secretFound} />
            </div>
            <FriendshipDaySection />
            <BandSection />
            <SignatureSection />
            <SaveButton />

            {/* Footer spacer */}
            <div className="h-16" />
          </motion.div>
        )}
      </div>
    </>
  );
}
