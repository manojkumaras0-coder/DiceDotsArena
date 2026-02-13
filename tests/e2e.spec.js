import { test, expect } from '@playwright/test';

test('Dice Dots Arena - Basic Gameplay', async ({ page }) => {
    page.on('console', msg => console.log(`[Browser Console] ${msg.text()}`));
    page.on('pageerror', err => console.log(`[Browser Error] ${err}`));

    // 1. Go to the game
    await page.goto('http://localhost:4173');

    // 2. Verify Title
    await expect(page).toHaveTitle(/Dice Dots Arena/i);

    // Debug waiting for content
    try {
        await expect(page.getByText(/Player 1.*Turn/i)).toBeVisible({ timeout: 2000 });
    } catch (e) {
        console.log("Text not found. Page content:");
        console.log(await page.content());
        throw e;
    }

    // 3. Roll Dice
    const rollButton = page.getByRole('button', { name: /Roll Dice/i });
    await expect(rollButton).toBeVisible();
    await rollButton.click();

    // 4. Verify Dice Rolled
    const diceDisplay = page.locator('.w-24.h-24');
    await expect(diceDisplay).not.toHaveText('?');

    // Get moves left
    const movesText = await page.locator('p.text-lg').textContent();
    const moves = parseInt(movesText.replace(/\D/g, ''));
    expect(moves).toBeGreaterThan(0);
    expect(moves).toBeLessThanOrEqual(6);

    console.log(`Rolled a ${moves}!`);

    // 5. Draw a Line
    const firstHLine = page.locator('div[class*="absolute h-2"]').first();
    await firstHLine.click();

    // 6. Verify MoveCount decreased
    await page.waitForTimeout(100);
    const newMovesText = await page.locator('p.text-lg').textContent();
    const newMoves = parseInt(newMovesText.replace(/\D/g, ''));

    expect(newMoves).toBe(moves - 1);
    console.log('Line drawn successfully, moves decremented.');
});
