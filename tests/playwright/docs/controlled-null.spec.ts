import { expect, test } from '@playwright/test';

test('Combobox accepts external null immediately after pointer selection', async ({
  page,
}) => {
  await page.goto('/api/combobox/');
  const example = page
    .getByRole('heading', { name: 'Controlled null selection', exact: true })
    .locator('xpath=following::button[@aria-label="Copy"][1]/../..');
  const input = example.getByRole('combobox');

  await input.focus();
  await input.press('ArrowDown');
  const menuId = await input.getAttribute('aria-controls');
  const menu = page.locator(`[id="${menuId}"]`);

  await menu.getByRole('option', { name: 'Blue', exact: true }).click();
  await expect(input).toHaveValue('Blue');
  await example
    .getByRole('button', { name: 'Clear selection', exact: true })
    .click();
  await expect(input).toHaveValue('');
  await input.press('ArrowDown');
  await menu.getByRole('option', { name: 'Red', exact: true }).click();
  await expect(input).toHaveValue('Red');
});
