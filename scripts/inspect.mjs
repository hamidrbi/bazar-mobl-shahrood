import {mkdir} from "node:fs/promises";
import assert from "node:assert/strict";
import {chromium,webkit,devices} from "@playwright/test";
const base=process.env.QA_URL??"http://localhost:3100";
await mkdir("qa",{recursive:true});
const chrome=await chromium.launch({channel:"chrome"});
try {
  const page=await chrome.newPage({viewport:{width:1440,height:1000},reducedMotion:"reduce"});
  const bad=[];
  page.on("pageerror",error=>bad.push(error.message));
  page.on("console",message=>{if(message.type()==="error")bad.push(message.text())});
  await page.goto(base);
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:"qa/home-desktop.png"});
  await page.locator(".category-section").scrollIntoViewIfNeeded();
  await page.locator(".category-section").screenshot({path:"qa/categories-desktop.png"});
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+"/products/");
  await page.screenshot({path:"qa/catalog-mobile.png"});
  await page.goto(base+"/studio/");
  await page.getByRole("button",{name:"فعال‌سازی مدل سه‌بعدی"}).click();
  await page.locator("canvas").waitFor();
  await page.screenshot({path:"qa/studio-mobile.png"});
  assert.deepEqual(bad,[]);
} finally {await chrome.close()}
const engine=await webkit.launch();
try {
  const page=await engine.newPage({...devices["iPhone 13"],reducedMotion:"reduce"});
  const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto(base);
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
  await page.getByRole("button",{name:"منو",exact:true}).click();
  await page.getByRole("navigation",{name:"منوی موبایل"}).getByRole("link",{name:"محصولات",exact:true}).click();
  await page.waitForURL("**/products/");
  await page.getByRole("heading",{name:"کاتالوگ مبلمان"}).waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
  assert.deepEqual(errors,[]);
  console.log("Chrome visual checks and iPhone 13 WebKit smoke test passed.");
} finally {await engine.close()}
