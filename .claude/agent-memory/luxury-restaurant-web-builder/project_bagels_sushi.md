---
name: Bagels & Sushi - Chilpancingo Fusion Restaurant
description: Brand identity, visual direction, and build notes for Bagels & Sushi fusion restaurant landing page in Chilpancingo, Mexico
type: project
---

Built a luxury landing page for Bagels & Sushi, located at Lic. Rene Juarez Cisneros 38a, Chilpancingo de los Bravo, Guerrero, Mexico.

**Why:** The restaurant needed a premium digital presence that reflects its bold fusion identity -- Japanese sushi, Italian pasta/pizza, artisan bagels in 10 international styles, ramen, teppanyaki.

**How to apply:**
- Visual direction: brand-black (#0D0D0D), brand-gold (#C9A96E), brand-cream (#F5F0E8), brand-charcoal (#1A1A1A), copper (#B85C38)
- Typography: Playfair Display (display) + DM Sans (body) + Cinzel Decorative (accent for HP menu)
- All copy in Spanish (Mexico), no placeholders
- WhatsApp-based reservation flow (no OpenTable) -- form composes message and opens wa.me link
- Harry Potter themed full menu ("El Profeta Diario" newspaper design) is a key brand differentiator
- harryPotterMenu.ts IMG object must stay in sync with referenced keys -- missing keys cause build failures (fixed: saladB->salad, added pizzaPepperoni, lasagna)
- The `&` in directory name BAGELS&SUSHI causes Windows path issues -- use forward-slash paths or `node node_modules/next/dist/bin/next build` instead of `npx next build`
- Rating: 4.4/5 on Google (3,141 reviews), 4.6 on Uber Eats
- Hours: Daily 11AM-10PM, phone: +52 747 100 5466
