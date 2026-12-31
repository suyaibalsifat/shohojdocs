# ShohojDocs — Plain-Bangla Document X-Ray

Explains confusing medical prescriptions, official/tax notices, and suspicious financial messages in plain Bangla and English, with risk flags, an interactive checklist, and voice read-aloud.

- **Domain:** Domain B — UN SDG 10 (Reduced Inequalities)
- **UN Target:** Target 10.2 (social, economic, and political inclusion)
- **Intended Users:** Elderly citizens, patients, small shop owners, job seekers, and community help desks who struggle with dense English or bureaucratic jargon.

## Features

- **Plain-Bangla & English X-Ray (`/app`):** Upload a photo (JPG/PNG/WEBP under 4 MB) or paste text to extract a plain summary, risk level (`SAFE`, `CAUTION`, `HIGH_RISK`), key fields, deadline, and step-by-step checklist.
- **Risk Highlighting & Read-Aloud:** Highlights risky phrases (upfront fees, bKash/Nagad/OTP requests, urgent timers) and reads summaries aloud via the browser Web Speech API (`bn-BD` / `en-US`).
- **Role-Based Access Control (`/login` & `/admin`):** HMAC-signed `HttpOnly` cookie sessions (`proxy.ts`) separating Citizen (`/app`) and Admin (`/admin`) views.

## Dependency Versions (Node.js 22.18+)

- `next`: `16.5.3`
- `react` / `react-dom`: `19.3.1`
- `@google/genai`: `^3.12.0`
- `lucide-react`: `^1.97.0`
- `tailwindcss` / `@tailwindcss/turbopack`: `4.3.3`
- `typescript`: `^5`

## Build, Run & Test

```bash
npm ci
# Create .env.local with:
# GEMINI_API_KEY=your_key_here
# AUTH_SECRET=any_long_random_secret_string

npm test
npm run lint
npm run build && npm start
```
