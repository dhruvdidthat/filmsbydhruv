# Films by Dhruv

[Dhruv Kumar’s film portfolio](https://filmsbydhruv.vercel.app/) opens on a contact sheet from his showreel. Select a still to put it in the viewfinder and play from its timecode, or use **Play showreel** to start the whole cut. The four selects are actual frames from the edit.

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

The hero links to three collections at the start of Selected Work. Each collection has its own cover and a visible list of projects. Select a cover to browse a collection from its first project, or select a project directly. The viewer has previous and next controls, a position counter and a direct link to the original on Behance. The arrow keys also change projects while focus is on the viewer controls. The original section IDs still work as bookmarks. On a keyboard, Tab reaches each frame and the arrow keys move through the selects. Escape closes a screening and returns focus to the link that opened it. The reel, projects, contact information and native form remain accessible with JavaScript disabled.

## Updating the work

- **Showreel.** The player streams `assets/cutting-room/showreel.mp4`, a 720p H.264/AAC encode with the MP4 index at the beginning for web playback. The original 720p file is linked inside the player. To replace the edit, update both media links, the runtime and the stills. The page makes its first video request when a visitor starts playback.
- **Frame selects.** In `index.html`, each `.frame-pick` has a shot name, a timestamp in seconds and a description. Add matching `-thumb.webp`, `-mid.webp` and `-wide.webp` images to `assets/cutting-room/`. Update the hero image and initial timecode if the first frame changes. The reel is 24 fps.
- **Commercials.** Update the title, brand, image and watch link in the corresponding `.ad-card`. The six Kroslo covers are frames from the linked reels. Sparx has a typographic cover.
- **Primary collections.** In `#short-films`, `#music-videos` and `#photography`, keep each project’s gallery URL in `href` and its matching preview URL in `data-embed`. Update the displayed count if the list changes. The collection covers live in `assets/cutting-room/collections/`. The film and music covers use frames from the *Kashmakash* and *AKATSUKI* sequences in the showreel. The photography spread uses two crops of the landscape banner from Dhruv’s Behance profile image in this repository. The cover introduces the collection as a whole. Each project opens its own original embed.
- **Feature.** Feature credits and the original poster link live in `#feature-films`, below the three collections.
- **Contact.** Keep the Formspree `action` and the `name`, `email`, `subject` and `message` field names when editing the form. `js/contact_script.js` handles sending, success and retry states. A real submission sends an inquiry.
- **Appearance.** `css/film_style.css` is shared by the film and contact pages. The two display fonts are served locally with their Open Font Licenses in `assets/cutting-room/type/`. The existing AI page has its own styles and scripts.

## Design references

The shot selector draws on how photographers use a marked contact sheet to return to a particular frame. The film index keeps project names and production credits together. All production imagery on the film pages comes from Dhruv’s portfolio or its linked work.

- [Magnum Photos — Contact Sheets: The Images Behind the Image](https://www.magnumphotos.com/theory-and-practice/magnum-photographers-contact-sheets-the-images-behind-the-image/)
- [Rina Yang — Filmography](https://rinayang.com/filmography/)
