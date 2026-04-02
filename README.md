# 🎯 Interview Prep

A voice-powered interview practice app that lets you speak your answers out loud and get instant AI feedback — scored, structured, and actionable.

Built with Next.js 15, the Web Speech API, and OpenAI.

---

## How it works

1. **Pick a role** — choose from Software Engineer, Product Manager, Data Scientist, UX Designer, or DevOps Engineer
2. **Select a question** — each role has 8 curated questions across difficulty levels (Easy / Medium / Hard)
3. **Record your answer** — speak naturally, your answer is transcribed in real time via the Web Speech API
4. **Get AI feedback** — GPT-4o-mini evaluates your response and returns a score (1–10) plus structured feedback on strengths, weaknesses, and improvement tips

---

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [OpenAI API](https://platform.openai.com/) — `gpt-4o-mini` for evaluation
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) — browser-native speech recognition
- [Lucide React](https://lucide.dev/) — icons

> **Browser support:** Speech recognition requires Chrome or Edge. Firefox is not supported.

---

## Getting started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd interview-prep
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Then open `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=your-api-key-here
```

Get a key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys).

Optional overrides:

```env
# Use a custom base URL (e.g. Azure OpenAI, GitHub Models, local proxy)
OPENAI_BASE_URL=https://models.github.ai/inference

# Override the model (default: gpt-4o-mini)
OPENAI_MODEL=gpt-4o-mini
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project structure

```
app/
  page.tsx                  # Home — role selection
  [role]/
    page.tsx                # Question list for a role
    [questionId]/
      page.tsx              # Question detail page
      AnswerClient.tsx      # Recording + evaluation flow
  api/evaluate/route.ts     # POST /api/evaluate — OpenAI evaluation endpoint
components/
  VoiceRecorder.tsx         # Web Speech API recorder with live transcript
  FeedbackDisplay.tsx       # Score ring + strengths / weaknesses / suggestions
lib/
  questions.ts              # All roles and questions data
```

---

## API

`POST /api/evaluate`

```json
{
  "role": "Software Engineer",
  "question": "Tell me about a challenging technical problem you solved.",
  "answer": "In my last role I..."
}
```

Returns:

```json
{
  "score": 7,
  "summary": "A solid answer with good structure but lacking specific metrics.",
  "strengths": ["Clear problem framing", "Mentioned collaboration"],
  "weaknesses": ["No quantifiable outcome", "STAR method incomplete"],
  "improvements": ["Add a concrete result", "Mention what you'd do differently"]
}
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
