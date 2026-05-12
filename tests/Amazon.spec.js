const{test,expect} = require('@playwright/test');
const assert = require('assert');

test('Amazon test', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
 
  await page.goto('https://amazon.com');
  await expect(page).toHaveTitle(/Amazon/);
  console.log(await page.title());  
    await page.locator('[class="hm-icon-label"]').click();
    assert.equal(await page.title(), 'Amazon.com. Spend less. Smile more.');
    console.log(await page.title());    
    const appendex = page.locator('(//div[@id="hmenu-content"]//a[@class="hmenu-item"]//div)[8]');  
// Clean and readable);
    await appendex.scrollIntoViewIfNeeded();     // use directly
    await appendex.click();
    //await page.locator(appendex).click();
    assert.equal(await page.title(), 'Amazon.com. Spend less. Smile more.');
    console.log(await page.title());
    const AirCondition = page.locator('(//div[@class="hmenu-item hmenu-title "]/..//a[text()="Air Conditioners"])');
    await AirCondition.scrollIntoViewIfNeeded();
    await AirCondition.click();
    assert.equal(await page.title(), 'AirConditioners: Buy Air Conditioners Online at Low Prices in India - Amazon.in');
    console.log(await page.title());
  //  console.log(await page.title());]');

   
    });

    test.only('ICIC Bank', async ({ page }) => {
      await page.goto('https://www.icici.bank.in/personal-banking/ways-to-bank/net-banking');
      await expect(page).toHaveTitle(/ICICI Bank/);
      console.log(await page.title());
      await page.locator("//div[@class='button button--white']//a[@type='button']").click();
      assert.equal(await page.title(), 'ICICI Bank - Personal Banking, Corporate Banking, NRI Banking, Investment Banking, Institutional Banking, Rural Banking');
      console.log(await page.title());
      await page.locator("#user-id").fill("9652093474");  
      await page.locator("#password").fill("Test@123");
      await page.locator("#rememberUserId").click();
      console.log("User ID and Password entered successfully");
    });
  