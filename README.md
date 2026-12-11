# NIVX website

موقع NIVX: أكاديمية برمجة واستوديو تطوير برمجيات. صفحة ثابتة (HTML/CSS/JS) بالعربية والإنجليزية مع زر تبديل للغة.

Static site for NIVX, a coding academy and software studio. Arabic and English with a language switch.

## Stack

- HTML, CSS, vanilla JavaScript (no build step)
- [GSAP 3.12.5](https://gsap.com) + ScrollTrigger for page motion
- [Three.js r128](https://threejs.org) for the 3D scene (extruded logo, code symbols, binary digits, git graph)
- Libraries load from cdnjs; if they fail to load, the page still shows all content with a static logo

## Structure

```
index.html              main page
intro.html              animated logo intro
assets/css/style.css    styles, grouped by section
assets/js/main.js       language switch, GSAP motion, Three.js scene
assets/img/logo.svg     NIVX mark
assets/img/favicon.svg  favicon
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## GitHub Pages

This branch (`gh-pages`) holds only the static site. In the repository: Settings → Pages → Source: "Deploy from a branch" → `gh-pages` / root.

## To fill in

- Prices for the three ways to work
- Telegram handle and email in the contact section
- Connect the contact form to a server or a Telegram bot (it is a demo form for now)
