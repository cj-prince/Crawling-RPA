const fs = require("fs");
const launchBrowser = require("../utils/browser");

async function crawlPdfs(pageUrl = "https://file-examples.com/index.php/sample-documents-download/sample-pdf-download/") {
  const browser = await launchBrowser();
  const page = await browser.newPage();

  await page.setRequestInterception(true);

  page.on("request", (request) => {
    const type = request.resourceType();
    if (["image", "stylesheet", "font"].includes(type)) {
      request.abort();
    } else {
      request.continue();
    }
  });

  await page.goto(pageUrl, { waitUntil: "networkidle2" });

  const title = await page.title();
  if (title.toLowerCase().includes("just a moment") || title.toLowerCase().includes("cloudflare")) {
    console.warn(
      "Page appears to be behind Cloudflare/anti-bot protection. The crawler cannot extract PDF links from this page.",
    );
    await browser.close();
    return;
  }

  const links = await page.$$eval("a", (anchors) =>
    anchors
      .map((a) => a.href)
      // Some sites use a redirect/download URL (e.g. download.php?file=...pdf)
      // so we look for any link containing ".pdf" rather than strictly ending with it.
      .filter((link) => link.toLowerCase().includes(".pdf")),
  );

  if (!links.length) {
    console.log("No PDF links found on the page. The page may be protected or may not contain direct PDF links.");
  } else {
    console.log(`Found ${links.length} PDF link(s). Attempting to save to data/ ...`);
  }

  // Ensure the output directory exists
  fs.mkdirSync("data", { recursive: true });

  for (const [index, url] of links.entries()) {
    try {
      const res = await page.goto(url);
      const buffer = await res.buffer();
      const filePath = `data/pdf_${index}.pdf`;
      fs.writeFileSync(filePath, buffer);
      console.log(`Saved ${filePath}`);
    } catch (err) {
      console.error(`Failed to download or save PDF at ${url}:`, err);
    }
  }

  await browser.close();

  console.log("PDF crawling completed");
}

module.exports = crawlPdfs;
