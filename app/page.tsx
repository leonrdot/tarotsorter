"use client";

import { useState, useCallback } from "react";
import TarotCard from "@/components/TarotCard";
import ReadingResult from "@/components/ReadingResult";
import StarsBackground from "@/components/StarsBackground";
import { drawCards, SPREAD_POSITIONS, TarotCard as TarotCardType } from "@/lib/tarot";

type DrawnCard = TarotCardType & { reversed: boolean };

type AppState = "idle" | "drawn" | "loading" | "done";

export default function Home() {
  const [state, setState] = useState<AppState>("idle");
  const [question, setQuestion] = useState("");
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [interpretation, setInterpretation] = useState("");
  const [cardsRevealed, setCardsRevealed] = useState(false);

  const handleDraw = useCallback(() => {
    const drawn = drawCards(3);
    setCards(drawn);
    setInterpretation("");
    setCardsRevealed(false);
    setState("drawn");

    // Auto-reveal cards after a short delay
    setTimeout(() => {
      setCardsRevealed(true);
    }, 300);
  }, []);

  const handleGetReading = useCallback(async () => {
    setState("loading");

    try {
      const res = await fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cards, question }),
      });

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setInterpretation(data.interpretation);
      setState("done");
    } catch (err) {
      console.error(err);
      setInterpretation("Erro ao obter a leitura. Por favor, tente novamente.");
      setState("done");
    }
  }, [cards, question]);

  const handleReset = useCallback(() => {
    setState("idle");
    setCards([]);
    setInterpretation("");
    setCardsRevealed(false);
    setQuestion("");
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Stars background */}
      <StarsBackground />

      {/* Radial gradient overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(88,28,135,0.35) 0%, transparent 65%), radial-gradient(ellipse at 80% 80%, rgba(49,10,90,0.25) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="pt-12 pb-8 text-center px-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-3xl text-purple-400">✦</span>
            <h1
              className="text-5xl md:text-6xl font-bold text-purple-100 tracking-[0.2em] glow-text"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              MYSTICA
            </h1>
            <span className="text-3xl text-purple-400">✦</span>
          </div>
          <p
            className="text-purple-300 tracking-widest uppercase text-sm"
            style={{ fontFamily: "var(--font-crimson)" }}
          >
            Tarô · Intuição · Revelação
          </p>
          <div className="mt-4 flex justify-center">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col items-center px-4 pb-16">
          {/* Intro / Question area */}
          {state === "idle" && (
            <div className="w-full max-w-lg text-center space-y-8 mt-6">
              <div
                className="text-purple-200 text-xl leading-relaxed"
                style={{ fontFamily: "var(--font-crimson)" }}
              >
                Concentre-se em sua pergunta interior. As cartas revelarão o
                passado que moldou você, o presente que o define e o futuro que
                o aguarda.
              </div>

              {/* Optional question input */}
              <div className="space-y-2">
                <label className="block text-purple-400 text-xs tracking-widest uppercase">
                  Sua pergunta (opcional)
                </label>
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="O que você deseja saber? Ex: Como está minha vida amorosa?"
                  rows={3}
                  className="w-full rounded-xl bg-purple-950/50 border border-purple-600/40 text-purple-100 placeholder:text-purple-600 px-4 py-3 resize-none focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400/30 transition-all"
                  style={{ fontFamily: "var(--font-crimson)", fontSize: "1.05rem" }}
                />
              </div>

              {/* Draw button */}
              <button
                onClick={handleDraw}
                className="group relative px-10 py-4 rounded-full font-semibold tracking-widest uppercase text-sm text-purple-100 transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  background:
                    "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #4c1d95 100%)",
                  boxShadow:
                    "0 0 30px rgba(124, 58, 237, 0.4), 0 0 60px rgba(124, 58, 237, 0.1), inset 0 1px 0 rgba(255,255,255,0.1)",
                  fontFamily: "var(--font-cinzel)",
                }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  <span>✦</span>
                  <span>Tirar as Cartas</span>
                  <span>✦</span>
                </span>
              </button>
            </div>
          )}

          {/* Cards spread */}
          {(state === "drawn" || state === "loading" || state === "done") && (
            <div className="w-full flex flex-col items-center gap-10 mt-4">
              {/* Question display */}
              {question && (
                <div
                  className="max-w-lg text-center text-purple-200 text-base italic border border-purple-500/20 rounded-xl px-6 py-3 bg-purple-950/30"
                  style={{ fontFamily: "var(--font-crimson)" }}
                >
                  &ldquo;{question}&rdquo;
                </div>
              )}

              {/* 3 cards */}
              <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                {cards.map((card, i) => (
                  <TarotCard
                    key={card.id}
                    card={card}
                    position={SPREAD_POSITIONS[i]}
                    isRevealed={cardsRevealed}
                    delay={i * 400}
                  />
                ))}
              </div>

              {/* Action buttons */}
              {state === "drawn" && (
                <button
                  onClick={handleGetReading}
                  className="px-10 py-4 rounded-full font-semibold tracking-widest uppercase text-sm text-purple-100 transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    background:
                      "linear-gradient(135deg, #1e1b4b 0%, #4338ca 50%, #1e1b4b 100%)",
                    boxShadow:
                      "0 0 25px rgba(99, 102, 241, 0.4), 0 0 50px rgba(99, 102, 241, 0.1)",
                    fontFamily: "var(--font-cinzel)",
                  }}
                >
                  <span className="flex items-center gap-3">
                    <span>🔮</span>
                    <span>Revelar a Leitura</span>
                  </span>
                </button>
              )}

              {/* Loading / Result */}
              <ReadingResult
                interpretation={interpretation}
                isLoading={state === "loading"}
              />

              {/* New reading button */}
              {state === "done" && (
                <button
                  onClick={handleReset}
                  className="mt-4 px-8 py-3 rounded-full border border-purple-500/40 text-purple-300 hover:border-purple-400 hover:text-purple-200 transition-all text-sm tracking-widest uppercase"
                  style={{ fontFamily: "var(--font-cinzel)" }}
                >
                  ✦ Nova Leitura ✦
                </button>
              )}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center py-6 text-purple-700 text-xs tracking-widest">
          <div className="flex justify-center mb-2">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-700 to-transparent" />
          </div>
          MYSTICA · AS CARTAS REVELAM, VOCÊ DECIDE
        </footer>
      </div>
    </div>
  );
}
