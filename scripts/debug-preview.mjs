import { chromium } from "playwright";
const browser=await chromium.launch({headless:true,executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",args:["--no-sandbox"]});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:"no-preference"});
const errors=[]; page.on("pageerror",e=>errors.push(e.message)); page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
await page.goto(process.env.BASE_URL,{waitUntil:"networkidle"}); await page.waitForTimeout(1500);
const before=await page.evaluate(()=>({reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,scrollY,transform:getComputedStyle(document.querySelector(".hero-stage")).transform,scrollHeight:document.documentElement.scrollHeight,hero:document.querySelector(".hero").getBoundingClientRect().toJSON()}));
await page.evaluate(()=>window.scrollTo({top:360,behavior:"instant"})); await page.waitForTimeout(1500);
const after=await page.evaluate(()=>({scrollY,transform:getComputedStyle(document.querySelector(".hero-stage")).transform,stage:document.querySelector(".hero-stage").getBoundingClientRect().toJSON()}));
console.log(JSON.stringify({before,after,changed:before.transform!==after.transform,errors},null,2)); await browser.close();
