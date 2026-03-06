import { test, expect } from '@playwright/test';

// 1. Сценарій: Form Authentication
test('Успішна авторизація з правильними даними', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  // Дії: вводимо логін і пароль, натискаємо кнопку
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  // Перевірка: з'явилося повідомлення про успішний вхід
  const flashMessage = page.locator('#flash');
  await expect(flashMessage).toContainText('You logged into a secure area!');
});

// 2. Сценарій: Add/Remove Elements
test('Додавання та видалення елемента', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  // Дія: клік на кнопку "Add Element"
  await page.click('button[onclick="addElement()"]');

  // Перевірка: кнопка "Delete" з'явилася
  const deleteButton = page.locator('.added-manually');
  await expect(deleteButton).toBeVisible();

  // Дія: клік на кнопку "Delete"
  await deleteButton.click();

  // Перевірка: кнопка "Delete" зникла
  await expect(deleteButton).toBeHidden();
});

// 3. Сценарій: Checkboxes
test('Робота з чекбоксами', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkbox1 = page.locator('input[type="checkbox"]').nth(0);
  const checkbox2 = page.locator('input[type="checkbox"]').nth(1);

  // Дія 1: відмітити перший чекбокс
  await checkbox1.check();
  // Перевірка 1: перший чекбокс тепер відмічений
  await expect(checkbox1).toBeChecked();

  // Дія 2: зняти відмітку з другого чекбокса
  await checkbox2.uncheck();
  // Перевірка 2: другий чекбокс тепер НЕ відмічений
  await expect(checkbox2).not.toBeChecked();
});

// 4. Сценарій: Dropdown
test('Вибір елемента з випадаючого списку', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const dropdown = page.locator('#dropdown');

  // Дія: вибрати Option 1 (value="1")
  await dropdown.selectOption('1');

  // Перевірка: перевіряємо, що вибрано саме значення "1"
  await expect(dropdown).toHaveValue('1');
});

// 5. Сценарій: Hovers
test('Поява інформації при наведенні курсору (hover)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');

  // Знаходимо першу аватарку
  const firstAvatar = page.locator('.figure').first();
  const profileDetails = firstAvatar.locator('.figcaption');

  // Перевірка до дії: текст прихований
  await expect(profileDetails).toBeHidden();

  // Дія: наводимо мишку на аватарку
  await firstAvatar.hover();

  // Перевірка після дії: текст з'явився і містить ім'я користувача
  await expect(profileDetails).toBeVisible();
  await expect(profileDetails).toContainText('name: user1');
});