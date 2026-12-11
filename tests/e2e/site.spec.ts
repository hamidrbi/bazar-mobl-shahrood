import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("home, desktop mega menu, Persian overlay search and mobile menu",async({page})=>{
  const errors:string[]=[];page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/");await expect(page.getByRole("heading",{level:1})).toContainText("شایسته شماست");
  await page.getByRole("button",{name:"محصولات"}).click();
  await page.getByRole("dialog").getByRole("link",{name:"مبلمان کلاسیک"}).click();
  await expect(page.getByRole("heading",{level:1})).toHaveText("مبلمان کلاسیک");
  await page.getByRole("button",{name:"جستجو"}).click();await page.getByPlaceholder("نام، دسته، رنگ یا سبک").fill("كلاسيك");
  await expect(page.getByRole("dialog").getByRole("link").first()).toBeVisible();
  await page.getByPlaceholder("نام، دسته، رنگ یا سبک").press("Enter");
  await expect(page.getByText("۴ مدل نمونه")).toBeVisible();
  await page.setViewportSize({width:390,height:844});await page.getByRole("button",{name:"منو",exact:true}).click();
  await expect(page.getByRole("navigation",{name:"منوی موبایل"})).toBeVisible();await page.keyboard.press("Escape");
  expect(errors).toEqual([]);
});
test("filters, product view, persistent wishlist and comparison",async({page})=>{
  await page.goto("/products/");await page.getByRole("combobox",{name:"دسته‌بندی",exact:true}).selectOption("modern");
  await expect(page.getByText("۴ مدل نمونه")).toBeVisible();
  await page.getByRole("button",{name:"نمای فهرست"}).click();await expect(page.locator(".product-grid.list")).toBeVisible();
  await page.getByRole("button",{name:"نمای سریع ویرا"}).click();await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("link",{name:"جزئیات محصول"}).click();
  await expect(page.getByRole("heading",{level:1})).toHaveText("ویرا");
  await page.locator(".product-detail").getByRole("button",{name:"علاقه‌مندی",exact:true}).click();
  await page.locator(".product-detail").getByRole("button",{name:"افزودن به مقایسه"}).click();
  await page.reload();await expect(page.locator(".product-detail").getByRole("button",{name:"علاقه‌مندی",exact:true})).toHaveAttribute("aria-pressed","true");
  await page.goto("/product/modern-2/");await page.locator(".product-detail").getByRole("button",{name:"افزودن به مقایسه"}).click();
  await page.goto("/compare/");await expect(page.getByRole("table")).toContainText("ویرا");await expect(page.getByRole("table")).toContainText("روکا");
  await page.goto("/wishlist/");await expect(page.getByRole("link",{name:"ویرا",exact:true})).toBeVisible();
});
test("calculator, personalized quiz, room planner and inquiry",async({page})=>{
  await page.goto("/installments/");await expect(page.getByText("تومان در ماه")).toBeVisible();
  await page.getByLabel("تعداد ماه").fill("0");await expect(page.getByText("مبلغ خرید باید مثبت",{exact:false})).toBeVisible();
  await page.getByLabel("تعداد ماه").fill("6");await expect(page.getByText("جدول ۶ قسط")).toBeVisible();
  await page.goto("/style-quiz/");for(let i=0;i<8;i++){await page.getByRole("radio").first().check();await page.getByRole("button",{name:i===7?"مشاهده نتیجه":"بعدی"}).click()}
  await expect(page.getByText("پیشنهادهای شما")).toBeVisible();
  await page.goto("/room-planner/");await page.getByRole("button",{name:"افزودن به پلان"}).click();
  await page.getByRole("button",{name:"چرخش ۴۵ درجه"}).click();await expect(page.locator(".piece")).toHaveAttribute("style",/rotate\(45deg\)/);
  await page.getByRole("button",{name:"ذخیره پلان"}).click();await page.reload();await page.getByRole("button",{name:"باز کردن طرح"}).click();await expect(page.locator(".piece")).toBeVisible();
  await page.getByRole("link",{name:"مشاوره درباره این پلان"}).click();await page.getByRole("button",{name:"بارگذاری انتخاب از صفحه قبل"}).click();
  await expect(page.getByLabel("توضیحات")).toHaveValue(/طرح نشیمن/);
  await page.getByLabel("نام نمونه").fill("کاربر نمونه");await page.getByLabel("شناسه یا شماره نمونه").fill("@sample");
  await page.getByRole("button",{name:"ساخت پیش‌نمایش"}).click();
  await expect(page.locator(".preview")).toContainText("@sample");
});
test("configurator persistence and WebGL fallback",async({page})=>{
  await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;Object.defineProperty(HTMLCanvasElement.prototype,"getContext",{value:function(kind:string,...args:unknown[]){return kind.startsWith("webgl")?null:Reflect.apply(original,this,[kind,...args])}})});
  await page.goto("/configurator/");await page.getByRole("button",{name:"زیتونی"}).click();await page.getByRole("combobox",{name:"جنس پارچه"}).selectOption("مخمل");await page.getByRole("combobox",{name:"پایه",exact:true}).selectOption("#282623");
  await expect(page.locator(".studio-summary")).toContainText("رنگ زیتونی، پارچه مخمل، پایه زغالی");
  await page.getByRole("button",{name:"ذخیره ترکیب"}).click();await page.reload();await page.getByRole("button",{name:"باز کردن ترکیب"}).click();
  await expect(page.getByRole("button",{name:"زیتونی"})).toHaveAttribute("aria-pressed","true");
  await page.getByRole("button",{name:"فعال‌سازی مدل سه‌بعدی"}).click();await expect(page.getByText("WebGL در دسترس نیست.",{exact:false})).toBeVisible();
  await page.getByRole("button",{name:"بزرگ‌نمایی جزئیات تصویر"}).click();await expect(page.locator(".studio-visual.zoomed")).toBeVisible();
});
test("responsive widths and home screenshots",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");
  for(const width of [320,360,375,390,414,430,768,1024,1440,1920]){
    await page.setViewportSize({width,height:900});
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:"qa/home-desktop.png"});
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:"qa/home-mobile.png"});
});
test("internal links, noindex, 404 and automated accessibility",async({page,request})=>{
  const response=await page.goto("/");expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  const links=await page.locator("a[href^='/']").evaluateAll(nodes=>[...new Set(nodes.map(a=>a.getAttribute("href")!))]);
  const checks=await Promise.all(links.map(async href=>[href,(await request.get(href)).status()]));
  expect(checks.filter(([,status])=>status!==200)).toEqual([]);
  expect((await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations.map(v=>v.id)).toEqual([]);
  expect((await page.goto("/does-not-exist/"))?.status()).toBe(404);await expect(page.getByRole("heading",{level:1})).toContainText("صفحه پیدا نشد");
});


test("live WebGL orbit canvas and material updates",async({page})=>{
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/configurator/");
  await page.getByRole("button",{name:"فعال‌سازی مدل سه‌بعدی"}).click();
  const canvas=page.locator("canvas");
  await expect(canvas).toBeVisible({timeout:15000});
  const first=await canvas.screenshot();
  await page.getByRole("button",{name:"زیتونی"}).click();
  await page.getByRole("combobox",{name:"جنس پارچه"}).selectOption("مخمل");
  await expect(page.locator(".studio-summary")).toContainText("رنگ زیتونی، پارچه مخمل");
  await expect.poll(async()=>first.equals(await canvas.screenshot())).toBe(false);
  const bounds=await canvas.boundingBox();
  if(!bounds)throw Error("Canvas bounds unavailable");
  await page.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);
  await page.mouse.down();await page.mouse.move(bounds.x+bounds.width*.72,bounds.y+bounds.height*.54,{steps:8});await page.mouse.up();
  await page.getByRole("button",{name:"بازنشانی دوربین"}).click();
  await expect(canvas).toBeVisible();
  expect(errors).toEqual([]);
});
