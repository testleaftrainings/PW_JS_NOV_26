import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('iphone');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).press('Enter');
  await page.locator('.s-widget-container.s-spacing-small.s-widget-container-height-small.celwidget.slot\\=MAIN.template\\=SEARCH_RESULTS.widgetId\\=search-results_2 > div > .rush-component.s-featured-result-item > span > .puis-card-container').click();
  const page1Promise = page.waitForEvent('popup');
  await page.locator('.s-widget-container.s-spacing-small.s-widget-container-height-small.celwidget.slot\\=MAIN.template\\=SEARCH_RESULTS.widgetId\\=search-results_2 > div > .rush-component.s-featured-result-item > span > .puis-card-container > div > div > .puisg-col.puisg-col-4-of-4.puisg-col-4-of-8.puisg-col-4-of-12.puisg-col-4-of-16.puisg-col-4-of-20.puisg-col-4-of-24.puis-list-col-left > .puisg-col-inner > .s-product-image-container > div > .rush-component > .a-link-normal').click();
  const page1 = await page1Promise;
  await page1.goto('https://www.amazon.in/iPhone-17-256-Promotion-Resistance/dp/B0FQF9ZY2X/ref=sr_1_2_sspa?crid=1HI9NBNETSCIW&dib=eyJ2IjoiMSJ9.8Qku20ouRKY_O5lOxrNkCDj10nrzwVfKEoot2siWzChHe_xh3F-V-ssctMS-fzXcP7F0U1506Ds8FpCh5ZcZ0cIeGJr8zTdwjEYnm0gV4kCoZ4wnsIf4NixuXqBwbAuHgbccU4GIoif6A7uORXy78PCpx_AXOMftYDjddZ1npDFOx7_RaoioE_K8Apc2uHabQQOYujEckKfsaGVmaE0s7SCODUcgcx837SZfH1O5YB8.ino_h0P3EMRsZKciBSi6o__T00LKdt3gycL4Cq5Oprc&dib_tag=se&keywords=iphone&qid=1795929509&sprefix=iphone%2Caps%2C396&sr=8-2-spons&aref=9i9TLbT2Gt&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1');
  await page1.locator('#size_name_1-announce > .page-load-link').click();
  await page1.getByRole('button', { name: 'Add to cart' }).click();
  await page1.locator('#upsell-atc-container-0-0').getByRole('button', { name: 'Submit' }).click();
  await page1.getByRole('link', { name: 'Exit this panel and return to' }).click();
  await page1.getByRole('link', { name: 'Exit this panel and return to' }).click();
});