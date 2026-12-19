# Small Seed Software

[Visit the website](https://brodybcm.github.io/Small-Seed-Software/)

Small Seed Software builds websites, brand identities and custom software for small businesses in South Georgia. This portfolio includes five local projects, a two-year website cost calculator and a contact planner.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [the homepage](http://localhost:8000/). The site uses static HTML, CSS and JavaScript. There is no build or package installation.

## Project files

- `index.html` contains the homepage.
- `work/` contains the five case studies. The other pages live in `about/`, `services/`, `costs/` and `contact/`.
- `styles.css` and `pine.css` control the layout and visual design.
- `site.js`, `compare.js` and `demo.js` handle navigation, the calculator, the project summary and the sample work order. The contact planner prepares a text message for the visitor to send.
- `assets/` contains the graphics, photography and self-hosted fonts. See [credits](CREDITS.md) for sources and licenses.

## Publishing

The static site is ready to serve from the repository root with GitHub Pages. Internal links use relative paths. When using a different public address, update the canonical links, Open Graph URLs, organization metadata and `sitemap.xml` to match.
