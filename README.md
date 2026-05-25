# ✦ Mystica — SaaS de Leituras de Tarô

Uma aplicação de tarô com IA que interpreta tiragens de **Passado · Presente · Futuro** usando o modelo Claude da Anthropic.

## ✨ Funcionalidades

- 🃏 **78 cartas do baralho completo** (Arcanos Maiores + Menores)
- 🔄 **Cartas invertidas** (50% de chance aleatória)
- 🎴 **Animação de virada 3D** das cartas
- 🔮 **Interpretação com IA** pela personagem Mystica (Claude)
- ⭐ **Fundo animado** com estrelas
- 📱 **Responsivo** para mobile e desktop
- 🌙 **Tema místico** com fontes especiais e gradientes roxos

## 🚀 Como rodar localmente

### 1. Clone e instale

```bash
git clone <url-do-repo>
cd tarotsorter
npm install
```

### 2. Configure a API Key

```bash
cp .env.local.example .env.local
```

Edite `.env.local` e adicione sua chave da Anthropic:

```
ANTHROPIC_API_KEY=sk-ant-sua-chave-aqui
```

> Obtenha sua chave em: https://console.anthropic.com/

### 3. Rode em desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🏗️ Stack

| Tecnologia | Uso |
|---|---|
| **Next.js 14** | Framework full-stack (App Router) |
| **TypeScript** | Tipagem |
| **Tailwind CSS** | Estilização |
| **Anthropic SDK** | Claude API para interpretações |
| **Fontes Google** | Cinzel + Crimson Text |

## 📦 Deploy na Vercel

```bash
# 1. Faça push para o GitHub
git push origin main

# 2. Importe o projeto na Vercel (vercel.com)
# 3. Adicione a variável de ambiente ANTHROPIC_API_KEY
# 4. Deploy automático!
```

## 🔮 Como funciona

1. Usuário acessa o app e opcionalmente digita uma pergunta
2. Clica em **"Tirar as Cartas"** — 3 cartas são selecionadas aleatoriamente
3. As cartas se revelam com animação 3D flip
4. Usuário clica em **"Revelar a Leitura"**
5. A API chama Claude com as cartas e posições (Passado/Presente/Futuro)
6. Mystica interpreta as cartas e exibe a leitura com efeito de digitação

## 📁 Estrutura

```
app/
  page.tsx              # Página principal (Client Component)
  layout.tsx            # Layout com fontes e metadata
  globals.css           # Estilos globais + tema escuro
  api/
    reading/
      route.ts          # API Route → chama Claude

components/
  TarotCard.tsx         # Carta com flip 3D
  ReadingResult.tsx     # Exibe a interpretação com efeito typewriter
  StarsBackground.tsx   # Canvas animado com estrelas

lib/
  tarot.ts              # 78 cartas, dados, função drawCards()
```
