"use client";

import { useEffect, useState } from "react";

interface ReadingResultProps {
  interpretation: string;
  isLoading: boolean;
}

// Simple markdown renderer
function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-bold text-purple-300 mt-5 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold text-purple-200 mt-6 mb-3">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold text-purple-100 mt-6 mb-3">$1</h1>')
    .replace(/^\d\. (.+)$/gm, '<li class="ml-4 mb-1 list-decimal text-purple-100">$1</li>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 mb-1 list-disc text-purple-100">$1</li>')
    .replace(/\n\n/g, '</p><p class="mb-3 text-purple-100 leading-relaxed">')
    .replace(/\n/g, "<br/>");
}

export default function ReadingResult({
  interpretation,
  isLoading,
}: ReadingResultProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!interpretation) {
      setDisplayedText("");
      return;
    }

    setIsTyping(true);
    setDisplayedText("");

    let i = 0;
    const interval = setInterval(() => {
      if (i < interpretation.length) {
        setDisplayedText(interpretation.slice(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 8);

    return () => clearInterval(interval);
  }, [interpretation]);

  if (!isLoading && !interpretation) return null;

  return (
    <div className="mt-10 w-full max-w-3xl mx-auto">
      <div className="relative rounded-2xl border border-purple-500/30 bg-purple-950/40 backdrop-blur-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-purple-500/20 flex items-center gap-3">
          <span className="text-2xl">🔮</span>
          <div>
            <h2 className="text-purple-200 font-semibold text-lg">
              Leitura de Mystica
            </h2>
            <p className="text-purple-400 text-xs">Interpretação das suas cartas</p>
          </div>
          {(isLoading || isTyping) && (
            <div className="ml-auto flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoading && !displayedText ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-4 rounded bg-purple-800/40 animate-pulse"
                  style={{ width: `${85 - i * 8}%` }}
                />
              ))}
              <p className="text-purple-400 text-sm text-center pt-2">
                As cartas estão sendo interpretadas...
              </p>
            </div>
          ) : (
            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{
                __html: `<p class="mb-3 text-purple-100 leading-relaxed">${renderMarkdown(displayedText)}</p>`,
              }}
            />
          )}
        </div>

        {/* Decorative gradient bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      </div>
    </div>
  );
}
