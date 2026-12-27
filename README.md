# PixelNest Studio — Digital Agency Website

A premium digital agency website for a Dhaka-based studio offering web design, branding and marketing for growing Bangladeshi businesses.

**Live site:** https://rayhanislam09ri.github.io/pixelnest-agency/ *(link activates after GitHub Pages is enabled)*

## Features
- Editorial pastel design (Fraunces + Inter), sticky header, announcement bar, animated hero with live counters
- Services with live search + category filter, prices in taka
- Portfolio / selected work with category filter, results and a case-study modal (challenge, solution, services, delivery time) on every project
- Pricing packages + interactive cost estimator
- 4-step process, client stories slider, team, FAQ accordion
- Project brief form with validation (Bangladeshi mobile number check)
- Newsletter signup
- **AI Assistant chatbot** — answers price, delivery time, office, payment and process questions in Bangla + English, with quick-question buttons
- Fully responsive (phone + laptop), accessible (skip link, ARIA labels, keyboard Esc), SEO meta + Open Graph + structured data

## Admin Panel (inside the website)
This project keeps the admin panel **inside the website** (no separate admin.html):

1. Open the live site.
2. Tap the big **Admin Panel** button at the top-right of the header (or the Admin Panel button in the footer).
3. Demo password: `admin123`
4. Dashboard shows stats; you can add / edit / delete services, manage project leads from the brief form, read newsletter subscribers, and change announcement / phone / email / address in Settings.
5. All changes save in the browser (localStorage) and appear on the website immediately.

## Tech
HTML, CSS, vanilla JavaScript. No build step — open `index.html` or serve the folder with any static host.

## Structure
```
index.html        Page markup (site + chatbot + in-site admin)
css/style.css     All styles
js/app.js         Data, rendering, chatbot, admin logic
404.html          Friendly not-found page
robots.txt        Search engine rules
sitemap.xml       Sitemap
manifest.webmanifest
```

Built by Rayhan Islam — Full Stack Web Developer & AI Engineer.
