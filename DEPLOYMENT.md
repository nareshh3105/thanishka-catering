# Thanshika Catering Services — Deployment Guide

## ✅ Build Status: PASSING

All 12 routes generated successfully. No TypeScript or ESLint errors.

---

## 📁 Project Structure

```
thanishka-catering/
├── app/
│   ├── layout.tsx          ← Root layout (SEO, fonts, schema)
│   ├── page.tsx            ← Home page
│   ├── globals.css         ← Global styles & utilities
│   ├── sitemap.ts          ← Auto-generated sitemap
│   ├── robots.ts           ← Robots.txt
│   ├── not-found.tsx       ← Custom 404 page
│   ├── about/page.tsx      ← About page
│   ├── services/page.tsx   ← Services page
│   ├── menu/page.tsx       ← Menu page (interactive tabs)
│   ├── gallery/page.tsx    ← Gallery page (filterable + lightbox)
│   └── contact/page.tsx    ← Contact page (WhatsApp form)
├── components/
│   ├── layout/
│   │   ├── Header.tsx      ← Sticky nav + mobile hamburger
│   │   ├── Footer.tsx      ← Full footer with links
│   │   ├── FloatingButtons.tsx  ← WhatsApp float + scroll-to-top
│   │   └── MobileBottomBar.tsx  ← Sticky mobile CTA bar
│   └── home/
│       ├── HeroSection.tsx
│       ├── AboutPreview.tsx
│       ├── ServicesOverview.tsx
│       ├── MenuHighlights.tsx
│       ├── WhyChooseUs.tsx
│       ├── EventTypes.tsx
│       ├── ReviewsCarousel.tsx
│       ├── GalleryPreview.tsx
│       ├── QuoteSection.tsx
│       ├── FAQSection.tsx
│       └── ContactSection.tsx
├── lib/
│   └── data.ts             ← All business data, reviews, menu, services
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## 🚀 Deploy to Vercel (Recommended — Free)

### Step 1: Push to GitHub
```bash
cd thanishka-catering
git init
git add .
git commit -m "Initial commit: Thanshika Catering Website"
gh repo create thanishka-catering --public --push
```

### Step 2: Deploy on Vercel
1. Go to https://vercel.com → Sign in with GitHub
2. Click **"Add New Project"**
3. Select your `thanishka-catering` repository
4. Leave all settings as default (Next.js is auto-detected)
5. Click **"Deploy"**

### Step 3: Set Custom Domain (Optional)
1. In Vercel dashboard → Settings → Domains
2. Add your domain: `thanishkacatering.com`
3. Follow DNS configuration instructions

---

## 🌐 Alternative: Deploy to Netlify

```bash
npm run build
# Upload the .next folder or connect GitHub repo at netlify.com
```

---

## 🔧 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 🔑 Post-Deployment Checklist

### SEO Setup
- [ ] Update `BASE_URL` in `app/layout.tsx` to your actual domain
- [ ] Replace `"your-google-verification-code"` in layout.tsx with actual code from Google Search Console
- [ ] Submit sitemap at: `https://search.google.com/search-console` → Sitemaps → `https://yourdomain.com/sitemap.xml`
- [ ] Register at Google Business Profile for local SEO

### WhatsApp Integration
- Phone: `07904323623` is configured in `lib/data.ts`
- WhatsApp messages include: Name, Phone, Event Type, Guest Count, Budget, Message
- To update: Edit `BUSINESS.phone`, `BUSINESS.whatsapp` in `lib/data.ts`

### Google Maps
- Current map embed is a placeholder location
- To fix: Go to Google Maps → Find your location → Share → Embed a map → Copy iframe src
- Replace `BUSINESS.mapEmbed` in `lib/data.ts`

### Images
- All images load from Unsplash CDN (no downloads required)
- To add real photos: Replace Unsplash URLs in `lib/data.ts` and page files with your image URLs
- For local images: Add to `public/images/` and reference as `/images/photo.jpg`

### OG Image
- Create a 1200×630px image for social sharing
- Save as `public/og-image.jpg`

---

## ⚡ Performance

All routes are **statically pre-rendered** (SSG):
- Home: 158 kB First Load JS
- About: 148 kB
- Contact: 136 kB
- Sitemap + Robots: Auto-generated

---

## 📱 Mobile Features

- ✅ Sticky bottom bar (Call / WhatsApp / Get Quote)
- ✅ Hamburger menu with smooth animation
- ✅ Floating WhatsApp button with ping animation
- ✅ Scroll-to-top button
- ✅ Large touch-friendly buttons
- ✅ Safe-area padding support (iPhone notch)

---

## 🎨 Color Customization

Edit `tailwind.config.ts` to change:
- `primary`: Green (#1a6b3c) — Main brand color
- `accent`: Gold (#d4a017) — Highlight color

---

## 📞 Business Info Updates

All business data is centralized in `lib/data.ts`:
```typescript
export const BUSINESS = {
  phone: "07904323623",
  whatsapp: "917904323623",
  address: "...",
  mapEmbed: "...",  // ← Update with real Google Maps embed
  // ...
}
```

Update this file to change phone numbers, address, WhatsApp link, or any other business info across the entire site.
