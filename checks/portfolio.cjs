const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const origin = process.argv[2] || 'http://127.0.0.1:4173/ai-career-atlas/';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const shared = [];
    for (const width of [375, 1280]) {
      for (const layout of ['a', 'b']) {
        const page = await browser.newPage({ viewport: {width, height: 850} });
        const start = new URL('portfolio-' + layout + '.html', origin).href;
        assert.equal((await page.goto(start)).status(), 200);
        await page.locator('.pf-main').waitFor();
        if (layout === 'a' && width === 1280 && process.env.PORTFOLIO_SCREENSHOT_DIR) {
          await page.screenshot({ path: path.join(process.env.PORTFOLIO_SCREENSHOT_DIR, 'portfolio-demo.png'), animations: 'disabled' });
        }
        assert.equal(await page.locator('.pf-main h1').innerText(), 'Seaf Elsayed');
        assert.equal(await page.locator('.pf-project').count(), 3);
        assert.equal(await page.locator('.pf-target').innerText(), 'Target role: Information systems intern');
        assert.equal(await page.locator('.pf-card > h4:first-of-type').filter({hasText:'Seaf’s contribution'}).count(), 3);
        assert.match(await page.locator('#group .pf-status').innerText(), /Group work in progress/);
        assert.match(await page.locator('#tshirt .pf-status').innerText(), /Checkout A\/B published/);
        assert.equal(await page.locator('.pf-sections > section').first().getAttribute('class'), layout === 'a' ? 'pf-work' : 'pf-professional');
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        const targets = await page.locator('.pf-sections a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')).sort());
        shared.push(targets);
        for (const href of targets.filter(href => href.startsWith('#'))) assert.equal(await page.locator(href).count(), 1);
        for (const href of new Set(await page.locator('.pf a[href^="/"]').evaluateAll(nodes => nodes.map(n => n.href)))) {
          assert.equal((await page.request.get(href)).status(), 200, href);
        }
        const tabOrder = [];
        for (let step = 0; step < 36; step++) {
          await page.keyboard.press('Tab');
          const focus = await page.evaluate(() => {
            const a = document.activeElement;
            return [a.textContent.trim(), getComputedStyle(a).outlineStyle, a.matches('.pf a')];
          });
          if (!focus[2] || tabOrder.includes(focus[0])) break;
          tabOrder.push(focus[0]);
          assert.notEqual(focus[1], 'none', focus[0]);
        }
        for (const label of ['Skip to portfolio content','Common Canvas T-shirt storefront','Common Canvas group business','Read résumé draft','LinkedIn profile','GitHub profile','T-shirt repository','Group project repository (shared with T-shirt)','Group code and research source','Portfolio repository','Improve record']) assert.ok(tabOrder.includes(label), label);
        await page.goto(start);
        const y = await page.locator('.pf-sections > section').evaluateAll(nodes => nodes.map(n => Math.round(n.getBoundingClientRect().top)));
        await page.keyboard.press('Tab');
        await page.keyboard.press('Enter');
        await page.waitForURL(url => url.hash === '#main');
        for (const [label, id] of [['Common Canvas T-shirt storefront', 'tshirt'], ['Common Canvas group business', 'group']]) {
          await page.getByRole('link', {name: label, exact: true}).focus();
          await page.keyboard.press('Enter');
          await page.waitForURL(url => url.hash === '#' + id);
          await page.locator('#' + id).getByRole('heading', {name: 'Seaf’s contribution'}).waitFor();
        }
        await page.getByRole('link',{name:'Read résumé draft',exact:true}).focus();
        await page.keyboard.press('Enter');
        await page.waitForURL('**/resume.html');
        await page.getByRole('heading',{name:'Shift Supervisor · Starbucks'}).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        console.log(layout.toUpperCase(), width, 'first/second section top', y.join('/'), 'px · keyboard, focus, links and résumé passed');
        await page.close();
      }
    }
    for (const targets of shared) assert.deepEqual(targets, shared[0]);
    console.log('Shared project/profile/content destinations passed');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
