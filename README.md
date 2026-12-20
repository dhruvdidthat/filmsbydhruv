# Films by Dhruv

The [film portfolio](https://filmsbydhruv.vercel.app/) opens with the complete showreel. The native player starts muted where autoplay is allowed and has controls for sound, pause, seeking and fullscreen.

## Run locally

From the repository root:

```sh
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). On Windows, `py -m http.server 8000` also works. This is a static HTML, CSS and JavaScript site. On Vercel, serve the repository root with the **Other** preset and an empty build command.

## What’s inside

| Page | Contents |
| --- | --- |
| `index.html` | Showreel, four short films, two music videos, seven photo series, *Jolly is for Folly* and its credits, seven Do Pehloo commercial cuts, biography, awards, collaborators, gear and social links |
| `contact-dk.html` | Production inquiry form, film services, direct email and social profiles |
| `ai/index.html` | Dhruv’s separate AI portfolio |

## Updating the portfolio

- **Showreel.** Replace `assets/cutting-room/showreel.mp4` with a web-friendly H.264/AAC MP4 and update the original-file link in `index.html`. The player runs once from the beginning through the end.
- **Short films, music videos and photography.** Each project gets its own tile in its respective section. Use the project's official Behance embed URL for its cover card and the corresponding gallery URL for the direct link. Behance supplies the artwork and project title. Copy the full published title into the caption and iframe title so visitors can also read it outside the card. The direct link remains available if a visitor blocks embeds.
- **Feature and commercials.** Keep the feature poster and credits together. Each commercial has its own project tile and watch link. The six Kroslo thumbnails come from the respective commercial videos.
- **Styling.** The film and inquiry pages share `css/film_style.css`. The display fonts and licenses are in `assets/cutting-room/type/`.
- **Contact.** The inquiry form in `contact-dk.html` uses Formspree. Preserve its endpoint and field names when editing. The separate AI site lives in `ai/`.

The reel is framed by an interactive film ribbon drawn with Canvas 2D. It settles after its entrance and redraws on scroll, resize or pointer movement while visible. Reduced-motion mode uses a static ribbon. The short-film, music-video and photography grids use apricot, lilac and sea-glass mounts respectively.
