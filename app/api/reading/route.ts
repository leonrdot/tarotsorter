import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { TarotCard, SPREAD_POSITIONS } from "@/lib/tarot";

const client = new Anthropic();

interface DrawnCard extends TarotCard {
  reversed: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const { cards, question }: { cards: DrawnCard[]; question: string } =
      await request.json();

    if (!cards || cards.length !== 3) {
      return NextResponse.json(
        { error: "É necessário exatamente 3 cartas." },
        { status: 400 }
      );
    }

    const cardDescriptions = cards
      .map((card, i) => {
        const position = SPREAD_POSITIONS[i];
        const orientation = card.reversed ? "Invertida" : "Normal";
        const meaning = card.reversed
          ? card.meaningReversed
          : card.meaningUpright;
        return `**${position}**: ${card.name} (${orientation})
   - Palavras-chave: ${card.keywords.join(", ")}
   - Significado: ${meaning}`;
      })
      .join("\n\n");

    const systemPrompt = `Você é Mystica, uma taróloga experiente e empática com 20 anos de prática.
Você interpreta o tarô de forma sábia, acolhedora e perspicaz, combinando tradição esotérica com psicologia moderna.
Suas leituras são profundas, poéticas e transformadoras — nunca fatalistas, sempre orientadas ao crescimento pessoal.
Responda sempre em português brasileiro, com linguagem fluída e cálida.
Formate sua resposta usando markdown, com seções claras para cada carta e uma síntese final.`;

    const userMessage = `${question ? `A consulente pergunta: "${question}"\n\n` : "A consulente pediu uma leitura geral de seu momento de vida.\n\n"}As cartas tiradas na tiragem Passado-Presente-Futuro foram:\n\n${cardDescriptions}\n\nFaça uma interpretação profunda e conectada das três cartas, considerando como elas dialogam entre si e o que revelam para a consulente. Inclua:\n1. Interpretação individual de cada carta no seu posicionamento\n2. O fio condutor que conecta as três cartas\n3. Uma mensagem de orientação final\n\nSeja acolhedora, perspicaz e inspiradora.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const interpretation =
      message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({ interpretation });
  } catch (error) {
    console.error("Error generating reading:", error);
    return NextResponse.json(
      { error: "Erro ao gerar leitura. Tente novamente." },
      { status: 500 }
    );
  }
}
