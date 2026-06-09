const puppeteer = require("puppeteer");
const path = require("path");

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--start-maximized"],
  });

  const page = await browser.newPage();
  const filePath = path.resolve(__dirname, "register.html");
  await page.goto(`file://${filePath}`);

  console.log("Register form opened in headed mode.");
})();
