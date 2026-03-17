const fs = require("fs");
const launchBrowser = require("../utils/browser");

async function loginAndCrawl() {
  const browser = await launchBrowser();
  const page = await browser.newPage();

  await page.goto("https://the-internet.herokuapp.com/login");

  await page.type("#username", "tomsmith");
  await page.type("#password", "SuperSecretPassword!");

  await Promise.all([
    page.click("button[type=submit]"),
    page.waitForNavigation(),
  ]);

  const message = await page.$eval("#flash", (el) => el.innerText);

  const data = {
    loginStatus: message,
    time: new Date(),
  };

  fs.writeFileSync("data/loginData.json", JSON.stringify(data, null, 2));

  await browser.close();

  console.log("Login crawl complete");
}

module.exports = loginAndCrawl;
