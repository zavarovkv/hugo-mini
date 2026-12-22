import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, symlink, writeFile, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const theme = fileURLToPath(new URL('..', import.meta.url));
test('editorial quotations preserve paragraphs, lists and punctuation in both languages', async t => {
  const root = await mkdtemp(join(tmpdir(), 'mini-quotes-'));
  t.after(() => rm(root, {recursive:true, force:true}));
  await mkdir(join(root, 'themes'));
  await symlink(theme, join(root, 'themes/hugo-mini'), 'dir');
  await writeFile(join(root, 'hugo.toml'), `baseURL="https://example.org/"
theme="hugo-mini"
defaultContentLanguage="en"
disableKinds=["taxonomy","term"]
[params]
editorialQuotes=true
socialSharing=false
[markup.goldmark.renderer]
unsafe=true
[languages.en]
contentDir="content/en"
[languages.ru]
contentDir="content/ru"
`);
  const cases = {
    plain: '> First sentence.\n>\n> Second sentence.',
    marked: '> «Готовая цитата».',
    english: '> “Already quoted.”',
    boldMarked: '> **«Цитата».**',
    italicMarked: '> *“Already quoted.”*',
    nestedMarked: '> ***«Цитата».***',
    linkMarked: '> [«Цитата».](https://other.example/?a=1&b=2)',
    inlineMarked: '> <span title="a > b"><em>«Цитата».</em></span>',
    hangingMarked: '> <span class="beauty-hanging-open">«</span>Цитата».',
    formattedParagraphs: '> **«First paragraph.**\n>\n> *Second paragraph».*',
    inlineCode: '> `«Code»` is unchanged.',
    finalCode: '> Run **`git add .`**',
    afterCode: '> Run `git add .`.',
    question: '> Question?',
    ellipsis: '> Wait...',
    emphasis: '> A **strong ending.**',
    link: '> [A link](https://other.example/?a=1&b=2).',
    list: '> Steps:\n>\n> 1. First\n> 2. Last',
    code: '> ```js\n> const x = "quoted";\n> ```',
    nested: '> Outer\n>\n> > Inner.',
    lead: '<p class="beauty-lead">A thesis.</p>',
    framed: '{{< callout >}}\nA framed thesis.\n{{< /callout >}}',
    framedOff: '{{< callout >}}\nA framed thesis.\n{{< /callout >}}',
    off: '> Unchanged.',
  };
  for (const lang of ['ru','en']) {
    await mkdir(join(root, `content/${lang}/blog`), {recursive:true});
    for (const [name, body] of Object.entries(cases)) {
      await writeFile(join(root, `content/${lang}/blog/${name}.md`), `+++\ntitle="Fixture"\n${['off', 'framedOff'].includes(name) ? 'editorialQuotes=false\n' : ''}+++\n${body}`);
    }
  }
  execFileSync(process.env.HUGO_BIN || 'hugo', ['--source',root,'--panicOnWarning'], {stdio:'pipe'});
  for (const lang of ['ru','en']) {
    const read = async name => {
      // Hugo lowercases generated URLs; Linux paths are case-sensitive.
      const html = await readFile(join(root, `public/${lang === 'en' ? '' : 'ru/'}blog/${name.toLowerCase()}/index.html`),'utf8');
      return html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)[1].replaceAll('&raquo;', '»').replaceAll('&ldquo;', '“').replaceAll('&rdquo;', '”');
    };
    const plain = await read('plain');
    assert.match(plain, /class="beauty-quotation quotation-reading"/);
    assert.equal((plain.match(/beauty-hanging-open/g)||[]).length,1);
    assert.equal((plain.match(/<p>/g)||[]).length,2);
    assert.match(plain, lang === 'ru' ? /Second sentence»\.<\/p>/ : /Second sentence.”<\/p>/);
    assert.equal(((await read('marked')).match(/beauty-hanging-open/g)||[]).length,1);
    assert.equal(((await read('english')).match(/beauty-hanging-open/g)||[]).length,1);
    for (const name of ['boldMarked', 'italicMarked', 'nestedMarked', 'linkMarked', 'inlineMarked', 'hangingMarked', 'formattedParagraphs']) {
      const html = await read(name);
      const text = html.replace(/<[^>]*>/g, '').replaceAll('&laquo;', '«');
      assert.equal((html.match(/beauty-hanging-open/g)||[]).length, 1, name);
      assert.equal((text.match(/[«“]/g)||[]).length, 1, `${name}: preserve one opening mark`);
      assert.equal((text.match(/[»”]/g)||[]).length, 1, `${name}: preserve one closing mark`);
      assert.doesNotMatch(html, /&bdquo;|„/, `${name}: do not invent a nested quotation`);
    }
    assert.match(await read('boldMarked'), /<strong><span class="beauty-hanging-open">/);
    assert.match(await read('italicMarked'), /<em><span class="beauty-hanging-open">/);
    assert.match(await read('nestedMarked'), /<em><strong><span class="beauty-hanging-open">/);
    assert.match(await read('linkMarked'), /href="https:\/\/other.example\/\?a=1&amp;b=2"/);
    assert.match(await read('inlineMarked'), /<span title="a > b"><em><span class="beauty-hanging-open">/);
    assert.match(await read('inlineCode'), /<code>«Code»<\/code>/);
    assert.match(await read('finalCode'), /<code>git add \.<\/code><\/strong>[»”]<\/p>/);
    assert.match(await read('afterCode'), lang === 'ru' ? /<code>git add \.<\/code>»\./ : /<code>git add \.<\/code>\.”/);
    assert.match(await read('question'), lang === 'ru' ? /Question\?»/ : /Question\?”/);
    assert.doesNotMatch(await read('ellipsis'), /\.\.»\./);
    assert.match(await read('emphasis'), /<strong>strong ending/);
    assert.match(await read('emphasis'), lang === 'ru' ? /ending<\/strong>»\./ : /ending\.<\/strong>”/);
    assert.match(await read('link'), /href="https:\/\/other.example\/\?a=1&amp;b=2"/);
    const list = await read('list');
    assert.match(list, /<ol>/);
    assert.equal((list.match(/<li>/g)||[]).length,2);
    assert.equal((list.match(/beauty-hanging-open/g)||[]).length,1);
    assert.doesNotMatch(await read('code'), /beauty-hanging-open/);
    assert.equal(((await read('nested')).match(/beauty-hanging-open/g)||[]).length,1);
    assert.match(await read('lead'), /<p class="beauty-lead">A thesis\.<\/p>/);
    assert.match(await read('framed'), /class="beauty-quotation quotation-reading"/);
    assert.match(await read('framed'), /beauty-hanging-open/);
    assert.doesNotMatch(await read('framed'), /beauty-callout/);
    assert.match(await read('framedOff'), /class="beauty-callout"/);
    assert.doesNotMatch(await read('framedOff'), /beauty-quotation|beauty-hanging-open/);
    assert.doesNotMatch(await read('off'), /beauty-quotation|beauty-hanging-open/);
  }
});
