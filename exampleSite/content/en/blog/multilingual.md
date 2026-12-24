+++
title = "How to Create a Multilingual Hugo Blog"
slug = "multilingual"
date = "2026-12-24T00:00:00+00:00"
description = "Connect English and Russian posts, configure Hugo languages and test the language switcher and alternate URLs in Hugo Mini."
categories = ["getting-started"]
+++

Switch this page to Russian using the footer. You will land on the same guide in Russian. Hugo pairs the two files at build time.

## Configure the languages

For a new Hugo Mini blog, add these settings to `hugo.toml`. Put the default language above the first table. English pages will live at the root and Russian pages under `/ru/`.

```toml
defaultContentLanguage = "en"

[languages.en]
weight = 1
title = "Field notes"

[languages.ru]
weight = 2
title = "Полевые заметки"
```

## Pair two articles

Create `content/blog/walk.en.md` and `content/blog/walk.ru.md`. Give each its own title and text. The shared filename stem, `walk`, tells Hugo which pages belong together. If your filenames differ, give both pages the same `translationKey` in their front matter.

## Check both directions

Run `hugo server`, open the English article and switch to Russian and back. Inspect the HTML head for both `hreflang` links. Each page should have its own canonical URL. With only one translation published, the switcher can take you to the other language’s homepage.

The [demo configuration](https://github.com/zavarovkv/hugo-mini/blob/main/exampleSite/hugo.toml) shows an alternative with a directory per language. Once both versions are published, try [Pagefind search]({{< relref "/blog/pagefind" >}}).
