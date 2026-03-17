const fs = require("fs");
const pdfParse = require("pdf-parse");

async function extractText(file) {
  const buffer = fs.readFileSync(file);

  const data = await pdfParse(buffer);

  return data.text;
}

module.exports = extractText;
