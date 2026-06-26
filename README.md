# THE INTERIM 

A behavioral neuroscience project that translates your daily habits into a region-by-region neurocognitive report. Log your sleep, stress, diet, movement, screen time, and focus to see how different brain systems were likely affected, along with the downstream effects across interconnected neural regions.

> Educational only. Not a medical device or clinical tool.
<img width="1920" height="873" alt="Screenshot (8941)" src="https://github.com/user-attachments/assets/dfc5b455-b4fb-4ae3-8b7f-cadefdb4848e" />

## Features

- Interactive 3D brain visualization
- Lifestyle-based neurocognitive reports
- Brain-region interaction mapping
- AI-generated explanations of predicted cognitive effects
- Personalized summaries based on user inputs

## Technologies

- React
- Three.js / React Three Fiber (if applicable)
- Node.js
- Anthropic API
- JavaScript

## Run locally

```bash
cd neural-visualizer
npm install
copy .env.example .env   # Windows  /  cp .env.example .env  on Mac
```
Open `.env`, paste your key from https://console.anthropic.com, save.
```bash
npm start
```
→ Open http://localhost:3000

## Make it public (Railway)

1. Push to a GitHub repo (can be private)
2. Go to https://railway.app → New Project → Deploy from GitHub repo
3. In Railway: Variables tab → add ANTHROPIC_API_KEY = your key
4. Deploy → Railway gives you a public URL to share with anyone
