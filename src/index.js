const crawlPdfs = require("./crawler/crawling");
const loginAndCrawl = require("./crawler/loginCrawler");
const mergePdf = require("./pdf/mergePdf");

async function run() {
  const task = process.argv[2];

  switch (task) {
    case "crawl": {
      const pageUrl = process.argv[3];
      await crawlPdfs(pageUrl);
      break;
    }

    case "login":
      await loginAndCrawl();
      break;

    case "merge":
      await mergePdf("data/a.pdf", "data/b.pdf", "data/merged.pdf");
      break;

    default:
      console.log("Available commands:");
      console.log("node index.js crawl");
      console.log("node index.js login");
      console.log("node index.js merge");
  }
}

run();
