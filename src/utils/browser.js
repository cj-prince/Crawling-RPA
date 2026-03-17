const puppeteer = require("puppeteer");

async function launchBrowser() {
  return puppeteer.launch({
    headless: "new",
    executablePath: puppeteer.executablePath(),
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  });
}

module.exports = launchBrowser;
