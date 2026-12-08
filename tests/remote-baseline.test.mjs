import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {load} from 'cheerio';

test('Vue shell preserves the general journal stylesheet', async () => {
  const baseline = await fs.readFile('demo/styles.css', 'utf8');
  assert.equal(await fs.readFile('src/styles/legacy.css', 'utf8'), baseline.replaceAll('./assets/', '/assets/'));
  assert.match(await fs.readFile('src/main.js', 'utf8'), /home-hero\.css/);
});

test('homepage presents the founding year below its headline and emphasizes ICS', async () => {
  const $ = load(await fs.readFile('dist/index.html', 'utf8'));
  const heading = $('h1');
  assert.equal(heading.length, 1);
  assert.equal(heading.text(), 'The First Technical Journal Specialized in Intelligent Control and Systems');
  assert.match($('.feature-journal-introduction').text(), /^Founded in 1995 and hosted by the Chinese Association of Automation,/);
  assert.equal($('.feature-journal-introduction em').text(), 'The International Journal of Intelligent Control and Systems');
  for (const selector of ['.header-lockup .journal-wordmark', '.feature-identity-wordmark']) {
    const marks = $(selector);
    assert.ok(marks.length);
    for (const mark of marks) {
      assert.ok($(mark).is('img'));
      assert.ok($(mark).attr('src').endsWith('/assets/ijics-overlap.png'));
    }
  }
});

test('published stylesheet matches the prerendered wordmark', async () => {
  const $ = load(await fs.readFile('dist/index.html', 'utf8'));
  const file = $('link[rel="stylesheet"]').attr('href').split('/').pop();
  const css = await fs.readFile('dist/assets/' + file, 'utf8');
  const scope = css.match(/img\.journal-wordmark\[(data-v-[\da-f]+)\]/)?.[1];
  assert.ok(scope, 'wordmark sizing rule exists');
  for (const img of $('.journal-wordmark')) {
    assert.ok(Object.hasOwn(img.attribs, scope), 'sizing rule applies before hydration');
  }
});
