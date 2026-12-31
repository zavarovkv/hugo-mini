# Hugo Mini

[![Release](https://img.shields.io/github/v/release/zavarovkv/hugo-mini?display_name=tag)](https://github.com/zavarovkv/hugo-mini/releases)
[![Build](https://github.com/zavarovkv/hugo-mini/actions/workflows/test-example-site.yml/badge.svg)](https://github.com/zavarovkv/hugo-mini/actions/workflows/test-example-site.yml)
[![License](https://img.shields.io/github/license/zavarovkv/hugo-mini)](https://github.com/zavarovkv/hugo-mini/blob/main/LICENSE)

<p align="center">
  <a href="README.md">English</a> | <a href="README.ru.md">Русский</a>
</p>

**A minimal Hugo theme for people who love writing.**

Beautiful typography, responsive margin notes, wide diagrams and multilingual search. Write in Markdown. Publish on any static host.

**[Live demo](https://hugo-mini-demo.vercel.app/)** · **[Quick start](#quick-start)** · **[Hugo Themes](https://themes.gohugo.io/themes/hugo-mini/)** · **[Documentation](#documentation)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzavarovkv%2Fhugo-mini%2Ftree%2Fmain%2Fstarter&project-name=my-mini-blog&repository-name=my-mini-blog)

[![Hugo Mini in dark mode on desktop and light mode on mobile. The homepage, an article with a drop cap and a margin note, Mermaid diagrams and search results.](https://raw.githubusercontent.com/zavarovkv/hugo-mini/main/images/readme-preview-v14.gif)](https://hugo-mini-demo.vercel.app/)

## Explore Mini

- [Typography](https://hugo-mini-demo.vercel.app/hello-world/) — see how a drop cap, quotations and tables look in a real article.
- [Margin notes](https://hugo-mini-demo.vercel.app/sidenotes/) — narrow the window to see notes move to the end of the article.
- [Wide diagrams](https://hugo-mini-demo.vercel.app/mermaid-demo/#sequence-diagram) — see how a Mermaid figure extends beyond the text column.
- [Multilingual search](https://hugo-mini-demo.vercel.app/pagefind-search/) — open search, try `Hugo`, then switch languages and try again.

Mini comes with **Inter**. The [demo fonts](docs/demo.md#deployment-owned-demo-fonts) Story, Sourdine and Mirta are licensed separately. Mini can [preload the quotation font](docs/fonts.md#a-separate-quotation-family) only on pages that use it.

## Features

- **Writing.** [Beauty.css](https://github.com/zavarovkv/beauty-css) handles typography and print layouts. Add wide images, highlighted code and KaTeX formulas. [Writing examples](docs/typography.md)
- **Homepage.** Show [featured articles](docs/homepage.md#featured-articles) in one or two columns, followed by projects or reading lists. Link directly to a section, add a random article link or [animate your avatar](docs/configuration.md).
- **Reading.** Switch between light and dark modes, navigate by keyboard or search with [Pagefind](docs/search.md). The interface supports English and Russian.
- **Publishing.** Serve fonts, styles and core JavaScript from your own domain. Mini generates RSS, a sitemap and social cards. Customize [search metadata](docs/content.md#front-matter) or enable JSON Feed, Telegram comments, sharing and analytics.

## Quick start

The Vercel button above copies the [starter](starter/README.md) into your own repository and deploys it with search enabled. To run it locally, follow the steps below.

Requires **[Hugo Extended 0.146+](https://gohugo.io/installation/)** and **Git**. The search-enabled starter also needs **Node.js 22.12+**. Once the theme is installed, a site without search can build with Hugo alone.

Create a blog with a sample homepage, About page and first post.

```bash
hugo new site myblog
cd myblog
git init
git submodule add https://github.com/zavarovkv/hugo-mini.git themes/hugo-mini
cp themes/hugo-mini/starter/hugo.toml hugo.toml
cp -R themes/hugo-mini/starter/content/. content/
cp themes/hugo-mini/starter/package*.json .
npm ci
npm run dev
```

Open `http://localhost:1313/`. Set your title and author in `hugo.toml` and replace the sample pages in `content/`. On mobile, the [header](docs/customization.md#custom-header) places the title beside your avatar or logo.

To create your first post and preview it as a draft, stop the server with `Ctrl+C` and run the following commands.

```bash
hugo new content blog/my-first-post.md
npm run dev -- --buildDrafts
```

To publish, set `baseURL` and the post’s `draft = false`, then run `npm run build`. Deploy the whole `public/` directory, including its search index. [Deployment guide](docs/deployment.md).

Existing site or Hugo Modules? See [installation](docs/configuration.md#installation). Follow the [update guide](docs/configuration.md#updating) or [move from v3 to v4](docs/configuration.md#upgrade-from-v3-to-v4).

## Documentation

[Documentation home](docs/README.md) · [Feature index](docs/advanced-features.md)

- [Configuration & languages](docs/configuration.md) · [Example site](exampleSite/)
- [Writing & components](docs/content.md) · [Typography](docs/typography.md)
- [Customization](docs/customization.md) · [Fonts](docs/fonts.md) · [Telegram](docs/telegram.md)
- [Bundled assets](docs/vendor-assets.md) · [Changelog](CHANGELOG.md)

[Report an issue](https://github.com/zavarovkv/hugo-mini/issues) · [Contribute](CONTRIBUTING.md)

## Built with Mini

[zavarov.com](https://zavarov.com/en/) — a bilingual blog about product management.

Using Mini? [Share your blog](https://github.com/zavarovkv/hugo-mini/issues/new) so other writers can see what you built.

If you enjoy Mini, consider giving it a star on [GitHub](https://github.com/zavarovkv/hugo-mini).

## License

[MIT](LICENSE)
