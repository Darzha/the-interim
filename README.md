# THE INTERIM 

A behavioral neuroscience project visualizing how sleep, stress, diet, movement, and stimulation affect neural regulation. Input your daily lifestyle data and get a region-by-region narrative of how your brain was likely affected.

> Educational only. Not a medical device or clinical tool.
<img width="1920" height="873" alt="Screenshot (8941)" src="https://github.com/user-attachments/assets/dfc5b455-b4fb-4ae3-8b7f-cadefdb4848e" />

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
