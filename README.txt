HealthSignal AI
Domain: Personal Wellness rule-based health scoring + LLM-generated personalized daily routine


Summary:
HealthSignal AI accepts daily wellness metrics (steps, hydration, sleep, stress, mood, heart rate), applies deterministic rules to produce tags and a 0–100 wellness score, and uses an LLM to generate a single-paragraph personalized daily routine followed by brief encouragement. The project provides a simple web frontend and a Node.js backend (Express) that connects the rule engine, scoring engine, and LLM.



1 — Features implemented

      1. Rule Engine (ruleEngine.js): converts numeric inputs into tags (bad / normal / good / extreme) using the thresholds you defined.

      2. Scoring (scoring.js): produces a numeric wellness score (0–100) using the tags and adds human-readable details.

      3. LLM Insights (llmInsights.js): calls Groq (via groq-sdk) to generate a single-paragraph routine-first output: a short routine followed by encouragement and a tiny humorous touch.

If the LLM call fails or the model is unavailable, the server falls back to a local single-paragraph insight generator (no external API).

      4. API server (server.js): Express server exposing POST /analyze and a test endpoint /test-groq to verify the API key is loaded.

      5.Frontend (HTML + app.js): A simple web form that posts JSON to /analyze and displays the single paragraph insight.

      6.CORS enabled so the frontend (if opened from file or served) can call the backend during development.




2 — Quickstart 

Requirements
1. Node.js 18+ (we used Node 22 during development; Node ≥18 is fine)

2. A Groq API key (if you want LLM-generated insights). If you prefer offline/free demo, you may run without it — the fallback will provide a local routine.


Install & run
1. Clone the repo:
git clone <your-repo-url>
cd <repo-folder>

2. Install dependencies:
npm install

3. Create .env (copy from .env.example if present) and set keys:
GROQ_API_KEY=your_actual_groq_api_key_here
PORT=3000
(If you do not have a Groq key, you can leave GROQ_API_KEY empty. The server will use the local fallback.)

4. Start the server:
node server.js

Or for development with auto-reload:
npx nodemon server.js


5. Open the frontend:
Open app.html in a browser

6. Fill in the form and click Generate Insight. The single-paragraph routine + encouragement will appear in the result card.




3 — Project structure (exact files you should have)
healthsignal-ai/
├── backend/
│   ├── server.js           # Express API server
│   ├── ruleEngine.js       # Tagging rules
│   ├── scoring.js          # Scoring engine
│   ├── llmInsights.js      # LLM integration + local fallback
│   └── package.json        # Node dependencies & start script
├── frontend/
│   ├── index.html          # Form UI
│   ├── app.js              # Frontend JS that calls POST /analyze
│   └── app.css             # Optional styles
├── .env.example
└── README.md               # This file

In conversations we used server.js in the repo root in some examples; adapt the paths above to match your repo layout. The code examples and instructions use server.js at the backend root.



4 — Environment variables & configuration

Place these in a .env file at the project (backend) root:
GROQ_API_KEY=your_real_groq_api_key_here   # optional — required for LLM calls
PORT=3000                                  # optional; default in code is 3000


Important: Do NOT commit .env to Git. Add .env to .gitignore.



5 — API
POST /analyze

Description: Accepts JSON with user wellness metrics, returns { score, tags, details, insight }. The insight is a single paragraph starting with a short routine and ending with a brief encouragement/joke.

Request JSON (example):

{
  "sleepHours": 5,
  "stressLevel": 8,
  "steps": 2500,
  "hydration": 0.8,
  "heartRate": 105,
  "mood": "stressed"
}


Response JSON (example):

{
  "score": 38,
  "tags": ["sleep-bad","stress-extreme","steps-bad","hydration-bad","heartrate-extreme","mood-extreme"],
  "details": ["Low sleep","High stress","Low activity","Low hydration","Elevated heart rate"],
  "insight": "Short routine-first paragraph that starts with a simple morning/afternoon/evening routine and ends with encouragement and a tiny joke."
}


Notes:
1. score is an integer 0–100.
2. tags are strings produced by ruleEngine.js matching the categories we implemented.
3. insight is always a single paragraph thanks to the prompt constraints and output cleaning; if LLM fails, the fallback generates a single paragraph too.



6 — Rule engine & scoring 

These are the thresholds currently in ruleEngine.js and scoring.js 

Sleep (hours)

1. <= 3 → sleep-bad

2. 4–5 → sleep-normal

3. 6–8 → sleep-good

4. >= 9 → sleep-extreme


Stress (1–10)

1. 1–3 → stress-good

2. 4–6 → stress-normal

3. 7–8 → stress-bad

4. >= 9 → stress-extreme


Steps

1. <= 2000 → steps-bad

2. 2001–5000 → steps-normal

3. 5001–10000 → steps-good

4. > 10000 → steps-extreme


Hydration (liters)

1. < 1.0 → hydration-bad

2. 1.0–1.4 → hydration-normal

3. 1.5–3.0 → hydration-good

4. > 3.0 → hydration-extreme


Heart rate (BPM)

1. < 40 or > 120 → heartrate-extreme

2. 91–120 → heartrate-bad

3. (40–50) OR (71–90) → heartrate-normal

4. 51–70 → heartrate-good


Mood (categorical)

1. happy → mood-good

2. neutral → mood-normal

3. tired → mood-bad

4. stressed → mood-extreme

5. Scoring rules (scoring.js)

Start at 100.

Each tag applies an additive/subtractive weigh:

Good tags → +10

Normal tags → 0

Bad tags → -10

Extreme tags → -20 to -25

Final score is clamped to [0, 100].

scoring.js also returns details[] (human-readable reason strings) which are used in logs and optional UI display.

7 — LLM integration details

File: llmInsights.js
SDK: groq-sdk (installed via npm install groq-sdk)
Env var used: GROQ_API_KEY


Model name: The code uses openai/gpt-oss-120b depending on your configuration. NOTE: Model availability depends on your Groq account; if that model returns model_not_found, update the model name in llmInsights.js to one your account has access to (check console.groq.com/models).

Prompt behavior: The server sends a structured prompt that asks the model to:

Generate a routine-first short daily routine (morning/afternoon/evening; water schedule; short exercise suggestions).

Then add a short encouragement/motivational sentence with a tiny joke.

Output must be one single paragraph (the code enforces this by collapsing whitespace).

Fallback: if the API call fails (network, key, or model not available), llmInsights.js returns a local synthesized single-paragraph insight that includes a short routine and encouragement — so the app never returns an empty insight.



8 — Frontend behavior

File: frontend/app.html and frontend/app.js

The form collects values (sleepHours, stressLevel, steps, hydration, heartRate, mood).

On submit, app.js sends a POST to http://localhost:3000/analyze.

Displays the insight paragraph in #resultCard and shows a processing message while waiting.

CORS: backend enables cors() so the frontend can call the API during development.



9 — Troubleshooting & common errors

GROQ_API_KEY not found → ensure .env exists and dotenv is loaded in server.js/llmInsights.js. Restart server after editing .env.

model_not_found or 404 from Groq → log into the Groq console, check available models, and update model in llmInsights.js to one you have access to.

401 Unauthorized → the key is invalid or expired; regenerate in Groq console.

CORS errors in browser → confirm backend has app.use(cors()) and that you are calling http://localhost:3000 exactly.

If server crashes on start → check terminal for stack trace and ensure required modules are installed (npm install).



10 — Future improvements (planned, not implemented)

These are suggestions that are not implemented in the current code, but are realistic next steps:

User profiles and historical tracking

Trend charts and score history

Multiple LLM personalities (friendly, clinical, concise)

Personalization from historical data