# Turn on the FREE live AI sample (about 10 minutes, no payment needed)

The "See it before you order" box can build a real sample from any brief.
It needs a tiny server function, because an AI key must never be placed inside a web page.
Without it, the box still works using the built-in templates.

Claude itself has no free way to be called from a website (its free plan is only for people typing in the Claude app).
So there are two free routes, and the page already supports both:

1. FREE live build on your site: a free Google Gemini key (steps below).
2. FREE build by the customer: the "Open in Claude (free)" button on the page. It opens the customer's own
   Claude account with their description already typed in. Nothing to set up.

## Part 1: Get a free Gemini key
1. Go to aistudio.google.com/apikey and sign in with a Google account.
2. Create an API key and copy it.
3. Google's free tier has daily limits that are shown inside AI Studio (open "Rate limits" there). When the daily limit
   is used up, the page shows a friendly message and falls back to the template sample.
4. Google can use free-tier prompts to improve its products, so your customers' descriptions go to Google.
   The page already tells visitors that their text is sent to an AI service.

## Part 2: Put the site on Vercel (free plan)
Option A (easiest):
1. Upload this whole folder to a GitHub repository.
2. On vercel.com choose "Add New Project", import that repository and press Deploy.

Option B (command line):
1. Install Node.js, then run:  npm i -g vercel
2. Inside this folder run:  vercel

## Part 3: Add your key
1. In Vercel open the project, then Settings, then Environment Variables.
2. Add  GEMINI_API_KEY  with your key as the value.
3. Optional:
   - GEMINI_MODEL: the default is gemini-3.8-flash. If Google retires it, pick another model marked free on
     ai.google.dev/gemini-api/docs/pricing and put its ID here.
   - ALLOWED_ORIGINS: your site address, for example https://elgraphics.com (only if the page is hosted somewhere other than Vercel).
4. Redeploy once so the key is picked up.

## Part 4: Test
Open your Vercel address, go to the sample box, type a brief and press "Show my sample".
A build takes roughly 15 to 60 seconds.
To test on your computer run  vercel dev  and open the address it prints.
(VS Code Live Server on port 5500 cannot run the function, so it shows the template sample instead.)

## Other free or paid providers (same function, different key)
- Any OpenAI-compatible service, for example Groq or OpenRouter (both have free options): set
  LLM_API_KEY, LLM_BASE_URL (for Groq: https://api.groq.com/openai/v1) and LLM_MODEL.
- Claude API (paid): set ANTHROPIC_API_KEY. Default model is claude-haiku-5-5.
If more than one key is set, Gemini is used first, then the OpenAI-compatible one, then Claude.

## Notes
- The function allows 6 builds per visitor per 10 minutes (best effort) and caps the length of the brief.
- Free quality is a little below the best paid models. If designs look too plain, try a stronger free model in AI Studio.
