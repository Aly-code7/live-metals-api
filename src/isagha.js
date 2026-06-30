const { chromium } = require("playwright");

async function getIsaghaPrices() {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();

    await page.goto("https://market.isagha.com/prices", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    await page.waitForTimeout(5000);

    const body = await page.locator("body").innerText();

    function extract(carat) {
      const regex = new RegExp(
        `عيار ${carat}\\s+([\\d.,]+)\\s+ج\\.م\\s+[\\d.,]+\\s+ج\\.م\\s+([\\d.,]+)\\s+ج\\.م`
      );

      const m = body.match(regex);

      if (!m) return null;

      return {
        sell: parseFloat(m[1].replace(/,/g, "")),
        buy: parseFloat(m[2].replace(/,/g, "")),
      };
    }

    const pound = body.match(
      /جنيه ذهب\s+([\d.,]+)\s+ج\.م\s+[\d.,]+\s+ج\.م\s+([\d.,]+)\s+ج\.م/
    );

    return {
      gold24: extract(24),
      gold22: extract(22),
      gold21: extract(21),
      gold18: extract(18),
      pound: pound
        ? {
            sell: parseFloat(pound[1].replace(/,/g, "")),
            buy: parseFloat(pound[2].replace(/,/g, "")),
          }
        : null,
    };
  } finally {
    await browser.close();
  }
}

module.exports = { getIsaghaPrices };