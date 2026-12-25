import { test, expect } from '@playwright/test';
import { layoutContracts } from './contracts.mjs';
layoutContracts(test, expect);

test('the mobile title starts at the header edge or beside the avatar or logo', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/blog/');
  await page.evaluate(() => document.fonts.ready);
  const header = page.locator('.header-container');
  const title = header.locator('.title-text');
  const left = (await header.boundingBox()).x;
  const gap = await header.evaluate(el => parseFloat(getComputedStyle(el).columnGap));
  expect((await title.boundingBox()).x).toBeCloseTo(left, 0);
  for (const className of ['title-avatar-container', 'title-logo-container']) {
    await title.evaluate((el, name) => {
      const mark = document.createElement('span');
      mark.className = name;
      el.before(mark);
    }, className);
    const mark = header.locator('.' + className);
    const box = await mark.boundingBox();
    expect(box.x).toBeCloseTo(left, 0);
    expect((await title.boundingBox()).x).toBeCloseTo(box.x + box.width + gap, 0);
    await mark.evaluate(el => el.remove());
  }
});

test('404 links underline only the localized label and use a decorative forward arrow', async ({ page }) => {
  for (const [home, label] of [['/', 'Go to the homepage'], ['/ru/', 'На главную']]) {
    await page.goto(home + '404.html');
    const link = page.locator('.not-found-content').getByRole('link', { name: label, exact: true });
    await expect(link).toHaveAttribute('href', home);
    await expect(link).toHaveCSS('text-decoration-line', 'none');
    await expect(link.locator('.beauty-link-label')).toHaveCSS('text-decoration-line', 'underline');
    const arrow = link.locator('.beauty-link-icon svg');
    await expect(arrow).toBeVisible();
    await expect(arrow).toHaveAttribute('aria-hidden', 'true');
    await expect(arrow.locator('path')).not.toHaveAttribute('transform');
  }
});

test('archive navigation, headings and reading type follow the browser font preference', async ({ page, browserName }) => {
  // Chromium also lets us change the browser preference used by rem media queries.
  const client = browserName === 'chromium' ? await page.context().newCDPSession(page) : null;
  for (const fontSize of client ? [16, 20] : [16]) {
    if (client) await client.send('Page.setFontSizes', { fontSizes: { standard: fontSize } });
    const breakpoint = 48 * fontSize;
    await page.setViewportSize({ width: breakpoint, height: 900 });
    await page.goto('/blog/');
    const categories = page.locator('.posts-group-title');
    expect(await categories.count()).toBeGreaterThan(0);
    expect(await categories.evaluateAll(nodes => nodes.every(node => node.tagName === 'H2'))).toBe(true);
    await expect(categories.getByRole('link')).toHaveCount(0);
    await expect(categories.first()).toHaveCSS('letter-spacing', 'normal');
    const menu = page.locator('.mobile-menu-toggle');
    const navigation = page.locator('#main-navigation');
    await expect(menu).toBeVisible();
    await expect(navigation).toHaveJSProperty('inert', true);
    await expect(page.locator('.posts-columns')).toHaveCSS('display', 'flow-root');
    await expect(page.locator('main h1')).toHaveCSS('font-size', `${2 * fontSize}px`);
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.setViewportSize({ width: breakpoint + 1, height: 900 });
    await expect(menu).toBeHidden();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(navigation).toHaveJSProperty('inert', false);
    await expect(page.locator('.posts-columns')).toHaveCSS('display', 'flex');
    await expect(page.locator('main h1')).toHaveCSS('font-size', `${2.75 * fontSize}px`);
  }
});

test('New wraps with the final word when only the title fits', async ({ page }) => {
  await page.goto('/blog/');
  await page.evaluate(() => document.fonts.ready);
  const badge = page.locator('.blog-posts .badge-new').first();
  await expect(badge).toBeVisible();
  const result = await badge.evaluate(mark => {
    const item = mark.closest('li');
    const link = item.querySelector('a');
    link.textContent = 'A multilingual Hugo blog';
    item.style.width = 'max-content';
    item.style.width = Math.ceil(link.getBoundingClientRect().width) + 2 + 'px';
    const lines = [...link.getClientRects()];
    const label = mark.getBoundingClientRect();
    return { wrapped: lines.length > 1, together: label.top < lines.at(-1).bottom && label.bottom > lines.at(-1).top };
  });
  expect(result).toEqual({ wrapped: true, together: true });
});
