+++
title = "How to Add Pagefind Search to Hugo"
slug = "pagefind-search"
date = "2026-12-24T01:00:00+00:00"
description = "Build a static search index for Hugo Mini, test it in two languages and keep menus and drafts out of results."
categories = ["getting-started"]
+++

Press **Cmd + K** on a Mac or **Ctrl + K** elsewhere and search for `KaTeX`. Open the matching article on formulas. Switch to Russian in the footer and repeat the search. The two lists come from the same static build.

## Build the index

The [Hugo Mini starter](https://github.com/zavarovkv/hugo-mini/tree/main/starter) already includes Pagefind. Run `npm ci` and `npm run dev` to try it locally.

For an existing Hugo Mini site, use Node.js 22.12 or later. Add `search = true` to the existing params table in `hugo.toml`, then run these commands from the site root.

```toml
[params]
search = true
```

```bash
npm install --save-dev --save-exact pagefind@1.6.0
hugo --minify --cleanDestinationDir
npx --no-install pagefind --site public --root-selector 'main[data-pagefind-body]' --exclude-selectors '.heading-anchor, .footnote-backref, .copy-btn'
```

## Check the deployment

Publish the entire `public/` directory. If the dialog opens but finds nothing, check that `/pagefind/pagefind-entry.json` is served from the site root and rebuild the index **after** Hugo. Plain `hugo server` skips that step.

To omit one article from local results, set `search = false` in its front matter. It can still appear in external search engines. The [build guide](https://github.com/zavarovkv/hugo-mini/blob/main/docs/search.md) covers automatic reindexing.
