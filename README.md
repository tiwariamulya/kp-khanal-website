# KP Khanal website

Next.js, Tailwind CSS and TypeScript. 13 pages, Nepali and English.

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # writes the finished website to /out

## Put it online
- **Vercel:** push this folder to GitHub and import the repository. No settings needed.
- **Netlify or Cloudflare Pages:** upload the contents of `out`.

## Edit
- All text, events, news, videos, awards and links: `lib/content.ts`
- Photos: `public/images`. Run `sh get-original-images.sh` once to fetch the full-size originals from the live site.
- Colours: top of `app/globals.css`

## Forms
Set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service URL (Formspree, for example) and rebuild.
Until then, forms open the visitor's email app with the message filled in, addressed to the office.
