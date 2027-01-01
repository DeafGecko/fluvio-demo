import { expect, test } from '@playwright/test';

// The mockup shrinks with the window. The app inside must still be laid out at a real phone width,
// or purchase names get squeezed until they wrap letter by letter.
const windows = [
  { width: 1375, height: 809 },
  { width: 1280, height: 640 },
  { width: 1600, height: 1000 },
  { width: 390, height: 844 },
];

for (const size of windows) {
  for (const mode of ['Mobile', 'Tablet']) {
    test(`${mode} mockup keeps purchase text readable at ${size.width}x${size.height}`, async ({ page, isMobile }) => {
      test.skip(isMobile, 'sets its own viewport');
      await page.setViewportSize(size);
      await page.addInitScript(() => {
        try { window.localStorage.setItem('onboarded', 'true'); } catch {}
      });
      await page.goto('/index.html');
      await page.getByRole('button', { name: mode }).click();
      const app = page.frameLocator('.screen iframe');
      await expect(app.getByRole('heading', { name: 'Your money today' })).toBeVisible({ timeout: 30_000 });
      const load = app.getByRole('button', { name: 'Load demo data' });
      if (await load.isVisible({ timeout: 3_000 }).catch(() => false)) await load.click();
      await app.getByRole('tab', { name: 'Activity' }).click();
      await expect(app.getByText('Tap a purchase to edit or delete it.')).toBeVisible();

      // "Purchase · Transport" fits on one line, or two at most. The bug made it seven.
      const meta = app.getByText(/^Purchase · /).filter({ visible: true }).first();
      await expect(meta).toBeVisible();
      const lines = await meta.evaluate((el) => el.clientHeight / parseFloat(getComputedStyle(el).lineHeight));
      expect(Math.round(lines)).toBeLessThanOrEqual(2);

      // The scaled app still fills the mockup's screen exactly.
      const screen = (await page.locator('.screen').boundingBox())!;
      const frame = (await page.locator('.screen iframe').boundingBox())!;
      expect(Math.abs(frame.width - screen.width)).toBeLessThan(2);
      expect(Math.abs(frame.height - screen.height)).toBeLessThan(2);
    });
  }
}
