require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/analyze', async (req, res) => {
  const key = (process.env.ANTHROPIC_API_KEY || '').trim();
  if (!key || key === 'your_api_key_here') {
    return res.status(500).json({ error: 'API key not set. Open .env and paste your key after ANTHROPIC_API_KEY=' });
  }

  const { sleep, stress, focus, mood, activity, food, screen } = req.body;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2800,
        messages: [{ role: 'user', content: buildPrompt({ sleep, stress, focus, mood, activity, food, screen }) }]
      })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    const raw = data.content?.[0]?.text || '';
    const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
    res.json(parsed);

  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

function buildPrompt(i) {
  return `You are generating a classified neurocognitive review. Seven brain systems are filing their individual reports on today's cognitive session. Each system has a distinct voice, competing priorities, and genuine grievances with the others.

USER DATA (today's inputs):
- Sleep: ${i.sleep || 'not provided'} hours
- Stress / Anxiety: ${i.stress}/10
- Focus: ${i.focus}/10
- Mood: ${i.mood}/10
- Physical activity: "${i.activity || 'none'}"
- Food & drink: "${i.food || 'not provided'}"
- Screen time: ${i.screen || 'not provided'} hours

Each system files a report in its own voice. The neuroscience must be accurate. The tone must match the character. Systems may reference, blame, or dispute other systems by name.

CHARACTER VOICES — write each region's analysis in this voice:

FRONTAL LOBE = Executive Network
Voice: exhausted strategist. Precise. Restrained. Quietly judgmental. Cares about discipline, coherence, planning. Speaks in measured sentences. Does not panic — but notices everything. Slightly condescending toward the systems that can't control themselves.

MOTOR CORTEX = The Executor  
Voice: pragmatic, direct, results-oriented. Focused on what was actually done physically vs. what was intended. Faintly contemptuous of systems that only think. Credits exercise honestly. Notices when the body was asked to perform without adequate preparation. Dry, brief, no filler.

PARIETAL LOBE = Sensory Gatekeeper
Voice: overstimulated, irritated, quietly overwhelmed. Manages the volume of sensory and spatial input. Screen time is a personal attack. Fragmented attention is an insult. Writes in clipped, slightly exhausted sentences. Doesn't complain dramatically — just notes, with visible fatigue, what it was forced to process.

OCCIPITAL LOBE = The Visual Processor
Voice: clinical, detached, almost mechanical. Reports on what it received and how well it handled it. Screen hours are logged like incident reports. Sleep deprivation is noted as a processing degradation, not a complaint. Occasionally eerie in its neutrality. Does not editorialize — but the data speaks.

TEMPORAL LOBE = Memory Archivist
Voice: eerie, reflective, pattern-obsessed. Compares today's inputs to previous sessions. Notes what was encoded, what was lost, what patterns are recurring. References the hippocampus and cortisol like old colleagues. Speaks slowly, as if retrieving something. Occasionally unsettling in its accuracy.

BRAINSTEM = Circadian Authority
Voice: ancient, passive-aggressive, biologically judgmental. Has been regulating sleep-wake cycles since before cognition was fashionable. Does not raise its voice. Simply notes what was violated and what the consequences were. Has no interest in excuses. Sleep debt is recorded without sympathy. Caffeine is acknowledged with weary familiarity.

CEREBELLUM = The Background System
Voice: philosophical, observant, slightly detached. Runs procedural and motor memory mostly unnoticed. Notices cognitive load through the lens of physical coordination and timing. Occasionally existential about being overlooked. Dry observations about what the body was asked to do vs. what the mind thought it was doing.

CHAIN RULE: The "chain" field must name a specific second system and describe a real mechanistic consequence. Systems should occasionally blame each other. e.g. "The Executive Network's degraded coherence created conditions the Threat Engine interpreted as unresolved risk — which it handled, characteristically, by amplifying."

TONE RULES:
- Dry. Not theatrical. Psychologically observant.
- Humor must be restrained and dark, not meme-like.
- No wellness language. No motivational framing. No "you've got this."
- Probabilistic: use "likely," "patterns suggest," "consistent with," "several systems responded as if"
- Educational: ground everything in real neuroscience (adenosine, cortisol, LTP, REM, etc.)
- Emotionally intelligent without sounding therapeutic.

Return ONLY raw JSON — no markdown, no backticks:
{
  "overall": "One dry, precise sentence (max 22 words) summarizing today's session — written as if by a detached systems auditor",
  "regions": [
    {
      "id": "frontal",
      "name": "Frontal Lobe",
      "state": "underactive",
      "headline": "Max 7 words. Dry and specific. No exclamation marks.",
      "body": "2-3 sentences in the Executive Network voice. Reference actual data (sleep hours, stress score, food). Real neuroscience. Restrained judgment.",
      "chain": "One sentence naming a specific second system and the mechanistic consequence."
    }
  ]
}

Analyze ALL 7 regions with EXACTLY these IDs:
"frontal" | "motor" | "parietal" | "occipital" | "temporal" | "brainstem" | "cerebellum"

State must be exactly one of: overactive | underactive | impaired | balanced | elevated | compensating

Raw JSON only. All 7 regions. No exceptions.`;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  const key = (process.env.ANTHROPIC_API_KEY || '').trim();
  console.log(`\n🧠 Neural Visualizer → http://localhost:${PORT}`);
  console.log(key && key !== 'your_api_key_here'
    ? `✅ API key loaded (${key.slice(0, 12)}...)\n`
    : `❌ No API key — open .env and set ANTHROPIC_API_KEY\n`);
});
