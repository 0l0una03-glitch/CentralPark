# Central Park Boutique Tours — independent concept

A responsive React and TypeScript website prototype for presenting a possible
modernization of a Central Park tour business. It is an independent commercial
concept, not an official or authorized website and is not affiliated with the
tour operator.

## Run locally

Requirements: Node.js 20+ and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with
`npm run build`; check it locally with `npm run preview`.

## Deploy

Build with `npm run build` and deploy the generated `dist/` directory to any
static host that supports single-page applications, such as Netlify, Vercel or
Cloudflare Pages. Use `npm run build` as the build command and `dist` as the
publish directory. No environment variables or database are required.

## Technical notes

- React + TypeScript, Vite and Tailwind CSS; custom CSS provides the visual
  design and responsive behavior.
- Tour descriptions and concepts reflect the operator's publicly described
  walking, bike and private tours. Prices and durations are not independently
  verified and are shown as “Price on request” and “Confirm with guide.”
- The date is a preferred date only. The booking flow is local demo UI: it
  does not send form data, check availability, create reservations or accept
  payments. The contact form also does not transmit messages.
- Before launch, replace the prototype form handlers with a server-side booking
  or inquiry integration, connect the operator's verified inventory and price
  data, and configure validation, abuse prevention, consent and privacy notices.
  Keep payment processing with a compliant booking provider; never trust
  browser-submitted price or availability.
- Contact and social details are not invented. The official operator website
  is linked for verified information. Images and web fonts are loaded from
  external providers and require connectivity.
- Basic SEO title, description, Open Graph metadata, semantic landmarks,
  keyboard-operable controls and reduced-motion support are included.
