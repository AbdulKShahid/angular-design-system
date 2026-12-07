import { expect, test } from '@playwright/test';

for (const mode of ['light', 'dark'] as const) {
  test(`supports keyboard use, validation, and focus in ${mode} mode`, async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Dark mode' });
    if (mode === 'dark') await toggle.press('Space');
    await expect(page.locator('app-root')).toHaveAttribute('data-mode', mode);

    const field = page.getByRole('textbox', { name: 'Display name' });
    const save = page.getByRole('button', { name: 'Save name' });
    const clear = page.getByRole('button', { name: 'Clear' });
    await field.focus();
    await page.keyboard.press('Tab');
    await expect(save).toBeFocused();
    await expect(save).toHaveCSS('outline-style', 'solid');
    await expect(save).toHaveCSS(
      'outline-color',
      mode === 'dark' ? 'rgb(147, 197, 253)' : 'rgb(29, 78, 216)',
    );
    await page.keyboard.press('Enter');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(
      'Use the name you want others to see. Enter a display name.',
    );

    await page.keyboard.press('Shift+Tab');
    await expect(field).toBeFocused();
    await expect(field).toHaveCSS('outline-style', 'solid');
    await page.keyboard.type('Ada');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('Saved name: Ada');
    await expect(field).not.toHaveAttribute('aria-invalid');

    await clear.press('Space');
    await expect(field).toHaveValue('');
    await expect(page.getByRole('status')).toBeEmpty();
    await expect(page.getByRole('textbox', { name: 'Disabled text field' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Disabled', exact: true })).toBeDisabled();
  });
}

test('shows component examples and API references', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Text field API' }).click();
  await expect(page).toHaveURL(/#text-field$/);
  await expect(page.getByRole('row', { name: /inputId/ })).toBeVisible();
  await expect(page.getByRole('row', { name: /variant/ })).toBeVisible();
});

test('keeps reference navigation and API tables usable on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.getByRole('link', { name: 'Button API' }).click();
  await expect(page.getByRole('heading', { name: 'Button API' })).toBeInViewport();
  await expect(page.getByRole('region', { name: 'Button inputs and events' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});
