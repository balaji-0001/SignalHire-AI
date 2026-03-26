# SignalHire AI — Recruiter Intelligence System

A smart recruiter dashboard that analyzes resumes against job descriptions using AI to provide match scores, skill gap analysis, project credibility scoring, and unconscious bias detection.

## Features

- **Resume vs JD Matching** — Upload a PDF resume and paste a job description to get an instant match score (0–100)
- **Skill Gap Analysis** — Identifies matched skills, missing skills, and bonus skills not asked for
- **Project Credibility Score** — Evaluates the complexity and realism of listed projects
- **Bias Detection** — Flags unconscious bias indicators such as photos, age markers, or gendered language

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Recharts
- Google Gemini API (`@google/genai`)

## Getting Started

### Prerequisites

- Node.js 18+
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

### Installation

```bash
git clone https://github.com/your-username/signalhire-ai.git
cd signalhire-ai
npm install
```

### Configuration

Copy the example env file and add your API key:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
API_KEY=your_gemini_api_key_here
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

## Deployment

This project is ready to deploy on [Netlify](https://netlify.com) or any static hosting platform. Set the `API_KEY` environment variable in your hosting dashboard.

## Live Demo

[https://signalhire0001.netlify.app/](https://signalhire0001.netlify.app/)

## License

MIT
