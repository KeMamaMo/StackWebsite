# Weft landing page

The website follows the “Send home. Know it landed.” Lovable design. Its waitlist uses the existing Supabase `public.waitlist_signups` table from that project. The built website and the waitlist endpoint run on the same origin.

## Local development

Use Node.js 22.18 or newer. Run `npm ci`, then `npm run dev`. To enable signup, set the following in `.env.local` and restart Vite.

```dotenv
SUPABASE_URL=
SUPABASE_SECRET_KEY=
VITE_WHATSAPP_JOIN_URL=
```

Use the existing project's API URL and a server secret key. A legacy `SUPABASE_SERVICE_ROLE_KEY` also works in place of `SUPABASE_SECRET_KEY`. Keep the key server-side and out of source control. The optional WhatsApp contact link accepts a `https://wa.me/` or `https://chat.whatsapp.com/` URL. Referral sharing works independently of this setting.

## Production

On Vercel, deploy the repository root with the Vite framework preset, build command `npm run build`, and output directory `dist`. Vercel serves `api/waitlist.ts` as a Node function alongside the site. Set the Supabase variables in the project's server environment for any deployment that should accept signups.

On a standalone Node host, run `npm run build` and serve it with `npm start`. The server uses port 4173 by default or the host's `PORT`. Uploading only `dist` to a static host leaves the signup endpoint unavailable.

The API validates signups, requests only the prior referral code on duplicates, and stores consent with each new signup. It has an in-process request limit per socket address. If running behind a shared ingress or across multiple instances, enforce per-client rate limiting at the ingress. Test a signup on the target host before launching the waitlist.
