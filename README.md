# portfolio

The source of my personal site, <https://zainulwahaj.pages.dev>. It is one static page with no framework and no build step. One small function runs on Cloudflare for the films.

## What is in here

- `public/index.html` holds all the content.
- `public/mercury.css` is the layout and the type. The page is set in Mona Sans.
- `public/mercury.js` draws the liquid metal: one WebGL2 fragment shader on a canvas that stays behind the text. The same file also runs as a worker, where it prepares each word's shape so the page can draw its text meanwhile.
- `public/fonts` holds Mona Sans and Unbounded, Latin characters only, both under the SIL Open Font License.
- `public/films` holds the short silent films shown beside some projects. Each has an MP4 and a still at two sizes. Every file has a hash of its content in its name.
- `public/favicon.svg` is the icon.
- `public/preview.jpg` is the picture shown when the link is shared.
- `public/robots.txt` and `public/sitemap.xml` are for search engines, and `public/404.html` answers unknown addresses.
- `public/Zain_ul_Wahaj_Resume.pdf` is my current résumé. Contact links to it, and it is sent with `noindex` so search engines list the page instead. `public/Zain_ul_Wahaj_Resume.tex` is the source of an earlier version and no longer matches the PDF.
- `functions/films/[name].js` runs on Cloudflare and answers requests for part of a film. Pages sends the whole file when a browser asks for a part, and Safari does not play a video served that way. `public/_routes.json` keeps the function to the MP4s.
- `vercel.json` sends visitors of the old Vercel address to the Cloudflare one.

## Run it

Serve the `public` folder with any static file server and open the address it prints.

```bash
npx serve public
```

```bash
python -m http.server 8000 --directory public
```

There is nothing to install and nothing to build.

To run the Cloudflare function as well, use `npx wrangler pages dev public` from the root of the repository.

## Edit it

All the text is in `public/index.html`.

The name and the chapter words (Work, Projects, Talk) are headings with a `data-mx-word` attribute. The script reads that attribute and draws the word in metal, scaled to the width of the page. A longer word comes out smaller, so short words look best. The heading's own text is what screen readers and search engines get.

Each project is an `article` with a `data-mx-case` attribute and an id. Every project has the same parts in the same order: a title and a tag, one line saying what it is, what it does, my part in it, sometimes one line worth remembering, and what it is built with. The index beside a chapter links to the project ids and marks the one being read.

Blocks with a `data-mx-in` attribute rise into place the first time they are scrolled into view. The value (1 to 4) sets the order within a group.

A film is a `figure` with the class `mx-film`, placed after the project's opening line. Its frame holds a lazy `img` for the still and a `video` with `preload="none"` and two sources: a smaller file for narrow screens, then the full one. The still is the film's first frame, so the film starts from it without a flicker. Browsers keep film files for a year, which is safe because a changed file gets a new name.

## How the metal is drawn

Each word is drawn once on a 2D canvas in Unbounded, blurred into a soft field and stored as a layer of a texture array. The shader reads the field as a liquid surface: there is metal wherever the field passes a threshold, the slope of the field gives the surface its direction, and that direction mirrors a small room of lights described in the shader. The loose drops are added to the same field, which is why they merge with the letters. A word gathers as it scrolls into view and runs off as it leaves.

If frames take too long, the script lowers the resolution it renders at and leaves the speed alone.

## Fallbacks

Without WebGL2 or without JavaScript the chapter words are set as plain type and the rest of the page reads the same. Without JavaScript the films show their stills.

## Motion

The page animates by default and has a "Pause motion" button in the bar.

When the system asks for reduced motion the page runs a calmer profile. The name is already formed when the page opens, no drops fly in or fall away, the metal keeps a slower pace, text fades in without sliding, and links jump without smooth scrolling. The words still gather and run off as the page is scrolled, because that follows the reader's own scrolling.

The films are loops with no controls. One plays at a time: the one most in view, once 60% of it is on screen and while the tab is in front. "Pause motion" stops them. They also play under reduced motion, because each is small and stays inside its frame, and the button is there for anyone who wants them still. A visitor with Save-Data switched on gets the stills, and a click on one plays it.

Add `?motion=full` or `?motion=calm` to the address to choose a profile by hand.

## Deploy

The site is on Cloudflare Pages, uploaded by hand with `npx wrangler pages deploy public --project-name zainulwahaj --branch main`. Run it from the root of the repository, so that `functions` is uploaded with the page. The canonical link, `robots.txt` and `sitemap.xml` all name that address, so they have to change together if the site moves to its own domain.

The old address, <https://portfolio-orpin-eight-48.vercel.app>, still deploys from `main` and redirects every path here.

Cloudflare reads the security and caching headers from `public/_headers`. `index.html` asks for the stylesheet and the script with a mark of their content (`?v=...`), which is what lets `_headers` tell browsers to keep them for a year: after changing either file, put the first ten characters of its SHA-256 in that mark. The policy there only allows the page's own files, so anything new loaded from another site has to be added to it.
