# ACM SIGAI &mdash; Lewisville Chapter Website

A single-page static website for the Lewisville ACM SIGAI (Special Interest Group on
Artificial Intelligence) Chapter. No build step, no dependencies &mdash; just HTML, CSS,
and a little vanilla JavaScript.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content and structure |
| `styles.css` | Styling and responsive layout |
| `script.js` | Mobile nav toggle and footer year |
| `assets/logo.svg` | Chapter logo — horizontal lockup (mark + wordmark) |
| `assets/logo-mark.png` | Chapter logo — owl mark (used in the nav and footer) |
| `assets/favicon.png` | Small copy of the owl mark for the browser tab |
| `tech-talks.html` | Tech Talks page (dates and keynote speakers) |

## Logo & branding

The chapter mark is an owl on an open book inside a diamond, linked to a small neural network.
Site colors:

- Navy `#0e2a4e` · Sunset orange `#d0561f` · Wheat gold `#e0a83d` · Tech blue `#1f6feb`

The footer carries a trademark acknowledgment for ACM / SIGAI. No ACM logo is used on the site.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push this repo to GitHub.
2. **Settings &rarr; Pages &rarr; Build and deployment**.
3. Source: **Deploy from a branch**. Branch: `main`, folder: `/ (root)`. Save.
4. The site publishes at `https://<user-or-org>.github.io/<repo>/` within a minute or two.

To use a custom domain, add a `CNAME` file containing the domain and configure DNS.

## Before you go live &mdash; things to fill in

Search the HTML for `TODO` comments. At minimum, update:

- **Officers** (`#officers`): real names, roles, short bios, photos/initials, and contact links.
- **Events** (`#events`): real event titles, dates (set `event-month` / `event-day`), and locations.
- **Join links** (`#join` and nav): the interest-form URL (Google Form) and the Discord/GroupMe invite.
- **Contact email**: currently `intaiacmsociety@gmail.com` (in `#join` and the footer).
- **Chapter status / year** in the hero if needed.

### Adding an officer

Copy one `<article class="officer">` block in `index.html` and edit the name, `officer-role`,
`officer-bio`, the two-letter `officer-avatar` initials, and the `officer-link` href.

### Adding an event

Copy one `<li class="event">` block. Set `event-month` (e.g. `OCT`) and `event-day` (e.g. `14`),
then the title, description, and location.

## License

Content &copy; the chapter. Reuse the template freely.
