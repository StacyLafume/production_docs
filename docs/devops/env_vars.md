# Environment Variables

## What problem this solves

Keeping secrets/config out of code and preventing “works on my machine.”

## Pattern

- `.env.example` committed
- real `.env` ignored
- platform env vars set in Netlify/Vercel dashboard

## Next iteration

Validate required vars at startup.
