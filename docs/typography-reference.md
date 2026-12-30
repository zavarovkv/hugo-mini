# Typography reference

English | [Русский](typography-reference.ru.md) · [Documentation](README.md) · [Authoring guide](typography.md)

**For customization and maintenance.** These are default visual contracts, not
settings every author needs. Mini owns page geometry and token values; Beauty.css
owns native text styling. Override tokens instead of copying base selectors.

[Reading layout](#reading-layout) · [Headings](#headings) · [Quotations](#quotations) · [Drop caps](#drop-caps) · [Footnotes](#footnotes-and-lists) · [Print](#code-tables-and-print)

## Reading layout

The compact layout starts at `48rem` and below (768 px with a 16 px browser default).

| Element | Desktop | Mobile |
| --- | --- | --- |
| Reading column | Up to 720 px | Available width |
| Body text / leading | 18/28 px | 19/29 px |
| Standalone and archive H1 | 44 px | 32 px |
| Article H1 | 46 px | 34 px |
| Homepage H1 | 36 px (`--home-h1-size`) | 32 px (`--home-h1-size-small`) |
| Homepage H1 to opening paragraph | 24 px | 24 px |
| Between introductory paragraphs | 12 px | 12 px |
| Header to H1 on standalone pages | 48 px | 40 px |
| Standalone H1 to opening paragraph | 32 px | 28 px |
| Article H1 to opening paragraph | 32 px | 32 px |
| Article H2 | 28 px | 28 px |
| Before / after an article H2 | 40–48 / 20 px | 40 / 20 px |
| Quote attributions (`0.875em`) | 15.75 px | 16.625 px |
| Fine print (`.beauty-fine-print`), project counts and reading list details | 14 px | 15 px |
| Post metadata | Theme metadata scale | 14 px |
| Footnotes / leading | 14/20 px | 15/22 px |
| Language label | 12 px | 12 px |
| New badge, text / line height | 12/16 px | 12/16 px |
| Content to site footer (`--footer-gap`) | 112 px | 88 px |

Short and multiline titles share the same rhythm. The 404 page uses the same
reading/header scale; its ASCII illustration has an independent monospace size.
Notes and image captions scale proportionally with article text. Navigation stays compact.

- Lead paragraphs use body weight; table headers use heading weight. Interview questions should be Markdown headings, not empty `<br>` spacing.
- Project names use actual configured bold (Inter 600); SVG arrows keep their own stroke.
- The “New” / “Нов.” badge is centered on the lowercase letters of the adjacent title, one word space away. It stays on the same line as the last word. It uses bold white text on `--color-badge-new`.
- Wavy emphasis uses `--beauty-emphasis-offset: 0.2em`; Beauty renders its decoration.

Visible titles are escaped before language formatting. `typography = false` also
disables that formatting; metadata, feeds and URLs stay unchanged. Whole validated
ISO-date table cells receive `<time>` and stay on one line. Bookshelves retain
[their local scrolling and 20em minimum](homepage.md#table-layout).

Thematic breaks use `--beauty-rule-margin: 2rem 1rem`: 32 px before the rule
and 16 px after it. Menu and search-row dividers retain symmetric spacing.

Quoted links use the ordinary link underline on the words inside the quotation marks.

## Headings

[Font profiles](fonts.md) change families and real weights without changing geometry.
A separate H1 family uses normal tracking on desktop and `-0.01em` on mobile.
`articleH2UseTitleFont` opts article H2 into the same face; H3–H6 and non-article
headings keep their roles. Page overrides and `useDefaultFonts` remain supported.

| Token on `body.reading-layout` | Default | Opt out |
| --- | --- | --- |
| `--beauty-h1-transform` | LTR screen shift of `-0.025em` | `none` |
| `--beauty-h2-transform` | LTR screen shift of `-0.02em` | `none` |
| `--beauty-h1-hyphens` | `manual` | `none` |
| `--beauty-h1-hyphen-limit` | `10 4 4` word/fragment limit | Browser-dependent |

Article titles align with the reading column. In left-to-right screen layouts, optical shifts align the visible edges of heading letters.
Titles wrap at spaces and respect authored soft hyphens. On narrow screens a word can split if it exceeds the full column width.

These visual controls are independent of build-time punctuation. See
[heading navigation](typography.md#heading-scroll-controls) and
[focus states](customization.md#focus-and-controls) for interaction behavior.

Article and list H1 anchors use the public page slug. Custom headings can supply their own ID.

## Quotations

Inline code keeps its punctuation inside the code span, even at the end of a quotation.

See [authoring examples](typography.md#quotations-and-attributions).
All quotation variants share geometry and the configured quote face:

| Property | Default |
| --- | --- |
| Maximum measure | 640 px, aligned with the reading column |
| Top / bottom gap | 24 / 32 px |
| Top gap after `plug` | 16 px |
| Paragraph gap | 16 px |
| Standalone testimonial | 20/30 px on desktop and mobile |
| `.quotation-reading` | 18/28 px desktop, 19/29 px mobile |
| Attribution gap / face | 20 px / body family |
| Attribution alignment | `--beauty-quote-attribution-align: end`, muted color |
| Opening mark | Scale 1.4, `--beauty-hanging-gap: 0.08em` |
| Attribution dash gap | `0.125em`, beside the signature rather than in the gutter |
| Footer after a final quotation | `--footer-quotation-gap`: 176 px desktop, 128 px mobile |
| Author statement (`beauty-lead`) | `--beauty-lead-color` uses `--beauty-dropcap-color` on screen. `--beauty-lead-margin-block` gives 32 px before and 48 px after. |

Attributions wrap within the quote width; native `blockquote footer` and captions
after direct blockquotes align to the inline end too. Image captions have separate
roles. Hanging marks do not change line height; print restores inline punctuation
at normal scale. Leads use ordinary paragraph spacing in print.

Prices and counters use Beauty’s `.beauty-stat-value` with the quotation face, `.beauty-stat-unit` for the unit, and `.beauty-stat-label` for the caption. Use `.beauty-stat-delta` for a smaller change under the number. Set `data-direction="up"` or `"down"` for a signed change.

## Drop caps

The `beauty-dropcap` helper uses native `::first-letter` shaping. The theme maps the
H1 family and weight to it, with no cloned letter or extra font request.

| Token | Theme mapping / default |
| --- | --- |
| `--beauty-dropcap-font` | `--font-title` |
| `--beauty-dropcap-color` | Light theme mixes 45% link color with 55% heading color. Dark theme mixes 20% link color with 80% body text color. |
| `--beauty-dropcap-weight` | `--font-weight-title` |
| `--beauty-dropcap-lines` | `2` |
| `--beauty-dropcap-lines-small` | Beauty default: `2` |
| `--beauty-dropcap-rise` | `0.125` of a line above the ordinary two-line initial |
| `--beauty-dropcap-gap` | Shared Beauty spacing |
| `--beauty-dropcap-margin-block-end` | `-0.3em`; use `0` if a descender needs more room |

The negative end margin keeps short descenders such as Cyrillic Ц from indenting
a third line; it changes the exclusion area, not the letter. Short paragraphs
still reserve two lines. Check descender clearance and title gaps after font changes.

Print and unsupported browsers retain plain text.

## Footnotes and lists

| Element | Contract |
| --- | --- |
| Reference | Italic superscript, zero line height, relative upward offset; no `vertical-align: super` |
| Endnote | Muted body face, inline number linked to the first citation, flush continuation lines |
| Ordinary list | Marker inherits text weight; `0.875rem` (14 px) item gap; `min(2.5rem, 8%)` indentation |
| Footnote rhythm | Independent `--beauty-footnote-*` tokens, including `--beauty-footnote-line-height` |

Beauty styles the note, its reference, inline number and return links. Hugo Mini maps Goldmark classes and places the first backlink at the start of the note during the build. Formulas and unrelated superscripts/subscripts are unaffected.

Desktop margin notes additionally use:

| Token | Default |
| --- | --- |
| `--article-sidenote-gap` | 40 px |
| `--article-sidenote-min-width` | 220 px |
| `--article-sidenote-max-width` | 260 px |
| `--article-sidenote-space` | 24 px between notes and at the viewport edge |

See [side-note behavior](typography.md#optional-desktop-side-notes) before changing
these values, especially with dense notes or wide figures.

## Links, captions and columns

Caption roles and wide-layout limits are defined in the [media guide](media.md).
`--beauty-caption-*` tokens control shared caption size and rhythm.

Project links, article list actions and the 404 home link share `link-arrow.html`.
The arrow uses a 1-unit stroke on a 16-unit canvas and rotates -45° for external links. `beauty-link-icon` uses `1em`
size and `currentColor`. Its center sits half the font’s x-height above the text baseline.
The underlined label supplies the accessible name.

| Motion | Default |
| --- | --- |
| Archive, random article and 404 home link | `0.25em` right over 300 ms |
| Project and `.external-link` arrows | `0.175em` right and up over 300 ms |
| Reduced motion | Disabled |
| Touch | No retained hover animation |

Labels and layout do not move. Ordinary article links and the date-range arrow
keep their own treatment. A stable root scrollbar gutter prevents
classic scrollbars from shifting the column. Overlay scrollbars reserve no space; print opts out.

## Code, tables and print

[Class-based highlighting](configuration.md#syntax-highlighting) supplies light/dark
palettes with 4.5:1 text contrast on normal and highlighted lines, including line
numbers. Explicit inline palettes remain the site's responsibility.

Tables keep native markup inside a labeled, focusable `beauty-scroll` region.
The first column starts at the same edge as the surrounding text.
Column headings use a 1.2 line height and align their last line just above the rule.
Header and row rules share the same thickness. The header rule follows the heading color, and rows use the muted border color.
Wide tables scroll horizontally by touch, trackpad or arrow keys with the scrollbar hidden. IDs, classes, alignment and semantic dates are preserved.
Print uses fixed columns and wrapped cell contents without shrinking article text.

Print body/title/section sizes are 11/22/16 pt at every viewport width; code is
monochrome and wraps. Mermaid uses [cached neutral copies or readable source](media.md#diagram-loading-and-printing).
There is no print button or global `window.print` override.
