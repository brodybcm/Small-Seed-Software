# Small Seed Software

[Visit the website](https://smallseedsoftware.com/)

Small Seed Software builds websites, brand identities and custom software for small businesses in South Georgia. This portfolio includes five local projects, a two-year website cost calculator and a contact planner.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [the homepage](http://localhost:8000/). The site uses static HTML, CSS and JavaScript. There is no build or package installation.

## Project files

- `index.html` contains the homepage.
- `work/` contains the five case studies. The other pages live in `about/`, `services/`, `costs/` and `contact/`.
- `styles.css` and `pine.css` control the layout and visual design.
- `site.js`, `compare.js` and `demo.js` handle navigation, the calculator, the project summary and the sample work order. The contact planner opens an email or text draft on the visitor’s device. Visitors review and send it themselves.
- `assets/` contains the graphics, photography and self-hosted fonts. See [credits](CREDITS.md) for sources and licenses.

## Publishing

GitHub Pages serves this site from the root of `gh-pages`. Keep the `CNAME` file for `smallseedsoftware.com` in the published branch. If the domain changes, update the canonical links, Open Graph URLs, organization metadata and `sitemap.xml` together.
