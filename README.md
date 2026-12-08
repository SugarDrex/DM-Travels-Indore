# DM Travels Indore

Single-page taxi website for Indore and Ujjain. Static, no database, no API routes.

## Run locally
    npm install
    npm run dev

## Before going live
1. Edit `lib/site.ts`: phone, WhatsApp number (digits, with 91), email, and your Google review link.
2. Add real Google rating figures to `site.google.rating` only when you have them.
3. Set environment variables in Vercel (Project Settings, Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` = your live domain, e.g. https://www.dmtravelsindore.in
   - `NEXT_PUBLIC_GSC_VERIFICATION` = the code Search Console gives you (HTML tag method)
   - `NEXT_PUBLIC_GOOGLE_ADS_ID` = your Google Ads tag ID, e.g. AW-1234567890
4. Check the fleet specs and route distances in `app/page.tsx` before publishing.

## Deploy to Vercel
    npx vercel --prod
Or import the repo in the Vercel dashboard. Pages are pre-rendered at build time, so each visit is served as a static file.

## After deploying
- Submit `https://your-domain/sitemap.xml` in Google Search Console.
- Create a Google Business Profile for the business and paste its review link into `lib/site.ts`.
- Replace the default conversion event in `lib/track.ts` with your Google Ads conversion action if you set one up.
