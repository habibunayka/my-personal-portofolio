import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { createServer } from 'vite';

let server;
let browser;

before(async () => {
  server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' });
  await server.listen();
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

test('Tab skips the closed mobile menu and Escape restores focus to its toggle', async t => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(server.resolvedUrls.local[0]);
  const toggle = page.getByRole('button', { name: 'Open navigation menu' });
  const nav = page.getByRole('navigation');
  await toggle.focus();
  await page.keyboard.press('Tab');
  assert.equal(await nav.evaluate(el => el.contains(document.activeElement)), false);

  await toggle.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await nav.getByRole('link', { name: 'Home' }).evaluate(el => el === document.activeElement), true);
  await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await toggle.evaluate(el => el === document.activeElement), true);

  await page.setViewportSize({ width: 1280, height: 900 });
  await nav.getByRole('link', { name: 'Projects' }).focus();
  assert.equal(await nav.getByRole('link', { name: 'Projects' }).evaluate(el => el === document.activeElement), true);
});

test('the navigation opens Projects and Escape returns focus to the project card', async t => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  t.after(() => page.close());
  await page.goto(server.resolvedUrls.local[0]);
  await page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true }).click();
  await page.waitForFunction(() => location.hash === '#projects' && document.activeElement?.id === 'projects');

  const opener = page.getByRole('button', { name: 'Show details for RPLint' });
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'RPLint' });
  await dialog.waitFor();
  assert.equal(await dialog.getByRole('button', { name: 'Close project details' }).evaluate(el => el === document.activeElement), true);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'detached' });
  assert.equal(await opener.evaluate(el => el === document.activeElement), true);
});
