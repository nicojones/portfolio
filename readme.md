# nico.kupfer.es

My homepage. Built with [Astro](https://astro.build) as plain HTML files.

- **Texts:** `src/content` (one Markdown file per post, and `about.md`) and `src/data` (homepage cards, section titles).
- **A new post:** add a Markdown file to `src/content/projects`, `art` or `blog`. Copy the lines at the top from another one.
- **Images:** put the original in `src/assets/images`. The build makes the small versions.

```bash
npm install
npm run dev      # http://localhost:4201
npm run check    # types, build, and a check of the finished pages
npm run deploy   # check, then copy to the server
```

The CV files are not in this repository. They live on the server in `cv/`, and locally in `public/cv`.
