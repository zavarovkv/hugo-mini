+++
title = "How to Add Sidenotes to Hugo"
slug = "sidenotes"
date = "2026-12-24T02:00:00+00:00"
description = "Use ordinary Markdown footnotes in Hugo Mini. Try a live example that moves notes into the margin on wide screens."
categories = ["getting-started"]
+++

An editor circles a word in the margin of a manuscript.[^margin] On a wide screen you can read that note without losing your place. Narrow this window and follow the same number to the end of the article.[^print]

[^margin]: The word is “here”. This is an ordinary Markdown footnote.
[^print]: Print preview also puts both notes at the end. The numbers still match.

## Turn on margin notes

Add `sideNotes = true` to the front matter of a Hugo Mini article. Keep your existing title and other fields.

```toml
+++
title = "Field notes"
sideNotes = true
+++
```

## Write the note once

Put a reference beside the sentence and its definition on a separate line.

```markdown
An editor circles a word in the margin of a manuscript.[^margin]

[^margin]: The word is “here”. This is an ordinary Markdown footnote.
```

Reuse `[^margin]` to refer to the same note again. Hugo Mini places it beside the first reference when there is room. With JavaScript disabled, the footnote links still work.

For all articles, set `sideNotes = true` under `[params]` in `hugo.toml`. See the [typography guide on GitHub](https://github.com/zavarovkv/hugo-mini/blob/main/docs/typography.md#optional-desktop-side-notes).
