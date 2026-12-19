import { expect, test } from '@playwright/test';

test.describe('Portfolio UI and navigation flows', () => {
  test('renders real identity with no dead optional links', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Vien Calderon');
    await expect(page.locator('.brand')).toContainText('vnsannn');
    await expect(page.locator('.status-pill')).toContainText('Still learning');
    await expect(page.getByRole('link', { name: /LinkedIn/i })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Resume/i })).toHaveCount(0);
    await expect(page.locator('.portrait-caption')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Facebook/i })).toHaveAttribute(
      'href',
      'https://www.facebook.com/vnsannn',
    );

    // Desktop Direct Channels show stacked full-width rows with handles
    const ghBox = await page.getByRole('link', { name: /GitHub/i }).boundingBox();
    const fbBox = await page.getByRole('link', { name: /Facebook/i }).boundingBox();
    expect(ghBox).not.toBeNull();
    expect(fbBox).not.toBeNull();
    expect(ghBox!.width).toBeGreaterThan(180);
    expect(fbBox!.y).toBeGreaterThan(ghBox!.y + ghBox!.height);
    await expect(page.locator('.social-tiles .social-handle').nth(0)).toBeVisible();
    await expect(page.locator('.social-tiles .social-handle').nth(0)).toContainText('viennn.');
    await expect(page.locator('.social-tiles .social-handle').nth(1)).toContainText('Vien Calderon II');

    // Option B visitor-facing interactive highlights on homepage project cards
    await expect(page.locator('#projects')).toContainText(
      'Includes interactive browser CLI (5 Java apps)',
    );
    await expect(page.locator('#projects')).toContainText(
      'Includes interactive CLI + sync comparison',
    );

    // Desktop hero copy remains left-aligned
    const heroAlign = await page
      .locator('.hero-copy')
      .evaluate((el) => getComputedStyle(el).textAlign);
    expect(heroAlign).not.toBe('center');

    // Colored SVG icons inside all 15 stack matrix badges with uniform 1px border
    await expect(page.locator('#journey .stack-tags li svg')).toHaveCount(15);
    const borderLeftWidth = await page
      .locator('#journey .stack-tags li')
      .first()
      .evaluate((el) => getComputedStyle(el).borderLeftWidth);
    expect(borderLeftWidth).toBe('1px');

    // Tech icons appear only on Languages/Web & Styling/Tools pills, never concept tags
    await expect(
      page.locator('#projects .tag-pill', { hasText: /^\s*Java\s*$/ }).locator('svg[data-icon-mode="brand"]'),
    ).toHaveCount(1);
    await expect(
      page.locator('#projects .tag-pill', { hasText: /^\s*Python\s*$/ }).locator('svg[data-icon-mode="brand"]'),
    ).toHaveCount(1);
    for (const concept of ['OOP', 'CLI', 'Input Validation', 'multiprocessing', 'threading', 'OS Concepts']) {
      const pill = page.locator('#projects .tag-pill', {
        hasText: new RegExp(`^\\s*${concept}\\s*$`),
      });
      await expect(pill).toHaveCount(1);
      await expect(pill.locator('svg')).toHaveCount(0);
    }
    await expect(
      page.locator('#writing .tag-pill', { hasText: /^\s*python\s*$/i }).locator('svg[data-icon-mode="brand"]'),
    ).toHaveCount(1);
    await expect(
      page.locator('#writing .tag-pill', { hasText: /^\s*html\s*$/i }).first().locator('svg[data-icon-mode="brand"]'),
    ).toHaveCount(1);
    await expect(
      page.locator('#writing .tag-pill', { hasText: /^\s*css\s*$/i }).first().locator('svg[data-icon-mode="brand"]'),
    ).toHaveCount(1);
    for (const concept of ['os', 'concurrency', 'forms', 'accessibility']) {
      const pill = page.locator('#writing .tag-pill', {
        hasText: new RegExp(`^\\s*${concept}\\s*$`),
      });
      await expect(pill).toHaveCount(1);
      await expect(pill.locator('svg')).toHaveCount(0);
    }
    // Mobile floating back-to-top FAB is hidden on desktop
    await expect(page.locator('#mobile-back-to-top')).toBeHidden();
    await expect(page.locator('.site-footer .back-to-top')).toBeVisible();

    const portrait = page.locator('img[src="/images/vien-portrait.jpg"]');
    await expect(portrait).toBeVisible();
    const naturalWidth = await portrait.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    // Portrait blob sits to the left of hero copy on desktop
    const portraitBox = await page.locator('.portrait-blob-wrap').boundingBox();
    const copyBox = await page.locator('.hero-copy').boundingBox();
    expect(portraitBox).not.toBeNull();
    expect(copyBox).not.toBeNull();
    expect(portraitBox!.x).toBeLessThan(copyBox!.x);

    const blobRadius = await page
      .locator('.portrait-blob')
      .evaluate((el) => getComputedStyle(el).borderRadius);
    expect(blobRadius).not.toBe('0px');

    await expect(page.locator('section.surface-hero')).toHaveCount(1);
    await expect(page.locator('section.surface-projects')).toHaveCount(1);
    await expect(page.locator('section.surface-journey')).toHaveCount(1);
    await expect(page.locator('section.surface-notes')).toHaveCount(1);
    await expect(page.locator('section.surface-contact')).toHaveCount(1);

    // Watermark numerals alternate top-right / top-left / top-right / top-left
    await expect(page.locator('#journey .section-watermark')).toHaveClass(/watermark-left/);
    await expect(page.locator('#contact .section-watermark')).toHaveClass(/watermark-left/);
    const journeyTop = await page
      .locator('#journey .section-watermark')
      .evaluate((el) => getComputedStyle(el).top);
    expect(journeyTop).toBe('28px');

    // Single-line hero greeting and Claude terracotta accent check
    const heroCheck = await page.evaluate(() => {
      const name = document.querySelector('.hero-name');
      const subline = document.querySelector('.hero-subline');
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase();
      return {
        nameText: name?.textContent?.trim() ?? '',
        nameSize: name ? parseFloat(getComputedStyle(name).fontSize) : 0,
        nameHeight: name ? name.getBoundingClientRect().height : 0,
        sublineSize: subline ? parseFloat(getComputedStyle(subline).fontSize) : 0,
        accent,
      };
    });
    expect(heroCheck.nameText).toBe('Hi, I am Vien Calderon.');
    expect(heroCheck.nameSize).toBeGreaterThan(heroCheck.sublineSize);
    expect(heroCheck.nameHeight).toBeLessThanOrEqual(heroCheck.nameSize * 1.6);
    expect(heroCheck.accent).toBe('#d97757');

    // Live Bulacan clock check
    await expect(page.locator('#bulacan-clock')).toContainText('PHT');

    // Full-screen section height check (including Contact)
    const projBox = await page.locator('section.surface-projects').boundingBox();
    const contactBox = await page.locator('section.surface-contact').boundingBox();
    const vp = page.viewportSize();
    expect(projBox).not.toBeNull();
    expect(contactBox).not.toBeNull();
    expect(vp).not.toBeNull();
    expect(projBox!.height).toBeGreaterThanOrEqual(vp!.height - 75);
    expect(contactBox!.height).toBeGreaterThanOrEqual(vp!.height - 75);
  });

  test('toggles dark and light theme and persists across reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('filters project cards by category', async ({ page }) => {
    await page.goto('/');
    const visibleCards = page.locator('.project-card:visible');
    await expect(visibleCards).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Web' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Systems' }).click();
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('OS Concurrency & Scheduling Lab');
    await page.getByRole('button', { name: 'Java OOP' }).click();
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('OOP Mini Systems');
    await page.getByRole('button', { name: 'All' }).click();
    await expect(visibleCards).toHaveCount(2);
  });

  test('keeps homepage cards clean and supports arrow/theme shortcuts safely', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.project-card .terminal-preview')).toHaveCount(0);

    // ArrowRight moves from hero to #projects without leaving a hash in URL
    await page.keyboard.press('ArrowRight');
    await expect
      .poll(
        async () =>
          page.evaluate(() => ({
            hash: window.location.hash,
            nearTop:
              Math.abs(document.getElementById('projects')?.getBoundingClientRect().top ?? 9999) <
              260,
          })),
        { timeout: 5000 },
      )
      .toEqual({ hash: '', nearTop: true });

    // Same-page nav link scrolls to #writing and keeps URL hash clean
    await page.locator('.nav-links a[href="/#writing"]').click();
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.location.hash)).toBe('');

    // Pressing 't' toggles theme outside inputs
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.keyboard.press('t');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.keyboard.press('t');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Typing 't' inside form input must NOT toggle theme
    await page.fill('#contact-name', 'test');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('runs Java mini-system CLI terminal with file dropdown', async ({ page }) => {
    await page.goto('/projects/oop-mini-systems');
    await expect(page.locator('.case-sidebar')).toContainText('Interactive');
    await expect(page.locator('.case-sidebar')).toContainText(
      'Includes interactive browser CLI (5 Java apps)',
    );
    await expect(page.locator('.toc-list')).toContainText('Try It Yourself');
    await expect(page.locator('#term-source-link')).toHaveAttribute(
      'href',
      'https://github.com/vnsannn/mini-system/blob/main/BankingSystem.java',
    );

    await page.click('#term-clear-btn');
    await expect(page.locator('#term-output')).toContainText(
      'Select a file and click "Run" to start the interactive terminal session.',
    );

    await page.click('#term-run-btn');
    for (const entry of ['1', 'Vien', '1001', '1234', '500']) {
      await page.fill('#term-input', entry);
      await page.press('#term-input', 'Enter');
    }
    await expect(page.locator('#term-output')).toContainText('Account opened for Vien');

    // Clear while running preserves active session and input footer
    await page.click('#term-clear-btn');
    await expect(page.locator('#term-output')).toContainText('Still running:');
    await expect(page.locator('#term-input-form')).toBeVisible();

    // Switch dropdown to QuizApplication.java and answer all 5 correctly
    await page.selectOption('#term-file-select', 'quiz');
    await expect(page.locator('#term-source-link')).toHaveAttribute(
      'href',
      'https://github.com/vnsannn/mini-system/blob/main/QuizApplication.java',
    );
    await page.click('#term-run-btn');
    for (const entry of ['Vien', '2025-001', 'A', 'B', 'C', 'D', 'C']) {
      await page.fill('#term-input', entry);
      await page.press('#term-input', 'Enter');
    }
    await expect(page.locator('#term-output')).toContainText('Score: 5 / 5');
  });

  test('renders static sync comparison and runs Python lab7 terminal', async ({ page }) => {
    await page.goto('/projects/os-concurrency-lab');
    await expect(page.locator('.prose-content')).toContainText('Synchronization Comparison');
    await expect(page.locator('.prose-content table')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Verification' })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Discovery' })).toBeVisible();
    const termWrap = await page
      .locator('#term-output')
      .evaluate((el) => getComputedStyle(el).whiteSpace);
    expect(termWrap).toBe('pre-wrap');

    // Run main.py with bonus prompt = y
    await page.click('#term-run-btn');
    await expect(page.locator('#term-output')).toContainText('Activity 4');
    await page.fill('#term-input', 'y');
    await page.press('#term-input', 'Enter');
    await expect(page.locator('#term-output')).toContainText('Average waiting time: 12.0');

    // Switch dropdown to activity6.py and pass custom quantum 5
    await page.selectOption('#term-file-select', 'activity6');
    await page.click('#term-run-btn');
    await page.fill('#term-input', '5');
    await page.press('#term-input', 'Enter');
    await expect(page.locator('#term-output')).toContainText('Average waiting time: 10.0');
  });

  test('updates header scroll progress bar on scroll', async ({ page }) => {
    await page.goto('/');
    const before = await page
      .locator('#scroll-progress')
      .evaluate((el) => getComputedStyle(el).transform);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(150);
    const after = await page
      .locator('#scroll-progress')
      .evaluate((el) => getComputedStyle(el).transform);
    expect(after).not.toBe(before);
  });

  test('opens hybrid case study, centered MDX note, and returns to scrollable homepage', async ({
    page,
  }) => {
    await page.goto('/projects/oop-mini-systems');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('OOP Mini Systems');
    await expect(page.locator('.case-sidebar')).toBeVisible();
    await expect(page.locator('.case-sidebar').getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/vnsannn/mini-system',
    );
    await expect(page.locator('.toc-list a').first()).toBeVisible();

    await page.goto('/#writing');
    await page.locator('#writing .post-action').first().click();
    await expect(page).toHaveURL(/\/blog\//);
    const readerBox = await page.locator('.reading-container').first().boundingBox();
    expect(readerBox).not.toBeNull();
    expect(readerBox!.width).toBeLessThanOrEqual(780);
    await expect(page.locator('.prose-content pre').first()).toBeVisible();

    await page.getByRole('link', { name: 'Back to Notes' }).click();
    await expect.poll(async () => new URL(page.url()).pathname).toBe('/');
    await expect.poll(async () => new URL(page.url()).hash).toBe('');
    const writingTop = await page.evaluate(
      () => Math.abs(document.getElementById('writing')?.getBoundingClientRect().top ?? 9999),
    );
    expect(writingTop).toBeLessThan(350);
    const scrollable = await page.evaluate(
      () => document.documentElement.scrollHeight > window.innerHeight,
    );
    expect(scrollable).toBe(true);

    // Blog note for OS concurrency lab uses Discovery heading
    await page.goto('/blog/busy-waiting-vs-semaphores-python');
    await expect(page.getByRole('heading', { name: 'Discovery' })).toBeVisible();
  });

  test('validates contact form inline and submits cleanly to /api/contact', async ({ page }) => {
    await page.goto('/#contact');
    await page.getByRole('button', { name: 'Send Message' }).click();
    await expect(page.locator('#error-summary')).toBeVisible();
    await expect(page.locator('#name-error')).not.toBeEmpty();

    await page.fill('#contact-name', 'Vien Reviewer');
    await page.fill('#contact-email', 'reviewer@example.com');
    await page.fill('#contact-message', 'Testing the full contact submission flow end to end.');
    await page.getByRole('button', { name: 'Send Message' }).click();

    await expect(page.locator('#form-success')).toBeVisible();
    await expect(page.locator('#form-success-detail')).toContainText('Vien Reviewer');
  });

  test('has no mobile terminal overflow at 375px and resets scrollspy at top', async ({
    page,
    request,
  }) => {
    const faviconRes = await request.get('/favicon.svg');
    expect(faviconRes.status()).toBe(200);

    // Scrollspy clears active link when scrolled back to hero top
    await page.goto('/');
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await expect(page.locator('.nav-links a[data-nav-section="projects"]')).toHaveClass(
      /is-active/,
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await expect(page.locator('.nav-links a[data-nav-section="projects"]')).not.toHaveClass(
      /is-active/,
    );

    // Mobile 375x812: overlay hamburger menu must not shift content or progress bar
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.locator('.status-pill')).toBeHidden();
    await expect(page.locator('.meta-status-mobile')).toBeVisible();
    await expect(page.locator('.meta-status-mobile')).toContainText('Still learning');
    const mobileHeroAlign = await page
      .locator('.hero-copy')
      .evaluate((el) => getComputedStyle(el).textAlign);
    const mobileCtaJustify = await page
      .locator('.hero-ctas')
      .evaluate((el) => getComputedStyle(el).justifyContent);
    expect(mobileHeroAlign).toBe('center');
    expect(mobileCtaJustify).toBe('center');

    // Mobile Direct Channels show centered side-by-side square box tiles without handles
    const mobileSocialJustify = await page
      .locator('.social-tiles')
      .evaluate((el) => getComputedStyle(el).justifyContent);
    expect(mobileSocialJustify).toBe('center');
    const mGhBox = await page.getByRole('link', { name: /GitHub/i }).boundingBox();
    const mFbBox = await page.getByRole('link', { name: /Facebook/i }).boundingBox();
    expect(mGhBox).not.toBeNull();
    expect(mFbBox).not.toBeNull();
    expect(mGhBox!.width).toBeLessThanOrEqual(100);
    expect(mGhBox!.height).toBeGreaterThanOrEqual(64);
    expect(Math.abs(mGhBox!.y - mFbBox!.y)).toBeLessThan(2);
    expect(mFbBox!.x).toBeGreaterThan(mGhBox!.x + mGhBox!.width);
    await expect(page.locator('.social-tiles .social-handle').first()).toBeHidden();
    const headerBefore = await page.locator('.site-header').boundingBox();
    const mainBefore = await page.locator('main').boundingBox();
    const progBefore = await page.locator('#scroll-progress').boundingBox();
    await page.click('#menu-toggle');
    await expect(page.locator('#mobile-nav')).toHaveClass(/is-open/);
    await expect(page.locator('#icon-close')).toBeVisible();
    const headerAfter = await page.locator('.site-header').boundingBox();
    const mainAfter = await page.locator('main').boundingBox();
    const progAfter = await page.locator('#scroll-progress').boundingBox();
    expect(headerAfter!.height).toBeCloseTo(headerBefore!.height, 0);
    expect(mainAfter!.y).toBeCloseTo(mainBefore!.y, 0);
    expect(progAfter!.y).toBeCloseTo(progBefore!.y, 0);
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-nav')).not.toHaveClass(/is-open/);

    // Mobile inline footer Back to Top hidden; circular FAB reveals only at bottom
    await expect(page.locator('.site-footer .back-to-top')).toBeHidden();
    await expect(page.locator('#mobile-back-to-top')).not.toHaveClass(/is-visible/);
    const fabRadius = await page
      .locator('#mobile-back-to-top')
      .evaluate((el) => getComputedStyle(el).borderRadius);
    expect(fabRadius).toBe('50%');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(200);
    await expect(page.locator('#mobile-back-to-top')).toHaveClass(/is-visible/);
    await page.evaluate(() => window.scrollTo(0, 0));

    // Mobile 375x812 case study order, collapsed TOC, touch targets, and terminal running state
    await page.goto('/projects/oop-mini-systems');
    const hdrBox = await page.locator('.detail-header').boundingBox();
    const sideBox = await page.locator('.case-sidebar').boundingBox();
    const proseBox = await page.locator('.prose-content').boundingBox();
    expect(sideBox!.y).toBeGreaterThan(hdrBox!.y);
    expect(sideBox!.y).toBeLessThan(proseBox!.y);
    const tocOpen = await page.locator('#toc-details').evaluate((el: HTMLDetailsElement) => el.open);
    expect(tocOpen).toBe(false);

    const runBox = await page.locator('#term-run-btn').boundingBox();
    expect(runBox!.height).toBeGreaterThanOrEqual(42);

    await page.click('#term-run-btn');
    await expect(page.locator('#term-input-form')).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

    const enterBtnBox = await page
      .locator('#term-input-form button[type="submit"]')
      .boundingBox();
    expect(enterBtnBox).not.toBeNull();
    expect(enterBtnBox!.height).toBeGreaterThanOrEqual(42);
    expect(enterBtnBox!.x + enterBtnBox!.width).toBeLessThanOrEqual(375);

    // Mobile OS lab shows concise non-truncated filename in terminal status bar
    await page.goto('/projects/os-concurrency-lab');
    await expect(page.locator('.cmd-short')).toBeVisible();
    await expect(page.locator('.cmd-short')).toContainText('main.py');
    const labOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(labOverflow.scrollWidth).toBeLessThanOrEqual(labOverflow.innerWidth);
  });

  test('shows centered square social tiles on tablet (768px)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await page.locator('#contact .social-tiles').scrollIntoViewIfNeeded();
    const tabMetrics = await page.evaluate(() => {
      const list = document.querySelector('#contact .social-tiles');
      const gh = document.querySelector('#contact a[aria-label*="GitHub"]');
      const fb = document.querySelector('#contact a[aria-label*="Facebook"]');
      return {
        justify: list ? getComputedStyle(list).justifyContent : '',
        gh: gh ? gh.getBoundingClientRect().toJSON() : null,
        fb: fb ? fb.getBoundingClientRect().toJSON() : null,
      };
    });
    expect(tabMetrics.justify).toBe('center');
    expect(tabMetrics.gh).not.toBeNull();
    expect(tabMetrics.fb).not.toBeNull();
    expect(tabMetrics.gh.width).toBeLessThanOrEqual(100);
    expect(tabMetrics.gh.height).toBeGreaterThanOrEqual(64);
    expect(Math.abs(tabMetrics.gh.y - tabMetrics.fb.y)).toBeLessThan(2);
    expect(tabMetrics.fb.x).toBeGreaterThan(tabMetrics.gh.x + tabMetrics.gh.width);
  });

  test('aligns responsive buttons and terminal toolbar cleanly on mobile (375px)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const metrics = await page.evaluate(() => {
      const filterGroup = document.querySelector('.filter-group');
      const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
      const readNote = document.querySelector('#writing .post-action');
      const allNotes = document.querySelector('#writing .section-header > .btn-secondary');
      const copyBtn = document.querySelector('#copy-email-btn');
      const submitBtn = document.querySelector('#contact-submit');
      return {
        groupWidth: filterGroup ? filterGroup.getBoundingClientRect().width : 0,
        pillWidths: filterPills.map((el) => el.getBoundingClientRect().width),
        readNoteWidth: readNote ? readNote.getBoundingClientRect().width : 0,
        allNotesWidth: allNotes ? allNotes.getBoundingClientRect().width : 0,
        copyWidth: copyBtn ? copyBtn.getBoundingClientRect().width : 0,
        submitWidth: submitBtn ? submitBtn.getBoundingClientRect().width : 0,
      };
    });
    expect(metrics.groupWidth).toBeGreaterThan(300);
    expect(metrics.pillWidths.reduce((a, b) => a + b, 0)).toBeGreaterThan(metrics.groupWidth - 24);
    expect(metrics.readNoteWidth).toBeGreaterThan(260);
    expect(metrics.allNotesWidth).toBeGreaterThan(300);
    expect(metrics.copyWidth).toBeGreaterThan(240);
    expect(metrics.submitWidth).toBeGreaterThan(260);

    await page.goto('/projects/oop-mini-systems');
    const termMetrics = await page.evaluate(() => {
      const actions = document.querySelector('.toolbar-actions');
      const run = document.querySelector('#term-run-btn');
      const stop = document.querySelector('#term-stop-btn');
      const clear = document.querySelector('#term-clear-btn');
      return {
        overflow: document.documentElement.scrollWidth <= window.innerWidth,
        actionsWidth: actions ? actions.getBoundingClientRect().width : 0,
        run: run ? run.getBoundingClientRect().toJSON() : null,
        stop: stop ? stop.getBoundingClientRect().toJSON() : null,
        clear: clear ? clear.getBoundingClientRect().toJSON() : null,
      };
    });
    expect(termMetrics.overflow).toBe(true);
    expect(Math.abs(termMetrics.run.y - termMetrics.stop.y)).toBeLessThan(2);
    expect(Math.abs(termMetrics.stop.y - termMetrics.clear.y)).toBeLessThan(2);
    expect(termMetrics.run.width + termMetrics.stop.width + termMetrics.clear.width).toBeGreaterThan(
      termMetrics.actionsWidth - 24,
    );
  });

  test('passes audit fixes: light Shiki contrast, opaque mobile nav, hash reveal, OG meta, and 404', async ({
    page,
  }) => {
    await page.goto('/#contact');
    await expect.poll(async () => page.evaluate(() => window.location.hash)).toBe('');
    const contactReveals = page.locator('#contact .reveal');
    const revealCount = await contactReveals.count();
    expect(revealCount).toBeGreaterThan(0);
    for (let i = 0; i < revealCount; i++) {
      await expect(contactReveals.nth(i)).toHaveClass(/is-visible/);
    }

    // Real loading states resolved cleanly once hydrated
    await expect(page.locator('#bulacan-clock')).not.toHaveClass(/clock-skeleton/);
    await expect(page.locator('#bulacan-clock')).toContainText('PHT');
    await expect(page.locator('#hero-portrait-blob')).not.toHaveClass(/is-loading/);
    await expect(page.locator('#route-loader')).toHaveCount(1);
    await expect(page.locator('#contact-submit .btn-spinner')).toBeHidden();

    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
    await expect(page.locator('.skip-link')).toHaveAttribute('href', '#main-content');

    // Opaque mobile nav drawer
    await page.setViewportSize({ width: 375, height: 812 });
    await page.click('#menu-toggle');
    const navBg = await page
      .locator('#mobile-nav')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(navBg.startsWith('rgb(')).toBe(true);
    await page.keyboard.press('Escape');

    // Light-mode Shiki code block tokens use dark readable foreground text
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/projects/os-concurrency-lab');
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'light');
    });
    const tokenBrightness = await page.evaluate(() => {
      const span = document.querySelector('.prose-content pre.astro-code span');
      if (!span) return 255;
      const match = getComputedStyle(span).color.match(/\d+/g);
      if (!match || match.length < 3) return 255;
      return (Number(match[0]) + Number(match[1]) + Number(match[2])) / 3;
    });
    expect(tokenBrightness).toBeLessThan(140);

    // Custom 404 page
    const res = await page.goto('/nonexistent-route-check');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Page Not Found');
    await expect(page.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });
});
