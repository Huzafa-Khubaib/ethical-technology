# Ethical Technology

Production-ready company website for **Ethical Technology** — a software/IT studio focused on trust, honesty, and quality.

**Tagline:** Honest software. Built to scale.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, react-hook-form + Zod, and a `/api/contact` route that sends mail via Resend or Nodemailer.

## Features

- Home, Services, Portfolio (+ detail pages), About, Contact
- Sticky transparent-to-solid navbar, light/dark theme toggle
- Animated hero, counters, scroll reveals, testimonials slider, FAQ accordion
- SEO metadata, Open Graph, `sitemap.xml`, `robots.txt`
- Content driven by `/data` files for easy edits
- Brand colors centralized in `tailwind.config.ts` and `app/globals.css`

## Project structure

```
app/                 # App Router pages + API
components/
  ui/                # Button, Card, Container, SectionHeading, etc.
  sections/          # Page sections (Hero, FAQ, ContactForm, …)
  layout/            # Navbar, Footer, ThemeProvider
data/                # Editable copy, projects, team, FAQs
lib/                 # utils, zod schemas, email helpers
public/              # Static assets
```

## Setup

1. **Install dependencies**

   ```bash
   cd ethical-technology
   npm install
   ```

2. **Configure environment**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   - Set `NEXT_PUBLIC_SITE_URL` to your local or production URL
   - Set `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`
   - Add **either** `RESEND_API_KEY` **or** SMTP variables

   In development, if no mail provider is configured, submissions are logged to the server console so you can still test the form.

3. **Replace placeholders**

   - Contact email / phone: `data/company.ts` (`[EMAIL]`, `[NUMBER]`)
   - Projects & team: `data/projects.ts`, `data/team.ts`
   - Copy & FAQs: files under `data/`

4. **Run locally**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

5. **Quality checks**

   ```bash
   npm run lint
   npm run build
   ```

## Contact API

`POST /api/contact` accepts JSON:

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "phone": "+1 555 0100",
  "service": "Frontend development",
  "budget": "$5k – $15k",
  "message": "We need a marketing site and dashboard…"
}
```

Validation uses Zod (`lib/validations.ts`). Delivery uses Resend when `RESEND_API_KEY` is set; otherwise Nodemailer/SMTP.

## Deploy on Vercel

1. Push this repo to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables from `.env.example` (use your production `NEXT_PUBLIC_SITE_URL`, Resend key, and verified from-address).
5. Deploy. Vercel runs `next build` automatically.
6. Optional: attach a custom domain in Project → Settings → Domains.

### Resend on Vercel (quick path)

1. Create an API key at [resend.com](https://resend.com).
2. Verify your sending domain (or use `onboarding@resend.dev` for tests).
3. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in Vercel env vars.
4. Redeploy and submit the contact form once to confirm delivery.

## Customizing brand colors

Edit the `brandColors` object in `tailwind.config.ts` **and** the matching tokens in `app/globals.css` (`@theme` + `:root` / `.dark`). Accent gradient = emerald → cyan on a deep navy base.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | Run ESLint               |

## License

Private — all rights reserved by Ethical Technology unless otherwise agreed.
