// Import des fonctions de Playwright
const { test, expect } = require('@playwright/test');

// Décrire le groupe de tests pour Login
test.describe('Tests de connexion Demo Web Shop', () => {

    // Avant chaque test, on ouvre la page login
    test.beforeEach(async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/login');
    });

    // Définition d’un scénario de test
    test('Connexion réussie Demo Web Shop', async ({ page }) => {
        // 2️⃣ Remplir le formulaire de connexion
        await page.fill('input#Email', 'testuser@demo.com'); // remplace par ton compte
        await page.fill('input#Password', 'Test123!');       // remplace par ton mot de passe

        // 3️⃣ Cliquer sur le bouton de connexion
        await page.click('input.login-button');

        // 4️⃣ Vérifier que l’utilisateur est connecté
        await expect(page.locator('a.account')).toBeVisible();
    });

    // Test de connexion échouée (mauvais mot de passe)
    test('Connexion échouée avec mauvais mot de passe', async({page}) => {
        //Remplir avec email correct mais mauvais mot de passe
        await page.fill('input#Email', 'testuser@demowebshop.com');
        //await page.fill('input#Password', 'MauvaisMot123');
        await page.getByRole('textbox', { name: 'Password:' }).fill('MauvaisMot123');
        //Cliquer sur le bouton login
        await page.click('input.login-button');

        //Vérifier qu'un message d'erreur apparaît
        await expect(page.locator('div.validation-summary-errors')).toHaveText(/The credentials provided are incorrect/i);
    });

    // Test de connexion échouée (email incorrect)
    test('Connexion échouée avec email incorrect', async ({ page }) => {
        await page.fill('input#Email', 'tyui');
        //await page.fill('input#Password', 'Test123!');
        //await page.click('input.login-button');
        await page.locator('#Password').click();
        const errorLocator = page.locator('.field-validation-error');
        //await errorLocator.waitFor({ state: 'visible', timeout: 5000 });

        // Vérifier le texte
        await expect(errorLocator).toHaveText(/Please enter a valid email address./i);
        // Vérifier le message d'erreur
        //await expect(page.locator('span.field-validation-error'))
        //.toHaveText(/Please enter a valid email address./i);
    });
});

