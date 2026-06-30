# Silver Oak Academy Website

A fully responsive, 7‑page school website built with **Tailwind CSS**, **vanilla JavaScript**, and **dynamic JSON data**.  
The site features a persistent dark/light mode, mobile‑first navigation, and automatically rendered content from JSON files.

---

## Features

- 🎨 **Tailwind CSS** via Play CDN (no build step required)
- 🌓 **Dark/Light mode** – preference saved in `localStorage`
- 📱 **Fully responsive** – mobile hamburger menu
- 🧩 **Reusable components** – header and footer loaded dynamically
- 📁 **Data‑driven** – all teachers, events, alumni, stats, and FAQ loaded from JSON
- 🖼️ **Alumni photos** – round images with hover effects
- ❓ **FAQ accordion** with toggle icons
- 🕒 **Footer “Open Now” badge** – updates based on office hours
- 🔗 **Relative paths** – works with `python3 -m http.server` or Live Server

---

## Folder Structure
```
silver-oak-academy/
├── index.html
├── about.html
├── academics.html
├── faculty.html
├── events.html
├── alumni.html
├── contact.html
├── css/
│   └── custom.css
├── js/
│   ├── main.js
│   └── data-fetch.js
├── components/
│   ├── header.html
│   └── footer.html
└── data/
    ├── teachers.json
    ├── events.json
    ├── alumni.json
    ├── stats.json
    └── faq.json
```

---

## How to Run Locally

Because the site uses `fetch()` with relative paths, you must run it through a local server (not by opening `index.html` directly).

**Option 1 – Python HTTP Server**
```
cd silver-oak-academy
python3 -m http.server 3800

```

Then open http://localhost:3800 in your browser.

### Option 2 – VS Code Live Server

Right‑click index.html → Open with Live Server.

## Customisation
**Colours** – Warm orange‑yellow palette (Tailwind’s orange-600 / yellow-400).  
To change primary colours, edit tailwind.config.theme.extend.colors (if extended) or modify the classes directly.

**Data** – Edit the JSON files inside data/ to update staff, events, alumni, etc. The page will re‑render automatically on reload.

**Hero Image** – The homepage hero uses an Unsplash URL. Replace the style="background-image: url(...)" in index.html with your own image.

## Browser Support
All modern browsers (Chrome, Firefox, Safari, Edge)

Works offline except for external images (Unsplash, Pravatar) and the Tailwind CDN.

## Credits
- Tailwind CSS
- Unsplash – hero background
- Pravatar – placeholder alumni photos
- All other design and code by the development team

**Silver Oak Academy** – *Nurturing Minds, Building Futures* 

# By Affan Adil