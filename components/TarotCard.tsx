"use client";

import { TarotCard as TarotCardType } from "@/lib/tarot";
import { useEffect, useState } from "react";

interface TarotCardProps {
  card: TarotCardType & { reversed: boolean };
  position: string;
  isRevealed: boolean;
  delay?: number;
}

export default function TarotCard({
  card,
  position,
  isRevealed,
  delay = 0,
}: TarotCardProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (isRevealed) {
      const timer = setTimeout(() => setFlipped(true), delay);
      return () => clearTimeout(timer);
    } else {
      setFlipped(false);
    }
  }, [isRevealed, delay]);

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Position label */}
      <span className="text-xs font-semibold tracking-widest uppercase text-purple-300/80">
        {position}
      </span>

      {/* Card container with 3D flip */}
      <div
        className="relative"
        style={{
          width: "140px",
          height: "240px",
          perspective: "1000px",
        }}
      >
        <div
          className="relative w-full h-full transition-all duration-700 ease-in-out"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Card Back */}
          <div
            className="absolute inset-0 rounded-xl border border-purple-500/30 overflow-hidden shadow-2xl shadow-purple-900/50"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-purple-950 flex flex-col items-center justify-center p-4">
              {/* Mystical pattern */}
              <div className="absolute inset-3 border border-purple-500/20 rounded-lg" />
              <div className="absolute inset-5 border border-purple-500/10 rounded-lg" />
              <div className="text-5xl mb-2 opacity-30">✦</div>
              <div className="grid grid-cols-3 gap-1 opacity-20">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-300" />
                ))}
              </div>
              <div className="text-5xl mt-2 opacity-30">✦</div>
              <div className="absolute bottom-4 text-purple-400/30 text-xs tracking-widest">
                MYSTICA
              </div>
            </div>
          </div>

          {/* Card Front */}
          <div
            className="absolute inset-0 rounded-xl border border-purple-400/40 overflow-hidden shadow-2xl shadow-purple-900/70"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div
              className={`w-full h-full bg-gradient-to-br ${card.color} flex flex-col relative`}
            >
              {/* Inner border */}
              <div className="absolute inset-2 border border-white/20 rounded-lg pointer-events-none" />

              {/* Card number/rank */}
              <div className="px-3 pt-3 text-xs font-bold text-white/80">
                {card.arcana === "major" ? `${card.number}` : card.number}
              </div>

              {/* Symbol */}
              <div
                className={`flex-1 flex items-center justify-center text-6xl ${
                  card.reversed ? "rotate-180" : ""
                }`}
              >
                {card.symbol}
              </div>

              {/* Card name */}
              <div className="p-3 pt-0">
                <p className="text-center text-white font-semibold text-xs leading-tight drop-shadow-lg">
                  {card.name}
                </p>
                {card.reversed && (
                  <p className="text-center text-white/60 text-[10px] mt-0.5">
                    Invertida
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keywords (shown after reveal) */}
      {flipped && (
        <div className="flex flex-wrap gap-1 justify-center max-w-[140px]">
          {card.keywords.slice(0, 2).map((kw) => (
            <span
              key={kw}
              className="text-[10px] px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-700/40"
            >
              {kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
