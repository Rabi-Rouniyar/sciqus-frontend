import React, { useEffect, useRef, useState } from "react";

const IMAGES = [
  "https://images.unsplash.com/photo-1503264116251-35a269479413?w=1600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506765515384-028b60a970df?w=1600&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=1600&q=80&auto=format&fit=crop",
];

export default function SimpleCarousel({ height = "h-56", interval = 3500 }) {
  const [index, setIndex] = useState(0);
  const hoverRef = useRef(false);
  const timer = useRef(null);

  useEffect(() => {
    const start = () => {
      clearInterval(timer.current);
      timer.current = setInterval(() => {
        if (!hoverRef.current) setIndex((i) => (i + 1) % IMAGES.length);
      }, interval);
    };
    start();
    return () => clearInterval(timer.current);
  }, [interval]);

  return (
    <div
      className={`relative overflow-hidden rounded-lg shadow-sm bg-gray-100 ${height}`}
      onMouseEnter={() => (hoverRef.current = true)}
      onMouseLeave={() => (hoverRef.current = false)}
    >
      {IMAGES.map((src, i) => (
        <img
          key={i}
          src={`${src}`}
          alt={`carousel-${i}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        />
      ))}

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {IMAGES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-white" : "bg-white/60"
            }`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
