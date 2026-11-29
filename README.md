# Films by Dhruv

Dhruv Kumar’s cinematography portfolio. The film index brings together his showreel, feature credit on *Jolly is for Folly*, commercials with Do Pehloo, short films, music videos and photography.

[Visit the portfolio](https://filmsbydhruv.vercel.app/)

## Run locally

From the repository root, start a static server:

```sh
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). On Windows, `py -m http.server 8000` also works. There is no package installation or build step. To deploy on Vercel, serve the repository root as a static site using the Other framework preset and leave the build command empty.

## Pages and maintenance

| Path | Purpose |
| --- | --- |
| `index.html` | Film credits, commercial links, Behance projects, biography and gear |
| `contact-dk.html` | Film inquiry form and direct contact links |
| `css/film_style.css` | Shared responsive layout for the film and contact pages |
| `js/film_script.js` | Opens the showreel player and releases the video when it closes |
| `js/contact_script.js` | Displays sending, success and retry states for the contact form |
| `assets/film/` | WebP stills, feature poster and portrait |
| `ai/` | Separate AI portfolio with its own HTML, CSS and JavaScript |

To change the reel, update the MP4 links in `index.html`, the displayed runtime, and both showreel stills in `assets/film/`. Phones can load the small still. The video loads on demand and also opens directly when JavaScript is disabled.

For a new commercial, add its link and credit inside `#ad-films`. For a Behance project, add a lazy-loaded iframe and a direct gallery link in the relevant category. The direct link also works if the provider blocks its embed.

The contact form posts to the Formspree endpoint in its HTML `action`. Keep the field names when changing the layout. To check changes locally, try a narrow phone viewport and a desktop viewport, open and close the reel with the keyboard, and verify the contact form’s required fields. Submitting a valid brief on the live site sends a real inquiry.
