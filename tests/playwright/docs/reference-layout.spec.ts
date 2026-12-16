import { expect, test } from '@playwright/test';

for (const name of ['select', 'combobox']) {
  for (const width of [320, 390, 768, 1440]) {
    test(`${name} reference lists fit at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 950 });
      await page.goto(`/api/${name}/`);
      await page.evaluate(() => document.fonts.ready);
      const references = page.locator('[data-reference-list]');

      await expect(references).toHaveCount(2);
      await expect(page.locator('article table')).toHaveCount(0);
      await expect(
        page
          .locator('[data-reference-list="migration"]')
          .getByText('Recommended v9 contract', { exact: true })
      ).toHaveCount(10);
      await expect(
        page
          .locator('[data-reference-list="localization"]')
          .getByText('Placeholders', { exact: true })
      ).toHaveCount(4);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBeLessThanOrEqual(width);

      for (const reference of await references.all()) {
        const bounds = await reference.evaluate(element => {
          const rect = element.getBoundingClientRect();
          const parent = element.parentElement!.getBoundingClientRect();

          return {
            left: rect.left,
            right: rect.right,
            parentLeft: parent.left,
            parentRight: parent.right,
          };
        });

        expect(bounds.left).toBeGreaterThanOrEqual(bounds.parentLeft - 1);
        expect(bounds.right).toBeLessThanOrEqual(bounds.parentRight + 1);
        await expect(
          reference.getByText('Default', { exact: true })
        ).toHaveCount(0);
      }
    });
  }
}
