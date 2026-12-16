# Krishiv Patel: Engineering Portfolio

Aerospace engineering projects in propulsion, fluid systems, and experimental aerodynamics.

https://krishivapatel.github.io/portfolio/

## Editing

All content lives in `content.js`. `index.html` only renders it.

- `order`: project ids in the order the home page tiles appear.
- `profile.highlights`: the four cards under the introduction.
- Each project: `cover` is the tile picture. Use `coverText` instead for a tile with words and no picture.
- Each project: the first `media` item is shown at the top of its page. Videos and pictures follow under Media, and PDFs are listed under Documents.
- `galleries` (optional, per project): titled picture sets with a label, title and caption per picture.
- A project page opens at `#/project/<id>`. Older links such as `#engine` still work.
