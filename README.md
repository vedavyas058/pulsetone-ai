# PulseTone

An accessible, responsive English text sentiment analyzer structured for Vercel.

## Architecture
- **`frontend/index.html`** — Complete UI and client-side inference using the official Hugging Face Transformers.js package (`@huggingface/transformers`). Sentiment inference runs **locally in the browser**, not on the backend. No API keys or secrets are required.
- **`api/config.js`** — Vercel serverless function (`GET /api/config`) returning the app configuration (model ID, CDN URL, character limit) and sample texts used by the frontend.
- **`vercel.json`** — Rewrites `/` to `/frontend/index.html` while keeping `/api/config` routed as a serverless function.

## Deploy on Vercel
1. Push `vercel.json`, `api/config.js`, `frontend/index.html`, and `README.md` to a GitHub repository.
2. Open Vercel, click **Add New → Project**, and import the repository.
3. Keep the default framework preset (**Other**) and no build command or environment variables.
4. Click **Deploy**.

## Test Steps
1. **Verify the backend endpoint:** Open `https://<your-vercel-url>/api/config` and confirm it returns JSON with `appName`, `inferenceLocation: "browser"`, `modelId`, and `samples`.
2. **Verify the frontend:** Open `https://<your-vercel-url>/` and confirm the header badge reads `Config: /api/config` and the sample chips (**Positive**, **Negative**, **Mixed**) appear.
3. **Verify browser inference:** Click a sample chip and press **Analyze Sentiment** (or `Ctrl/Cmd + Enter`). On the first run, the browser downloads and caches the model from Hugging Face and shows progress; subsequent runs execute locally in milliseconds.
4. **Verify accessibility & controls:** Press `Esc` to clear the text, or submit an empty box to confirm the error and **Retry** states display cleanly.