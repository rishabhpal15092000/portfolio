# Rishabh Pal — Portfolio

A single-page portfolio (Next.js + Tailwind) with a working contact form that
emails messages to dev.officialrishabh@gmail.com. Everything here is free to run
and host.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit your content

All resume data lives in one file: `lib/data.ts` — name, tagline, projects,
skills, experience, education. Change it there and the whole site updates. No
other file needs editing for content changes.

## Contact form email (free — 2 minutes)

The form posts to `app/api/contact/route.ts`, which sends the message to your
Gmail via Resend (free tier: 3,000 emails/month, no credit card).

1. Sign up at https://resend.com using **dev.officialrishabh@gmail.com**.
2. Create an API key (dashboard → API Keys → Create).
3. Put it in `.env.local`:  `RESEND_API_KEY=re_...`
4. Restart `npm run dev` and test the form.

> Why this works without buying a domain: Resend's free "onboarding@resend.dev"
> sender can email **your own verified address** — and the form always sends to
> you — so no domain setup is needed. If you later add your own domain in
> Resend, change the `from:` line in `app/api/contact/route.ts`.

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → New Project → import the repo → Deploy.
3. In Vercel → Project → Settings → Environment Variables, add
   `RESEND_API_KEY` with your key. Redeploy.

That's it — you get a free `your-name.vercel.app` URL. Add a custom domain later
in Vercel's Domains tab if you want.
