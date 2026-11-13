# Jumprope Tracker — Landing Page

A premium, dark-themed landing page for the **Jumprope Tracker** app.

## See Also

- [Mobile App](https://github.com/hassanaziz0012/jumprope-app)
- [REST API](https://github.com/hassanaziz0012/jumprope-api)
- [Live Landing Page](https://jumprope.hassandev.me)

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: Lucide React / Emojis

## ✨ Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **Dark Aesthetic**: Modern, near-black UI with vibrant orange and lime accents.
- **Interactive Components**: Responsive download modal, FAQ accordions, and smooth scroll animations.
- **Brand Consistent**: Mirrors the Jumprope Tracker app's core philosophy and visual identity.

## 📦 Deployment

Hosted on Cloudflare Workers (free plan) at https://jumprope.hassandev.me, using the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). Config lives in `wrangler.jsonc`.

Deploying needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment:

```bash
bun run preview   # build and run the Worker locally
bun run deploy    # build and deploy to Cloudflare
```

---
Built with ❤️ by [Hassan](https://hassandev.me)
