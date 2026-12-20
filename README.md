# Albaz Alarabi / الباز العربي

An Arabic-first, image-led architectural website with English localization and an interactive Three.js massing study.

## Local development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The managed Preview runs the declared development command on port 3000. `pnpm build` pre-renders the entire site into `out/`. No database or application server is required for publication.

## Verification

```bash
pnpm typecheck
pnpm test
pnpm build
node scripts/check-http.mjs
```

The raw HTTP checks need the dev service running. They check all seven routes, server-rendered Arabic/English language and direction, metadata, structured data, route manifest, SEO files and an actual unknown-page 404.

## Pages

`/` and `/ar/` display the Arabic homepage. `/ar/about/` and `/ar/projects/` are the two additional pages. Matching English routes live under `/en/`. Each locale is server-rendered with the correct HTML language and text direction.

## Intentional content boundaries

No separate company identity document, official logo, brand colors, fonts, company history, real service list or completed projects were supplied. The owner supplied WhatsApp contact number 00966568881984, normalized as +966568881984. The visual identity is a replaceable provisional design. Colors are centralized at the top of `src/app/globals.css`; text is centralized in `src/lib/content.ts`.

All architectural images are AI-generated illustrative concepts, labeled as such; the 3D study is not a real company project. Broad architecture/construction areas come from the brief, with their precise service scopes explicitly awaiting confirmation. No statistics, client claims, locations, phone numbers or email addresses were fabricated.

The inquiry dialog validates the visitor's name, email, project type and message, then opens `https://wa.me/966568881984` with the formatted, URL-encoded inquiry. The visitor reviews the prepared message and presses **Send inside WhatsApp**. The site never claims automatic delivery. A fallback WhatsApp link, copy-message action and edit-details action remain available; editing retains the entered values. Form values are not stored in a database. They are passed to WhatsApp only when the visitor initiates the handoff. The recipient and message formatter live in `src/lib/whatsapp.ts`. No WhatsApp API, server credentials or paid integration is required for this click-to-chat workflow.

## Before public launch

1. Supply the official brand file and logo; confirm colors and fonts.
2. Replace the labeled concepts with approved company project photographs and verified project details, or retain them explicitly as concepts.
3. Confirm actual services and company introduction.
4. Confirm the supplied WhatsApp number is active and can receive inquiries. Completion of the send action happens inside the visitor's WhatsApp app or WhatsApp Web account.
5. Set `NEXT_PUBLIC_SITE_URL` to the actual public HTTPS origin before building. This enables correct absolute canonical URLs, hreflang, social image URLs and populated XML sitemap entries. The code deliberately does not guess a public domain.

## Architecture

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, locally hosted IBM Plex Sans Arabic and Manrope, Lucide icons, Next Image with pre-optimized Managed Storage WebP assets. Static export uses unoptimized Next Image mode because there is no image-processing server; the supplied asset files are already compressed WebP. Three.js is dynamically imported only when the model approaches the viewport. Orbit controls support pointer rotation and arrow-key rotation; reduced motion disables automatic rotation; WebGL failure presents a CSS massing-study alternative. Contact and project detail dialogs use native modal dialogs with focus handling and Escape support.

Preview and checkpoint do not constitute publication. No external delivery service or analytics claims are made.
