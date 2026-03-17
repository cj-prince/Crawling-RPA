const fs = require("fs");
const { PDFDocument } = require("pdf-lib");

async function mergePdf(a, b, output) {
  const pdfA = await PDFDocument.load(fs.readFileSync(a));
  const pdfB = await PDFDocument.load(fs.readFileSync(b));

  const pages = await pdfA.copyPages(pdfB, pdfB.getPageIndices());

  pages.forEach((p) => pdfA.addPage(p));

  const merged = await pdfA.save();

  fs.writeFileSync(output, merged);

  console.log("PDF merged successfully");
}

module.exports = mergePdf;
