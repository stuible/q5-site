# 🆀5
[![Netlify Status](https://api.netlify.com/api/v1/badges/90c1b8e2-aac1-4c30-a9bf-dd5d2a3ca9eb/deploy-status)](https://app.netlify.com/sites/quarter5/deploys)

The website for Q5, a static site built with [Nuxt](https://nuxt.com) and [Nuxt Content](https://content.nuxt.com), deployed on Netlify. Requires Node 24 (see `.nvmrc`).

## Links

**PRODUCTION:** https://q-5.ca/

**BETA:** https://beta.q-5.ca/


## Build Setup

```bash
# install dependencies
$ npm install

# serve with hot reload at localhost:3000
$ npm run dev

# generate the static site into dist/
$ npm run generate

# lint
$ npm run lint
```

Case studies live in `content/work/*.md`, with their images in `public/work/<slug>/`.

## Design

`design/q5-site.figcraft` is the design file. Open it in FigCraft. Its pages:

- **Foundations**: the mark, colours, text styles and spacing
- **Components**: buttons, nav, footer, project cards and so on, each linked to its Vue file
- **Site today**: the pages as they're built now
- **Proposals (for review)**: ideas that aren't built yet, with notes

Its variables have the same names and values as `app/assets/scss/tokens.scss`, and its text
styles match `app/assets/scss/type.scss`. If you change one, change the other.
