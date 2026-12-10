# PAMCI website

Website of the **Proyecto Arqueológico del Municipio de Corn Island (PAMCI)**, an archaeological project on Great Corn Island and Little Corn Island, on Nicaragua's Caribbean Coast. The site is bilingual (español / English) and is published at [www.pamci.org](https://www.pamci.org).

## How the site is built

Plain HTML, one stylesheet and two scripts. Nothing needs to be installed or built: GitHub Pages serves the files as they are.

| Page | File |
|---|---|
| Home | `index.html` |
| History | `history.html` |
| Team | `team.html` |
| Publications | `publications.html` |
| Photo Gallery | `gallery.html` |
| Map | `archive.html` |
| Field Notes | `blog.html` |
| Social | `social.html` |

- `css/style.css`: all styles.
- `js/main.js`: the menu, footer, partner and funder logos, language switch, and photo galleries.
- `js/caribe-map.js`: the Circum-Caribbean map on the History page.
- `images/`: photos and logos. Field Notes photos are in `images/blog/YYYY-MM-DD/`, named `1.jpg`, `2.jpg`, and so on.
- `CNAME`: the custom domain (`www.pamci.org`).

## Editing

**Two languages.** Every text is written twice, side by side, marked `data-lang="es"` and `data-lang="en"`. The ES / EN switch shows one of them. When you edit one language, edit the other right next to it.

**Small edits.** Open the file on GitHub, click the pencil icon, edit, and commit. The live site updates in about a minute.

**New Field Notes post.** Put the photos in a new `images/blog/YYYY-MM-DD/` folder, then copy an `<article class="post">` block in `blog.html` to the top and change its date, text, `data-folder` and `data-count`.

**New publication.** Copy an `<li class="pub">` block in `publications.html` into the right year.

## Sensitive information

Never publish exact locations of archaeological sites. Maps on this site show only islands, towns and other public places, and photos should not carry GPS data.
