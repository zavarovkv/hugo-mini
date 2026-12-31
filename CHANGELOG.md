# Changelog

All notable changes to the Mini Hugo theme are documented here.

[Unreleased](#unreleased) · [Latest recorded release](#411--2026-12-24) · [GitHub releases](https://github.com/zavarovkv/hugo-mini/releases)

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/); this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Keep localized homepage section links in the requested language with `headingScroll`. The optional `featured-posts` ID works before JavaScript runs.
- Enable the same section navigation for Projects and Featured Articles on both demo homepages.
- Link footnotes in RSS summaries to the full article, including on sites hosted under a subpath.
- Center project logos on the lowercase letters of the project name at desktop and mobile sizes.
- Align the mobile site title beside the avatar or logo, or with the content edge when neither is set. Header labels and icons now share the same vertical alignment across sites.
- Remove links from both demo About pages to an unpublished post.
- Keep the New badge with the final word in post and book lists. English articles stay with the following word in visible page titles.

### Added

- Shared link and value styles for site-specific project counters beside GitHub stars.
- Optional `columns="2"` for featured articles. Each column flows independently, with the extra article on the left for an odd count. Both demo homepages show eight articles above Hugo Mini and Beauty.css.
- Optional `preload = "auto"` for quotation fonts. The demo uses it and caches fingerprinted CSS and JavaScript for one year.
- Optional `npm-downloads` shortcode and build helper for localized, cached package download totals. Both demo homepages show Beauty.css downloads alongside GitHub stars and refresh them on Vercel builds.
- Optional `seoTitle` and `seoDescription` overrides for search metadata, independent of headings and preview cards.
- A shared URL set template for sites that opt into a single multilingual sitemap at the root.
- Four bilingual demo sections, including guides to margin notes, Pagefind and multilingual blogs, plus checks against the finished HTML.

### Changed

- Match author, year and rating under book titles to project counters using Beauty.css fine print. External links can share the project arrow animation.
- Use the shared Beauty.css focus outline with the theme’s existing link color, stroke and spacing.
- Label npm totals “Downloads” in English and “Скачиваний” in Russian. Keep the plain npm link when the count is unavailable.
- Place the random link before the archive below article lists. Add 8 px above and below the featured section on homepages.
- Refresh both READMEs with live examples, a desktop and mobile walkthrough, and a direct link to deploy the starter.
- Use the configured author URL for the homepage Person record. The demo identifies Hugo Mini and its author consistently across both languages.

## [4.1.1] — 2026-12-24

### Changed

- Refresh the Hugo Themes thumbnail, screenshot and description to match the current demo. Existing sites render exactly as in 4.1.0.

## [4.1.0] — 2026-12-24

Mini now bundles [Beauty.css 0.5.0](https://github.com/zavarovkv/beauty-css/releases/tag/v0.5.0).
The Hugo module path stays at `github.com/zavarovkv/hugo-mini/v4`. Sites with `backToTop` in their configuration can remove the unused setting.

### Added

- Homepage post lists can show a random article link beside the archive on desktop and below it on mobile. Both labels share the weight of project names, with more space between the list and the links.
- Custom layouts can reuse the homepage H1 sizes through `--home-h1-size` and `--home-h1-size-small`.
- Header avatars can play a short, opt-in sprite animation on pointer hover in either color scheme.
- The mobile menu includes the footer’s social links, language switcher and color-scheme toggle.
- Numeric highlights use a clearer label and can show a smaller daily change.

### Changed

- Use black quotation marks on a yellow circle for the bundled favicon, device icons, and header and project marks in both color schemes.
- Both demo homepages include the random article link and refresh GitHub stars for both projects on each Vercel build.
- Increase the demo header circle to 45 px while keeping the quotation marks at their original size. The README animation shows the updated demo.
- Article and list titles use their public slug for heading links. Existing title bookmarks resolve to the new anchors.
- Prices and numeric highlights share the quotation font and Beauty's value, unit and caption typography.
- Fully quoted links in Russian and English prose keep their quotation marks clickable and underline the title inside.
- Align the view-count eye with the height of the digits beside it.
- Align link arrows with the x-height of their labels and center the language label and translation marker in the footer icon row.
- Language codes use the regular body face at 15 px, centered beside the theme toggle.
- Search, menu and theme controls use larger outline icons.
- Narrow titles keep words together when they fit the reading column.
- Table headings align at the bottom, with compact spacing between wrapped lines.
- First-column text aligns with the surrounding reading column.
- Header and row dividers share the same thickness, including on high-density screens.
- Wide tables scroll horizontally with the scrollbar hidden.
- The bilingual demo homepage pairs featured articles with the projects used to build the site.
- Wide code blocks now extend equally into both margins, aligned with wide images and diagrams.
- Article drop caps use an inky link tint on light backgrounds and a paler tint on dark backgrounds.
- Enlarged author statements share the drop-cap color on screen.
- Image and Mermaid figures share centered italic captions and 32–56 px of vertical space. Wide figures extend equally into both margins.
- Article titles align with the reading column, at 46 px on desktop and 34 px on mobile, with 32 px below the title. Section headings use 28 px type and sit closer to their opening paragraph.
- Footnotes use tighter leading and begin with a number linking to the first citation, including in the desktop margin.
- Mobile menu links and search use 24 px labels in borderless rows at least 76 px tall.
- Archive categories use level-two headings. The compact layout, navigation and reading type now switch together at `48rem`, including when readers increase their browser’s default font size.
- Paragraph-wrapped lists respect the configured item gap, and editorial quotes use the article’s prose numeral style.
- Desktop homepage project logos are 1em square and sit in the gutter when placed in the second column.
- Homepage columns and archive categories use 16 px below section headings and 8 px between article links. The homepage also groups the archive link and project entries more closely.

### Fixed

- Identify posts by their Hugo section across feeds, metadata and article layouts, including pages with a custom content type.
- Use the homepage arrow for the 404 return link and underline only its label.
- Preserve trailing dots in inline code at the end of Russian quotations.
- Use Beauty.css print colors for status text and form borders in dark mode. Scrollable tables wrap long cells in print.
- Keep analytics off in development, announce search failures, and preserve icon sizes in narrow footers.
- Search dialog button styles apply only to the close control, so embedded forms retain their own button colors.
- Drop caps rise an eighth of a line and sit on the second baseline. The third line starts at the paragraph margin.
- The “New” badge uses 12 px bold text on a 16 px line and sits one word space from the title in article lists and on the reading shelf. Its brighter green darkens when readers request more contrast.
- The bilingual demo keeps article links and the sample illustration under a subdirectory deployment. Markdown links preserve adjacent punctuation and spacing.
- Demo articles use the title face for H2 and demonstrate heading shortcuts, margin notes and wide media in both languages.
- The demo uses the optional `fontDisplay` setting and caches fingerprinted web fonts to avoid late type changes on slow connections.
- Same-article Markdown anchors stay in the current tab, including relative and absolute links without JavaScript. Localized links preserve the entire fragment.
- Print uses the configured text, heading and link colors in both light and dark themes.
- Safari on iPhone updates the status and address bar backgrounds when readers switch colors in the open mobile menu.

### Removed

- Removed the desktop back-to-top panel and its `backToTop` setting.

## [4.0.0] — 2026-11-18

Hugo Modules users must update the import path to `github.com/zavarovkv/hugo-mini/v4`. Sites using the article sidebar or overriding its partial must update their configuration or layouts. See the [v3 migration guide](docs/configuration.md#upgrade-from-v3-to-v4).

### Added

- **Featured articles:** `featured-posts` follows ordered `params.featuredPosts` content paths per language, skips duplicates/unavailable/hidden posts and omits empty blocks. It reuses the recent-post layout and archive link without affecting dates, feeds or pinning.
- **Editorial quotations:** opt-in `editorialQuotes` styles native Markdown and `callout` with semantic figures, selectable hanging marks, reading-size quotations and end-aligned attributions. Existing inline marks and explicit figures remain intact; author statements use `beauty-lead`.
- **Reading options:** per-article drop caps, optional hanging opening quotes and old-style prose figures, plus the explicit `fraction` shortcode. Sources, copied text, technical content and print fallbacks remain intact.
- **Margin notes:** opt-in `sideNotes` places original footnotes beside references, avoids wide blocks and keeps endnotes on narrow screens, in print and without JavaScript.
- **Heading navigation:** opt-in `headingScroll` makes H1/H2 text clickable, aligns it below the viewport and supports Option/Alt + Up/Down with stable URL fragments. H3 retains copy links.
- **Article navigation:** Option/Alt + Left/Right opens older/newer public articles in the current language, respects editing/overlays and stops at boundaries.
- **Article links:** opt-in `articleLinksNewTab` includes internal post-body destinations while preserving local anchors, footnotes and site navigation.
- **Wide content:** semantic `image` figures, `mermaid wide=true` captions and per-page `wideCode` share an optional 960 px measure with viewport limits, mobile/print layouts and source fallbacks.
- **Font profiles:** site-owned body, H1 and quotation faces with validated weights, fingerprints, selective preloads and `useDefaultFonts` opt-outs; `articleH2UseTitleFont` optionally extends the H1 role to article H2.
- **Project marks and identity:** optional light/dark project icons with accessible click-to-spin behavior; bundled asterisk header marks and browser/device favicons support site overrides.
- **Full-text search:** opt-in Pagefind with an index built after Hugo, per-language results, highlighted section snippets, keyboard navigation and a full-screen dialog with a centered reading column. Self-hosted assets load on demand; excluded pages stay out of the index. The starter and demo include the build step. See [Search](docs/search.md).
- **Demo fonts:** optional deployment-owned profile with verified HTTPS downloads and temporary build inputs. Ordinary clones, the catalog, CI and starter retain Inter.
- **Browser checks:** Chromium/WebKit fixtures cover tables, complex notes, keyboard navigation, diagram themes/failures and synchronous printing at the supported Hugo versions.

### Removed

- Remove the article recent-posts sidebar/bottom list, `recentSidebarCount` and related assets. Wide content can use that space; homepage `latest-posts` is unchanged.
- Remove unused `--link-color`, `--blockquote-color` and `--color-blockquote-border`. See [replacement tokens](docs/customization.md#assets).

### Changed

- **Control palette:** keep code-copy icons and success feedback readable in both schemes; use theme tokens and the configured bold face for gradient action buttons.
- **README preview:** pair dark desktop and light mobile views in slim browser and iPhone frames on a transparent canvas. Keep a seamless page/menu loop and a repeatable capture script for maintainers.
- **Documentation:** reorganize setup, publishing and authoring guides around common tasks. Clarify Pagefind rebuilds and empty results, document TeX delimiters, and update the bilingual demo with a working matrix example. Existing content-guide anchors remain available.
- **Reading scale:** use a 720 px column, 18/28 px desktop and 19/29 px mobile text, 44/32 px H1 and consistent 48/32 px desktop versus 40/28 px mobile title gaps. Apply the same scale to 404 pages while retaining separate ASCII/print sizing.
- **Headings and prose:** retain balanced page titles and natural section-title wrapping; add LTR optical alignment and dictionary hyphenation up to 360 px. Format visible titles/article links without changing metadata or URLs. Darken light body text to `#333`.
- **Editorial rhythm:** share quotation measure, spacing, opening-mark scale and attribution treatment; enlarge the footer gap after a final quotation. Give author statements 32/48 px screen spacing and drop caps two-line wrapping with descender clearance.
- **Notes, lists and tables:** use Beauty's shared typography and compatibility adapter. Footnotes have independent 15/24 px desktop and 16/25.6 px mobile scale; ordinary lists use 14 px gaps and responsive indentation. Keep table-header rhythm, semantic ISO dates and local keyboard-accessible scrolling.
- **Homepage modules:** give the introduction a 36/32 px desktop/mobile title, 64 px before desktop columns, and shared 8/12/24 px detail/item/group gaps. Optional `columns ratio="3:2"` or `"2:3"` prioritizes one column; the default remains equal and mobile stacks in source order.
- **Reading shelves:** tie record spacing to paragraph rhythm, retain a 20em locally scrolling mobile table and apply prose typography without changing metadata.
- **Links and arrows:** use the actual bold role for project names, shared fine SVG archive/project arrows and motion-aware 300 ms hover/focus movement. Refine the inline date-range arrow and bring wavy emphasis closer to text.
- **Mobile navigation:** replace the hamburger with an animated four-dot control, keep a 44 px touch target and use 20 px menu labels with generous rows. Support wrapped labels and enlarged text without horizontal overflow.
- **Controls and footer:** use a fine rounded keyboard outline matching link underlines and forced-color fallbacks; remove control borders/backgrounds, preserve icon/accent colors and restore brand hover/focus colors in dark mode. Use 112/88 px desktop/mobile footer gaps, or 176/128 px after a final quotation, with collapsing margins in normal flow; social icons use 17/22 px sizes.
- **Thematic breaks:** give prose rules 32 px above and 16 px below through Beauty's spacing token, preserving the symmetric dividers in menus and search lists.
- **Empty search:** balance the message below the field with one part of free space above and two below, adapting to the available screen height.
- **Compact metadata:** use 12 px language labels and 11 px green New/Нов. badges. Group post metadata/sharing at 16 px, separated from the article and comments by 32 px; missing widgets leave no empty gaps.
- **Asset/layout isolation:** content-version local logos, avatars, project marks and favicons; reserve desktop scrollbar space. Scope header/menu rules and legacy Beauty aliases without duplicating native styles.
- **CI and starter:** use SHA-pinned Node.js 24 actions without persisted checkout credentials. Pin the starter to a verified theme revision and honor explicit canonical domains or configured baseURL.
- **Onboarding:** keep brief synchronized EN/RU READMEs, absolute gallery images, current light/dark previews and starter-based local setup. Mark the demo's English option as AI-translated.

### Fixed

- Clear stale development search results after disabling search or removing the last eligible page.
- Show the ordinary empty search state for failed downloads; remove error copy and retry controls. Enter, editing or reopening retries without leaving old results attached to a failed query.
- Keep search results and empty states visible while typing and loading, debounce input, and replace the list only after the newest fragments arrive. A delayed, subtle divider animation replaces visible loading text and respects reduced motion.
- Declare the desktop navigation transition before external styles load, preventing Chromium from intermittently skipping the menu fade. Mobile navigation and reduced motion remain immediate.
- Reserve the search trigger before JavaScript loads so compact headers do not shift page content; align the search dialog with the page when classic scrollbars take up viewport space.
- Close search before following same-page section links, preserve scroll when switching from the mobile menu, and keep development indexes current with `--baseURL` overrides and configuration changes.
- Keep code line numbers inside their local scroller and use coordinated class-based light/dark/monochrome print palettes. Print article/title/section text at 11/22/16 pt regardless of viewport width; keep navigation, search and logos off paper.
- Prepare offscreen Mermaid diagrams and neutral print copies during idle time; publish complete SVGs atomically. Printing uses a cached copy synchronously, or readable source if rendering/downloads are unfinished.
- Preserve Russian nesting around literal curly quotes, inline wrappers and visible URLs. Keep nonbreaking compound prepositions, abbreviations, particles and short-word groups without rewriting protected text.
- Keep footnote numbers visible before quotes/lists/code, prevent Safari double markers and avoid enlarged reference line boxes. Hide return arrows only in margin-note mode.
- Prevent mobile menu flashes, preserve no-JavaScript links, remove closing links from keyboard navigation and keep desktop transition geometry stable when leaving a scrolled page.
- Honor explicit `backToTop = false`. Keep heading shortcuts sequential at page ends, support custom heading targets and fragment resets, and restore visible focus when returning to Tab.
- Preserve project mark colors/size on hover, align GitHub stars with counts and keep header logos compact. Custom fonts without bold italic use a real upright bold face for combined emphasis.
- Decode local WebP dimensions in regular Hugo builds, not only Extended builds.
- Avoid Likely's `role="null"` / `aria-label="null"` attributes by copying only present attributes.

## [3.5.0] — 2026-11-06

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- Add a Vercel one-click starter with an editable blog, a pinned and verified Hugo Mini release, and reproducible Hugo Extended builds.
- Add a custom social preview card and its editable vector source for sharing the project.

### Changed
- Put installation and the Deploy to Vercel button near the top of the README; move optional shortcode details into a separate guide.
- Show recent articles below a post until the desktop viewport has room for a right-hand rail, including when JavaScript is unavailable.
- Support any language pair in the compact footer switcher and show a native language menu for sites with three or more languages.
- Include complete plain-text post content in JSON Feed items, with optional fields omitted when unset.

### Fixed
- Copy highlighted code directly from Chroma's rendered lines, excluding inline and table line numbers without duplicating the source in HTML attributes.
- Remove three obsolete README preview animations; keep only the currently referenced GIF.
- Show the RSS footer link even when no social accounts or email are configured.
- Wrap long Open Graph image titles within the card, scale very long titles and cap overflowing text with an ellipsis.
- Apply sitemap post priority to all configured `mainSections`, not only the default `blog` section.
- Use natural wrapping for every Beauty.css paragraph on narrow screens, including content outside articles, while preserving desktop typography.
- Let Hugo reject unsafe Markdown link and image URL schemes instead of explicitly marking every destination safe.
- Restore the original reading position after closing the mobile menu, including through Escape, focus change and responsive resizing.
- Normalize descriptions shared by HTML metadata, JSON-LD and JSON Feed, removing HTML markup and double-escaped entities.
- Restore readable muted-text contrast in light mode without altering the existing dark palette.

## [3.4.0] — 2026-11-06

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- Add a neutral, automatically buildable Vercel demo of the existing bilingual `exampleSite`, with a pinned and SHA-256-verified Hugo Extended binary.
- Add opt-in shared theme/language preferences for a configured parent domain; remember explicit language choices on homepages and marked landing pages while preserving direct article URLs.
- Add a reusable `loading-skeleton` state for unknown inline values, with a compact placeholder and reduced-motion support.
- Allow custom page templates to replace the site's favicon links through a dedicated `favicon` block.
- Share the mobile menu toggle partial with custom headers so project pages use the blog's navigation behavior and appearance.
- Add a neutral project-name link component using Beauty.css tokens, preserving heading color and keyboard focus without an underline.
- Support per-page canonical URLs and project identities consistently across social tags, multilingual alternates and structured data.
- Expose a reusable footer partial for custom pages to select their own social links and copyright while retaining the theme's controls and styling.
- Apply language-aware prose spacing to Russian and English page bodies during the Hugo build, preserving code, formulas, URLs and HTML attributes. Page and site `typography` settings and `data-typography="off"` fragments control the additional pass; Markdown sources stay unchanged.
- Document reading typography, native Goldmark punctuation, spacing rules and opt-outs in the README and a dedicated typography guide.

### Changed
- Pin Beauty.css's responsive numeric highlights, connected steps, compact headings and secondary notes to reviewed upstream commit `d6d9962`, with more expressive mobile counters and reusable workflow lists.
- Pin Mermaid's Dagre layout, classic look and flowchart label widths across versions 11 and 12, preserving existing diagram geometry when consumers upgrade their self-hosted bundle.
- Refresh the pinned Beauty.css foundation to include its print-wrapping fix without changing screen typography.
- Widen the reading measure to 720 px through Beauty.css's reading-width token, keeping the 16 px body size and responsive layout.

### Fixed
- Preserve 20 px phone gutters and left-aligned prose; use ordinary line wrapping on narrow screens to avoid excessive right-hand gaps from `text-wrap: pretty`.
- Preserve explicit language-prefixed Markdown links (for example `/ru/`) instead of rewriting them to the current language.
- Refresh saved preferences when returning to an open tab or browser-history page, retaining existing Telegram comment widgets.
- Keep secondary project links close to their descriptions, with more space between separate project entries.
- Prevent a spurious scrollbar around the decorative 404 illustration when monospace glyphs extend beyond its tight line boxes.
- Correct stale architecture and example documentation for asset loading, fonts, category listings, recent posts, shared link styles and Telegram counters.
- Include Beauty.css fixes for configurable semantic emphasis weight and valid placeholder selectors in both entries.
- Keep the mobile navigation hidden during initial enhancement and breakpoint changes; preserve its open/close animation for user interaction.
- Close expanded navigation when keyboard focus leaves it, keeping the newly focused page content unobscured.
- Use the shared secondary-text palette for footer copyright and language labels, keeping small text readable in both themes.
- Keep standalone pages and landing pages as Open Graph websites without article publication dates; post metadata remains limited to configured main sections.
- Version local Mermaid entry URLs by content hash so returning visitors cannot load an older cached entry with obsolete chunk paths after an upgrade.
- Exclude noindex pages and draft previews from the sitemap while retaining indexable hidden posts.
- Keep Mermaid source readable without JavaScript and restore it after a failed download.
- Preserve mobile navigation without JavaScript; the overlay is enabled only after its controls initialize.
- Keep mobile heading links usable without Clipboard API access and remove the invisible back-to-top link from keyboard navigation.
- Keep category spacing consistent when article-list columns stack on mobile; column boundaries no longer add an extra heading margin.

## [3.3.0] — 2026-10-28

### Fixed
- Update the self-hosted KaTeX bundle to 0.18.2, preventing inherited options from enabling trusted rendering. Matching CSS and all pinned assets preserve existing formula appearance.
- Invalidate cached KaTeX styles and scripts by including their content hashes in local resource URLs.

### Changed
- Bundle Beauty.css 0.3.0 for natural heading proportions, a consistent spacing hierarchy and native wrapping through tokens; shared typography stays in the independent library and reading text remains 16 px on desktop and mobile.
- Use Beauty's native compound-link labels and light arrows instead of separate border underlines.
- Give mobile book titles more room while keeping both table headings and the existing date typeface; reading months use semantic time elements.
- Minify and fingerprint self-hosted sharing assets with Hugo Pipes, preserving all sharing controls without adding a build dependency.
- Reuse the sorted post collection across listings, feeds, shortcodes and sidebars within each language.
- Stop publishing three unused Inter font files and the obsolete SVG underline; retain all four active font faces.

## [3.2.3] — 2026-10-28

### Fixed
- Repository labels use the same inline underline position as ordinary content links while retaining aligned star counts.
- Navigation arrows keep the body text's light weight independently of their medium-weight link labels.

## [3.2.2] — 2026-10-28

### Fixed
- GitHub star counts align their numeric baseline with the repository label while keeping the star centered beside the count.

## [3.2.1] — 2026-10-28

### Fixed
- Native Markdown quotations and legacy callouts share the same quotation frame, including book reviews.
- Project titles and archive navigation use the standard content-link weight and underline alignment, with arrows inheriting the link color.
- Refreshing the vendored foundation invalidates the intermediate CSS resource in a running Hugo server.

## [3.2.0] — 2026-10-28

### Changed
- Shared typography and native-control styles come from a locally bundled Beauty.css foundation. Heading scale, rhythm, links, quotations, lists, code and editorial helpers have one canonical implementation in Beauty; the theme configures variables and retains font loading, palette, layout and components. Hugo builds require no extra dependency installation or network access.
- Preserve legacy editorial helper selectors without copying typography rules. Add a semantic `callout` shortcode with language-aware Markdown rendering.

### Fixed
- Missing URLs select the correct translated 404 content, navigation and controls on static hosts that always serve the root error page. Language matching respects site base paths and keeps the original URL and HTTP 404 status.

## [3.1.0] — 2026-10-27

Adds composable homepage blocks, localized reading lists and optional page controls, with fixes for multilingual output, asset loading and Hugo compatibility. Requires Hugo Extended 0.146.0 or newer.

### Fixed
- Theme initialization follows the system scheme even when storage is blocked or contains an invalid choice; mobile-menu state resets when leaving the mobile breakpoint.
- `x-default` selects the configured default language regardless of language weights. Draft previews, 404 pages, and explicit `noindex` pages no longer advertise indexing.
- Telegram data uses the current Hugo data API without warnings. The fetcher discovers content through current and legacy language mounts, avoids duplicate message requests, and replaces snapshots atomically.
- Reading lists and New badges support Hugo 0.146.0 and the current data API without deprecation warnings.
- Secondary text, including reading dates and GitHub star counts, retains readable contrast in dark mode.
- The blog archetype includes a valid numeric Telegram ID example and documents hidden posts.
- Older articles retain their exact publication date; month-only dates use localized month names in English and Russian.
- Sitemaps respect the standard `sitemap.disable` front matter setting when excluding individual pages.
- Telegram comments synchronize their theme after loading and page restoration, and switch in place without reloading the iframe.
- Sharing assets are omitted from section listings and when `socialSharing` is disabled.
- Local Markdown images reserve their intrinsic dimensions while remaining responsive.
- Markdown headings preserve their CSS class attributes, allowing the compact section-heading style to be reused at any heading level.
- Copying fenced code preserves its source without Chroma line numbers; copy buttons are visible on keyboard focus.
- Empty category arrays appear in Miscellaneous, empty sections stay empty, and nested section posts are included in listings.
- Internal Markdown page links resolve to an available translation in the current language; `localizeLinks = false` preserves original destinations.
- Localized JSON feeds use their own home/feed URLs; hidden posts are also excluded from RSS.
- Open Graph and JSON-LD share the generated image URL, including sites hosted under a base path.
- A single avatar remains visible in dark mode and on hover; `recentSidebarCount = 0` disables recent posts.
- Telegram IDs are discovered recursively in page bundles and only inside front matter. Comments require both a channel and message ID.
- Corrected the documented category translation key and shortcode descriptions.

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- Optional `notFoundYoda` displays the built-in ASCII illustration on a responsive, localized 404 page using the shared theme palette. A character scan animates the silhouette, pauses in hidden tabs, and respects reduced-motion preferences.
- Generated `robots.txt` advertises the default sitemap URL when `enableRobotsTXT` is enabled.
- Optional `date_precision = "month"` displays publication dates without an invented day.
- A data-driven `reading-list` shortcode displays a responsive two-column table in the standard blog typography, supports localized titles and authors, and links to ordinary Markdown reviews. New badges reflect book additions, and collection modification dates propagate to SEO, JSON feeds and sitemaps.
- A `custom_og_image.html` partial hook for site-specific share cards, reused by Open Graph and JSON-LD, with image type and alternative-text metadata.
- Optional `backToTop = false` page or site setting disables the back-to-top control and its event handlers.
- A `github-stars` shortcode and optional build-time fetcher for inline repository links with localized, subtle star counts; API failures retain existing data and browsers make no counter requests.
- A `wavy-arrow` shortcode for a thin, static inline SVG arrow with a flowing oval loop, a softly curved arrowhead, optical alignment beside numerals, a localized accessible label, and text-relative sizing and spacing.
- Optional `mermaidModuleSrc` for a local ESM entry and lazy-loaded diagram modules, preserving the classic `mermaidSrc` option.
- `columns` and `column` shortcodes for two equal desktop columns that stack on mobile, with spacing matching article-listing groups.
- Optional archive link below the `latest-posts` list, with a neutral, unlined arrow matching project links.
- A `project` shortcode for a linked title with an external-link arrow and a description below it.
- A localized `latest-posts` shortcode for an automatically updated list of recent articles.
- Individual headings can omit their copy link with the `.no-anchor` class while retaining their ID.
- Regression tests cover root/subdirectory deployments, multilingual links and feeds, categories, code sources, and Telegram page bundles across the supported Hugo matrix.

### Security
- Updated self-hosted KaTeX from 0.16.9 to 0.16.47, including CSS, auto-render, fonts, and its license. A pinned manifest and regression check verify the complete asset set.

### Changed
- Hugo data and site-collection compatibility fallbacks are shared by cached partials. KaTeX initialization lives in the deferred browser bundle; only the small color-scheme initializer runs before paint.
- Mermaid loads near the first diagram and renders subsequent diagrams near the viewport; theme changes are serialized and missing assets leave readable source.
- Removed redundant color overrides and obsolete header rules without changing typography; fallback page-link lookup shares a permalink index.
- Increased spacing before content columns and the site-wide footer using a shared spacing token.
- Project links and archive links use the same light weight as article-list links, without affecting unrelated text below section headings.

## [3.0.2] — 2026-08-17

### Fixed
- Corrected the Go module path to `github.com/zavarovkv/hugo-mini/v3`, as required for v3 releases and Hugo theme-catalog builds. Hugo Module users must add the `/v3` suffix; Git submodule installations are unchanged.

## [3.0.1] — 2026-08-17

### Security
- Updated the pinned Mermaid fallback from 11.14.0 to 11.16.1 and refreshed its SRI hash.
- Likely share counters are disabled, preventing automatic requests to third-party social APIs when an article loads. Sharing links still work on click.

### Changed
- Reworded the theme catalog description around concrete, verifiable capabilities.
- Reworked the README into a concise product overview and quick start; detailed configuration, content, customization, Telegram, and deployment guidance now lives in focused documents under `docs/`.
- Language examples and templates use `label`, `.Language.Locale`, and `hugo.Sites` on current Hugo releases, with version-gated fallbacks that preserve the documented Hugo 0.146 minimum.
- Mobile-menu state is exposed through `aria-expanded`, Escape closes the menu and returns focus to its toggle, and the toggle is connected to the navigation with `aria-controls`.
- Menu, heading-anchor, and Telegram-reaction accessibility labels are localized.
- Theme-toggle and code-copy buttons keep their accessible labels synchronized with their current action.
- Caption, Mermaid visibility, and analytics fallback styles moved from inline attributes into the bundled stylesheet.
- Post-only Likely assets now follow `site.Params.mainSections`, matching `single.html` on sites whose post section is not named `blog`.

## [3.0.0] — 2026-08-14

A code review pass: five bugs that could lose or corrupt data, plus the removal
of the last places where the theme assumed a specific site layout.

### Upgrading from 2.x

1. **Extra favicon sizes are now opt-in.** The 192×192 and apple-touch icons were emitted with hardcoded filenames; if you relied on that, add `favicon192` and `appleTouchIcon` to `[params]`. Sites that never had those files were serving two 404s per page and need nothing.
2. **`og:locale` needs a territory.** Set `languageCode = "en-US"` (not `"en"`) per language, or `params.ogLocale = "en_US"`. Without a territory the tag is omitted rather than guessed — previously every non-English language was labelled `ru_RU`.
3. **Check `mainSections` if you have several large sections.** Post lists now follow Hugo's `site.Params.mainSections` instead of a hardcoded `blog`. Hugo defaults it to the top-level section with the most pages, which is what you want on a single-section blog; set it explicitly (`mainSections = ["blog"]`) if another section is larger.

Nothing else changes: front matter, shortcodes, hooks, blocks and i18n keys are untouched.

### Fixed
- `fetch-telegram-reactions.mjs` no longer drops reaction counts on a partial failure. Results were rebuilt from scratch, so if some posts hit 429 and others succeeded, the file was rewritten with only the successful ones and the rest silently lost their counters. Values from the previous run are now carried over for posts that fail — scoped to posts that still exist, so deleted ones do not accumulate forever.
- Same script: a channel that does not exist (or was renamed) made Telegram answer `200` with a widget-less page, which parsed to `{views: null, reactions: []}` and counted as **success** — quietly overwriting every post with empty values. An empty parse is now a failure, so previous values survive and a wholesale outage still leaves the file untouched.
- `og-image.html` used `params.author` as a display-name fallback, but that key is a table (it holds `jobTitle`), so a site without `authorName` rendered `map[jobtitle:…]` into its OG images. This is the same defect fixed for `meta author` in 1.0.2, in the one place it was missed.
- `og:description` and `twitter:description` fell back to nothing while `meta description` fell back to `.Summary`, so any page without an explicit `description` published an empty OG description. All three now resolve from one value.
- `translate.mjs` validates that the model preserved `slug`, `date`, `categories` and the other pass-through front-matter keys. A translated `slug` would silently change the English page's URL; the prompt asked for it, but nothing verified it. The script also has a top-level `.catch` now, so a failure prints a message instead of an unhandled rejection.
- Heading anchors on mobile: `isMobile` was evaluated once at load, so rotating a tablet left the tap-to-reveal behaviour stuck in the previous orientation. It now reads the media query per interaction.
- The recent-posts sidebar is re-measured after web fonts load. Its position derives from `h1`'s offset, which shifts when Inter replaces the fallback font, leaving the sidebar slightly misaligned.
- Removed Hugo's `_internal/schema.html`: it emits `itemprop` attributes that need an enclosing `itemscope`/`itemtype`, which this theme's markup never provided — inert microdata duplicating what JSON-LD already states.

### Changed — BREAKING
- Post lists (listing page, JSON Feed, `llms.txt`, recent-posts sidebar, JSON-LD, and the post-only parts of `single.html`) resolve the content section via `site.Params.mainSections` instead of a hardcoded `"blog"`. A site whose posts lived in `/posts` or `/writing` previously got an empty listing with no error. The new `main-pages.html` partial is the single source of truth for "what counts as a post", so those five consumers cannot disagree.
- `list.html` lists `.RegularPages` — the pages of the section being rendered — instead of always reaching for one specific section, so `/blog`, `/notes` and `/archive` each list their own content.
- Favicon sizes beyond 32×32 are opt-in params (`favicon192`, `appleTouchIcon`); unset params emit nothing.
- `og:locale` is derived from each language's `languageCode`/`params.ogLocale` and omitted when no territory is available, replacing a hardcoded en/ru pair.

### Changed
- `assets/js/main.js` is plain JavaScript again: localized strings arrive through `body[data-i18n]` instead of `{{ i18n }}` calls inside the file. The bundle is no longer run through `ExecuteAsTemplate`, which means it can be linted and formatted, no `{{` in JS syntax can break the build, and **one** bundle serves every language instead of one per language.
- Menu icons resolve as `assets/icons/<name>.svg` resources, so a site can add its own icon without editing the theme; previously the SVG paths were a dict inside `nav.html`. The markup also carries one icon element positioned with CSS `order`, rather than two copies of the same SVG with one hidden.
- `structured_data.html` builds JSON-LD with `dict` + `jsonify` instead of hand-written JSON with conditional commas — one missing comma away from invalid output that no build step would have caught. Breadcrumbs derive from `.CurrentSection` rather than a section-name comparison.
- `recent-posts.html` filters with `where`/`first` instead of walking every regular page on every post.
- Removed dead CSS (`.post-tags`, `.popular-posts*` — the partial went away in 1.0.0) and 10 redundant dark-theme rules that restated their light-theme values verbatim (7 social hover colours, 3 language-toggle colours). Inline `code` background is a token now. 244 → 222 rules; dark-mode overrides 57 → 46.
- `list.html` lost a loop that copied a slice element-by-element into an identical slice, and a second pass over all posts that `where` answers directly.
- `CONTRIBUTING.md` and README document the new params, the icon mechanism and the full token list.

## [2.0.0] — 2026-08-14

### Upgrading from 1.x

Two things to check, both mechanical:

1. **Hugo Extended ≥ 0.146.0 is now required.** Bump the version in your CI (a pin below the minimum fails on the first shortcode with `template for shortcode "…" not found`, not with a version error).
2. **Move any theme overrides from `layouts/partials/` to `layouts/_partials/`**, and if you override `extra_head.html`, rename it to `custom_head.html` — same insertion point, same behaviour. Overrides left in the old location are silently ignored.

Nothing else changes: config params, front matter, shortcodes and i18n keys are all unchanged, and `git mv` preserves history for the moved files.

### Changed — BREAKING
- **Minimum Hugo is now 0.146.0** (was 0.145.0). The layout was migrated to Hugo's current template system, introduced in 0.146.0: templates moved out of `layouts/_default/` to the root of `layouts/` (`baseof.html`, `home.html`, `list.html`, `single.html`, `sitemap.xml`), `layouts/index.html` → `layouts/home.html`, `layouts/_default/index.json` → `layouts/home.json`, and `partials/` / `shortcodes/` / `_default/_markup/` gained the underscore prefix (`_partials/`, `_shortcodes/`, `_markup/`). **Sites that override theme partials must move their overrides from `layouts/partials/` to `layouts/_partials/`.**
- **`extra_head.html` hook removed.** It duplicated `custom_head.html` with no distinct purpose. Sites using it should rename their override to `custom_head.html` — same insertion point, same behaviour.
- `theme.toml`: legacy `min_version` key dropped; `[module.hugoVersion]` in `hugo.toml` is the single source of truth, as the themes gallery documents.

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- `baseof.html` now exposes named blocks for every region — `head`, `header`, `footer`, `scripts` alongside the existing `title` and `main` — so a template can replace one region without copying the whole file. Defaults render the theme's own partials, so existing templates are unaffected.
- `params.mermaidSrc` overrides where Mermaid is loaded from. Default remains the pinned, SRI-guarded jsDelivr URL; pointing it at a local copy gives a build with no third-party requests at all. A custom src is emitted without `integrity`/`crossorigin`, since the pinned hash only matches the pinned file.
- Design tokens for lines and borders — `--color-divider`, `--color-blockquote-border`, `--color-control-border`, `--color-control-border-hover` — with dark-mode counterparts. All colour tokens are now declared in one documented block at the top of `assets/css/main.css` and listed in the README.
- `exampleSite` declares the `JSON` and `LLMS` output formats, so the JSON Feed and `llms.txt` the theme ships templates for are actually exercised by the demo build (and by CI).

### Changed
- `console-art.html` split out of `custom_body.html`. The home-page console art was living inside an extension hook, so any site that replaced `custom_body.html` silently lost it; the hook is now genuinely empty and the art is a theme-owned partial.
- Seven redundant `[data-theme="dark"]` rules removed — they only restated a border colour that is now a token, so the dark palette resolves it directly. Computed styles are unchanged; the minified stylesheet is 261 bytes smaller.
- `theme.toml` metadata trimmed and split along the lines the gallery asks for (`tags` = style, `features` = capabilities), reusing existing vocabulary instead of inventing near-duplicates — see gohugoio/hugoThemesSiteBuilder#699.
- `exampleSite/config.toml` renamed to `exampleSite/hugo.toml`.
- `CONTRIBUTING.md` project-structure section rewritten; it still described `layouts/_partials/style.html` and CSS living inside `custom_head.html`, neither of which has existed since CSS moved to `assets/`.
- README documents the three extension levels (site-wide hooks, template blocks, full partial override), the full design-token table, and states explicitly that the Telegram counter script is the only part of the theme requiring Node.

## [1.0.2] — 2026-07-04

### Fixed
- `images/screenshot.png` and `images/tn.png` retaken at the exact dimensions required by the Hugo themes gallery (1500×1000 and 900×600); previous images were 2850×980 and 900×309.
- `seo_tags.html`: `<meta name="author">` rendered the `[params.author]` TOML table as a Go map string (`map[jobtitle:…]`); now uses `params.authorName` with a `site.Title` fallback. Same fallback fixed in all five JSON-LD author/publisher fields in `structured_data.html`.
- `baseof.html`: `<meta charset>` moved to the very top of `<head>` — inline scripts (theme-init, analytics, KaTeX) could push it past the 1024-byte limit the HTML spec allows for the encoding declaration.
- Duplicate `<meta name="twitter:card">` removed from `og-image.html` (already emitted unconditionally by `seo_tags.html`).
- `structured_data.html`: non-blog pages are no longer typed `BlogPosting` (now `WebPage`), and the JSON-LD `image` field is only asserted when the OG image generator actually runs (base image + fonts present).
- Telegram comments lazy-load: toggling the theme (or a system theme change) before the widget scrolled into view force-loaded it immediately, defeating the IntersectionObserver; theme changes now only rebuild an already-loaded widget.
- `exampleSite`: `disableKinds` now includes `"term"` — category term pages were still being built, each duplicating the full blog listing (the theme's `list.html` always renders the whole `/blog` section).
- `fetch-telegram-reactions.mjs`: when every fetch fails (Telegram outage/blocking), the script now exits non-zero without overwriting the output file instead of silently writing `{}` and wiping all reactions; stale header comments ("no retries", "requires Hugo Extended") corrected.

### Changed
- `home.llms.txt` is now fully data-driven (site params, `menu.main`, `/blog` section) instead of containing a hardcoded author bio; the bio comes from the new per-language `params.llms.about`. Section labels use new i18n keys (`about_author`, `contacts`, `sections`, `website`, `telegram_channel`).
- 404 page is a real themed page (header/footer, localized text via `not_found` / `back_home` i18n keys) instead of an instant meta-refresh/JS redirect to the homepage.
- Language toggle in the footer is only rendered on multilingual sites (previously a single-language site got a dead RU/EN toggle with an empty `href`); its `aria-label` moved to the `switch_language` i18n key.
- Mermaid CDN `<script>` now carries an SRI `integrity` hash (computed from the npm tarball) + `crossorigin`; diagrams re-render on theme toggle instead of keeping the palette they were first drawn with; if the CDN script fails to load, raw diagram source is shown instead of an invisible block.
- `list.html`, `index.json`, `home.llms.txt` no longer crash the build on sites without a `/blog` section (`site.GetPage` result is nil-checked); `list.html` dev comments translated to English.
- "New" listing badge and OG `article:*` meta: badge text moved to the `new_badge` i18n key; `article:published_time`/`modified_time`/`tag`/`section` now use `property=` instead of the nonstandard `name=`.
- `baseof.html` emits an `hreflang="x-default"` alternate link pointing at the default-language version of translated pages.
- Back-to-top gutter link got `href="#"` so it is keyboard-focusable (click handler already prevents the hash navigation).

### Removed
- Committed Hugo resource cache `exampleSite/resources/_gen/` (generated OG images) untracked — it is already gitignored.

## [1.0.1] — 2026-04-19

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- exampleSite build CI (`.github/workflows/test-example-site.yml`) — builds exampleSite on every push and PR via `hugo -s exampleSite --themesDir ../.. --minify`; surfaces as a status badge in the README.
- README badges: Hugo version, GitHub stars, and CI status alongside existing Release and License.
- Emoji glyphs on every feature bullet in README for faster visual scan in the theme gallery.
- Parse-drift warning in `fetch-telegram-reactions.mjs` — when the fetched HTML contains `tgme_widget_message` but both the view and reaction parsers come back empty, a warning is logged so regressions in Telegram's embed shape surface loudly instead of silently zero-ing out all reactions.

### Changed
- `theme.toml`: tighter description focused on "Lighthouse 100 / zero runtime deps"; `tags` expanded 6 → 17 and `features` expanded 7 → 17 for `themes.gohugo.io` discoverability.
- `fetch-telegram-reactions.mjs`: non-429 4xx responses (e.g., 403, 404) now raise `permanent: true` and skip the retry loop — the previous code wasted three backoff attempts on every permanent error.

### Removed
- `layouts/partials/popular-posts.html` — replaced by the recent-posts sidebar in v1.0.0 and already unreferenced by any template.

## [1.0.0] — 2026-04-16

> **Breaking.** `custom_head.html` and `custom_body.html` partials no longer *replace* the theme's CSS/JS — they now *append* after the bundled theme assets, so anything inside them wins the cascade rather than clobbering the theme. See the CSS/JS bundling entry under Changed below.

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- CSS custom properties (`--color-primary`, `--color-accent`, `--color-primary-border`, `--color-accent-border`) for easy color customization
- `copyrightYear` param — footer start year shown as "© YEAR–NOW"
- `telegramCTATitle` and `telegramCTADescription` params to customize Telegram CTA text without editing i18n files
- `socialSharing` param — set to `false` to disable Likely social sharing buttons
- Footer social icons: `params.social.x`, `params.social.youtube`, `params.social.facebook`, `params.social.instagram` — each rendered with brand-colored hover state in light and dark themes
- Plausible Analytics support: `params.plausibleDomain` (+ optional `params.plausibleSrc` for self-hosted) — privacy-friendly, cookieless
- Umami Analytics support: `params.umamiWebsiteId` (+ optional `params.umamiSrc` for self-hosted) — privacy-friendly, cookieless
- Heading anchor links — markdown `##` and `###` headings get a clickable link-chain SVG icon. Desktop: icon sits in the left margin (Telegram blog style), appears on heading hover, aligned to the first line; right-padding bridges the gap between icon and text so hover doesn't flicker. Mobile: icon appears inline after the heading text, faintly visible (`opacity: 0.4`) on touch devices. Click copies the absolute section URL to clipboard with brief feedback. Implemented via `_markup/render-heading.html` render hook + minimal JS (no extra dependencies).
- Pinned posts — `pinned = true` in a post's front matter floats it to the top of its category group on the blog listing. Multiple pinned posts within a category preserve reverse-chronological order between themselves; unpinned posts follow in reverse-chronological order. No visual marker — order is the only signal.
- Inter 500 (Medium) `@font-face` declared in `fonts.html`. Used by content links so they sit between body 300 and bold 600 in weight (previously 600 was the only available link weight). 300/600 stay preloaded; 500 loads on demand.
- `params.consoleYoda = true` — boolean shortcut that prints the bundled Yoda ASCII art (`assets/console-yoda.txt`) in the browser console on the home page, without having to paste 30 lines into your config. The existing `params.consoleArt` (custom art) still works and takes priority when both are set.
- **Telegram reactions block** — surfaces view counts and emoji reactions from the post's linked Telegram channel post into the post meta row next to the date. This is the full feature shipped as one unit:
  - `scripts/fetch-telegram-reactions.mjs` — zero-dependency Node 18+ script that reads Hugo config (`hugo config --format json`), finds `params.telegramChannel` and the default language's content directory, scrapes the public Telegram embed (`https://t.me/<channel>/<id>?embed=1`) for every post with `telegram_post = NNN` in front matter, parses reaction/view counts from the HTML, and writes `data/telegram_reactions.json` at the site root. Handles paid star reactions (`⭐`) and standard emoji reactions; skips premium custom emoji that have no text fallback. Universal — reads config automatically, supports `--channel` / `--content-dir` / `--output` CLI overrides and `TELEGRAM_CHANNEL` env var. Sites using the theme invoke it from their own `package.json`: `"fetch-telegram-reactions": "node themes/hugo-mini/scripts/fetch-telegram-reactions.mjs"`.
  - `layouts/partials/telegram-views.html` — renders an inline `<span class="tg-views">` with a filled eye glyph (Birman-style, two-path + pupil, `fill="currentColor"`) and the view count. Designed to sit next to the post date.
  - `layouts/partials/telegram-reactions.html` — renders an inline `<div class="tg-reactions">` with one `<span class="tg-reaction">` per emoji + count. Right-aligned via the parent flex container.
  - `single.html` wraps the post meta row as a flexbox: `[views + date]` on the left, `[reactions]` on the right, stacking vertically on mobile (`max-width: 768px`).
  - Both partials read from `site.Data.telegram_reactions[<id>]` and render nothing if the data file or entry is missing — safe to build locally without ever running the fetch script.
- **Nav menu icon support** — set `params.icon = "telegram"` on a menu item to show an inline SVG paper plane. Desktop: icon before label with elastic hover animation (`cubic-bezier(0.34, 1.56, 0.64, 1)` + drop-shadow trail). Mobile: icon after label, larger size (20px). Extend the `$paths` dict in `nav.html` to add more icons.
- **Back to top** — Telegram-blog-style left gutter click area. A fixed overlay spans the left margin on wide screens (gutter > 130px); appears when scrolled > 400px with a 0.2s fade. The visible label ("↑ Go up" / "↑ Наверх") occupies a 120px-wide strip with a subtle hover highlight. Clicking anywhere in the gutter scrolls to top. Hidden on narrow viewports where no gutter exists. Created dynamically by JS — no extra markup needed. i18n key: `go_up`.
- **Recent posts sidebar** — `partial "recent-posts.html"` returns a slice of the N most-recent blog posts (excluding the current page and `hidden = true` posts). In `single.html` it renders as `<aside class="recent-sidebar" id="recent-sidebar">`. On desktop with a right gutter ≥ 180px, JS positions the aside absolutely in the gutter (scrolls with page, `position: absolute`). On narrow viewports the block is a static section at the bottom of the article, styled with `ul.blog-posts` for visual consistency with the blog listing. Count controlled by `params.recentSidebarCount` (default: 8, set in `hugo.toml`).
- `params.recentSidebarCount` — theme default param (in `hugo.toml`) controlling how many posts appear in the recent sidebar block.
- i18n keys `recent_posts` added to `i18n/ru.toml` ("Новые статьи") and `i18n/en.toml` ("More articles").
- `scroll-margin-top: 0.75rem` on `h2` and `h3` — gives breathing room between the top of the viewport and a heading after anchor navigation.
- Mobile heading anchors: icon is now `display: none` by default (takes no space), revealed via `.anchor-visible` on the parent heading when the user taps it. Tap on the icon itself copies the URL and scrolls natively (no `preventDefault`); `e.stopPropagation()` prevents the heading-level toggle from interfering.
- `archetypes/blog.md` for content scaffolding (`hugo new blog/my-post.md`)
- Hugo Modules support (`go.mod`)
- `CONTRIBUTING.md`
- `CHANGELOG.md`
- exampleSite: mermaid and shortcodes demo posts

### Changed
- **Theme CSS/JS now bundled, minified, and fingerprinted via Hugo Pipes** instead of inlined per page. Source moved from `partials/style.html`/`fonts.html`/`custom_head.html` (CSS) and `partials/custom_body.html` (JS) to `assets/css/main.css` and `assets/js/main.js`. `baseof.html` runs them through `resources.ExecuteAsTemplate | resources.Minify | resources.Fingerprint "sha256"`, emitting one `<link>` and one `<script defer>` with content-hashed URLs (`/css/main.min.<sha>.css`, `/js/main.<lang>.min.<sha>.js`). Cuts ~33 KB off every HTML page (≈ 68% smaller home, 35% smaller posts), and the assets are cached by the browser across page navigations. JS bundle is per-language because i18n strings are baked in at build time. **BREAKING for theme users:** `custom_head.html` and `custom_body.html` partials no longer "replace all theme CSS/JS" — they now append after the bundled theme assets, so anything in them wins the cascade rather than completely overriding.
- Homepage OG image subtitle now uses `params.description` instead of hardcoded author-specific text
- Content links use Inter Medium 500 instead of Semi-Bold 600 — softer weight contrast against the 300 body text
- Refactor pass for code quality — no behavioural changes:
  - `posts-column.html`: pinned and unpinned posts now share a single `<li>` template via `$pinned | append $unpinned`, eliminating duplication
  - `_markup/render-heading.html`: collapsed if/else into a single `<h{N}>` template with conditional `<a>` insertion
  - `footer.html`: brand social icons rendered from a data-driven `$brands` slice instead of eight near-identical `{{ with }}` blocks
  - `custom_body.html`: copy-button and heading-anchor JS now track per-element timers (no race on rapid double-click) and `.catch()` clipboard rejections; early-exit added when `navigator.clipboard` is unavailable
- Hardcoded grey colors (`#9da2a6`, `#556677`) replaced with CSS custom properties `--color-muted` and `--color-secondary`
- `prefers-reduced-motion` durations changed from `0.01ms` to `0s` for cleaner reduced-motion behavior
- `heading-anchor:focus` no longer removes `outline` — browser default focus indicator preserved for keyboard a11y
- `structured_data.html` JSON conditionals rewritten from `{{ if }}` to `{{ with }}` for robustness — eliminates whitespace-sensitive comma placement
- `single.html`: popular-posts partial call removed; replaced with recent-posts sidebar block.
- Mobile menu: links no longer close the menu on Ctrl/Cmd/Shift+click (allows opening in new tab).
- Back-to-top resize handler: debounced at 150ms (was immediate).
- `a:link, a:active, a:visited` consolidated into a single selector block; redundant dark-theme link color overrides removed (values are already inherited from CSS custom properties).

### Removed
- Telegram CTA block (`tg-cta`) — removed from `single.html` and all associated CSS (~70 lines)
- `params.popularPosts` — curated popular-posts block superseded by the recent-posts sidebar. The `popular-posts.html` partial file itself was kept in this release for back-compat; fully removed in the next version.
- Dead CSS: `.blog-tags`, `.tag-filter`/`.tags-list` (~50 lines of unused styles)
- Dead i18n keys: `tg_cta_title`, `tg_cta_description`, `subscribe`
- Deprecated `word-wrap: break-word` (redundant with `overflow-wrap: break-word`)

### Fixed
- Copy button invisible in light theme — was using white `rgba(255,255,255)` colors meant for dark backgrounds. Now uses dark colors for light theme with `[data-theme="dark"]` overrides for dark theme
- Mobile code blocks: iOS Safari auto-enlarged text in `<pre>` blocks causing inconsistent font sizes. Added `-webkit-text-size-adjust: 100%` to `body` and `.highlight pre`
- `cat_getting-started` key missing from `i18n/ru.toml`
- `theme-toggle` height inconsistency with `lang-toggle` (added `box-sizing: border-box`)
- `consoleArt` was double-escaped — Hugo applies JS context auto-escape inside `<script>` blocks on top of `jsonify`, so the rendered `console.log` printed the literal JSON string (with `\n` and `\"` as visible characters) instead of the formatted ASCII. Added `safeJS` after `jsonify` to mark the output as already-safe-for-JS.
- Nav menu (and any other element outside `<main>` without an explicit `font-weight`) was rendering at Inter Medium 500 instead of Light 300 after the new 500 `@font-face` was added. Reason: such elements inherit the browser default 400, and CSS font matching for 400 prefers the next-higher available face when no exact match exists — so 500 silently won. Fixed by setting `font-weight: 300` explicitly on `body`, removing the dependency on the browser's font-matching algorithm.

## [0.1.0] — 2026-04-01

### Added
- Support a site-owned upright quotation face through `params.fonts.quote` for Markdown, callouts, legacy block quotes and attributed quotations, preserving body-font captions, default-font opt-outs and private file handling.
- Initial public release
- Dark/light mode with system preference detection and localStorage persistence
- Multilingual support (ru, en) with language toggle in footer
- Dynamic OG image generation (1200×630) per page at build time
- Telegram channel CTA and Discussion comments (lazy-loaded, theme-synced)
- KaTeX math formulas (per-page opt-in: `math = true`)
- Mermaid diagrams (per-page opt-in: `mermaid = true`)
- Likely social sharing buttons (Telegram, Twitter, Facebook, VK, LinkedIn)
- SEO: JSON-LD structured data, hreflang, Open Graph, Twitter Cards
- JSON Feed, RSS, llms.txt for AI crawlers
- Responsive layout with mobile overlay menu
- Inter font self-hosted (7 weights, WOFF2)
- Yandex.Metrika analytics (optional, `params.yandexMetrikaId`)
- Console art feature (`params.consoleArt`)

[Unreleased]: https://github.com/zavarovkv/hugo-mini/compare/v4.1.1...HEAD
[4.1.1]: https://github.com/zavarovkv/hugo-mini/compare/v4.1.0...v4.1.1
[4.1.0]: https://github.com/zavarovkv/hugo-mini/compare/v4.0.0...v4.1.0
[4.0.0]: https://github.com/zavarovkv/hugo-mini/compare/v3.5.0...v4.0.0
[3.5.0]: https://github.com/zavarovkv/hugo-mini/compare/v3.4.0...v3.5.0
[3.4.0]: https://github.com/zavarovkv/hugo-mini/compare/v3.3.0...v3.4.0
[3.3.0]: https://github.com/zavarovkv/hugo-mini/compare/v3.2.3...v3.3.0
[3.2.3]: https://github.com/zavarovkv/hugo-mini/compare/v3.2.2...v3.2.3
[3.2.2]: https://github.com/zavarovkv/hugo-mini/compare/v3.2.1...v3.2.2
[3.2.1]: https://github.com/zavarovkv/hugo-mini/compare/v3.2.0...v3.2.1
[3.2.0]: https://github.com/zavarovkv/hugo-mini/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/zavarovkv/hugo-mini/compare/v3.0.2...v3.1.0
[3.0.2]: https://github.com/zavarovkv/hugo-mini/compare/v3.0.1...v3.0.2
[3.0.1]: https://github.com/zavarovkv/hugo-mini/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/zavarovkv/hugo-mini/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/zavarovkv/hugo-mini/compare/v1.0.2...v2.0.0
[1.0.2]: https://github.com/zavarovkv/hugo-mini/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/zavarovkv/hugo-mini/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/zavarovkv/hugo-mini/compare/v0.1.0...v1.0.0
[0.1.0]: https://github.com/zavarovkv/hugo-mini/releases/tag/v0.1.0
