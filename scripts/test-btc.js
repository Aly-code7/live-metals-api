const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    headless: false,
  });

  const page = await browser.newPage();

  await page.goto("https://bulliontradingcenter.com/ar/#home", {
    waitUntil: "networkidle",
  });

  await page.waitForTimeout(5000);

  const body = await page.locator("body").innerText();

  const lines = body
    .split("\n")
    .map(x => x.trim())
    .filter(x => x);

  for (const line of lines) {
    if (
      line.includes("عيار") ||
      line.includes("جنيه ذهب") ||
      /^\d[\d,.]*\s*جنيه/.test(line)
    ) {
      console.log(line);
    }
  }

  await browser.close();
})();