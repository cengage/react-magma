import { expect, test } from '@playwright/test';

test('external contains filtering works in both live examples without changing automatic filtering', async ({
  page,
}) => {
  await page.goto('/api/combobox/');
  const example = page
    .getByRole('heading', { name: 'Custom filtering', exact: true })
    .locator('xpath=following::button[@aria-label="Copy"][1]/../..');
  const single = example.getByRole('combobox', {
    name: 'Contains search: color',
    exact: true,
  });
  const multi = example.getByRole('combobox', {
    name: /^Contains search: multiple colors/,
  });

  for (const input of [single, multi]) {
    await input.fill('l');
    const menuId = await input.getAttribute('aria-controls');
    const option = page
      .locator(`[id="${menuId}"]`)
      .getByRole('option', { name: 'Blue', exact: true });

    await expect(option).toBeVisible();
    await option.click();
  }
  await expect(single).toHaveValue('Blue');
  await example.getByRole('button', { name: /clear item Blue/i }).click();
  await multi.fill('l');
  const multiMenuId = await multi.getAttribute('aria-controls');

  await expect(
    page.locator(`[id="${multiMenuId}"]`).getByRole('option', {
      name: 'Blue',
      exact: true,
    })
  ).toBeVisible();
  const basic = page
    .getByRole('heading', { name: 'Basic Usage', exact: true })
    .locator('xpath=following::button[@aria-label="Copy"][1]/../..')
    .getByRole('combobox');

  await basic.fill('l');
  const basicMenuId = await basic.getAttribute('aria-controls');
  const basicMenu = page.locator(`[id="${basicMenuId}"]`);

  await expect(
    basicMenu.getByRole('option', { name: 'Blue', exact: true })
  ).toHaveCount(0);
  await expect(
    basicMenu.getByRole('option').filter({ hasText: 'Create' })
  ).toBeVisible();
  await expect(page.locator('[filtermode]')).toHaveCount(0);
});
