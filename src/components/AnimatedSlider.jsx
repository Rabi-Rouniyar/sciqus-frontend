import React, { useEffect, useRef, useState } from "react";

const IMAGES = [
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=1600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503602642458-232111445657?w=1600&q=80&auto=format&fit=crop",
];

export default function AnimatedSlider({ height = "h-56", interval = 4000 }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const start = () => {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setIndex((i) => (i + 1) % IMAGES.length);
      }, interval);
    };
    start();
    return () => clearInterval(timerRef.current);
  }, [interval]);

  const prev = () => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
  const next = () => setIndex((i) => (i + 1) % IMAGES.length);

  return (
    <div className={`relative overflow-hidden rounded-lg shadow-sm bg-gray-100 ${height}`}>
      {IMAGES.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`animated-${i}`}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
            i === index ? "translate-x-0 z-10 opacity-100" : "translate-x-[-6%] z-0 opacity-0"
          }`}
        />
      ))}

      {/* Caption */}
      <div className="absolute left-4 bottom-4 bg-black/45 text-white px-3 py-2 rounded-md">
        <div className="text-sm font-medium">Featured — Slide {index + 1}</div>
        <div className="text-xs text-white/80">Engaging caption for the slide</div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 z-20"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full hover:bg-black/60 z-20"
      >
        ›
      </button>
    </div>
  );
}
