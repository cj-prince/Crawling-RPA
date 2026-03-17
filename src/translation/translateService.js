const translate = require("@vitalets/google-translate-api");

async function translateText(text) {
  const result = await translate(text, {
    from: "ko",
    to: "en",
  });

  return result.text;
}

module.exports = translateText;
