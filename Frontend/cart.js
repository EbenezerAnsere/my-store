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
  const filePath = path.resolve(__dirname, "index.html");
  await page.goto(`file://${filePath}`);

  console.log("Login page opened — sign in to access the shop and cart.");
})();
