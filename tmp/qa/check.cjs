const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright');
(async()=>{
const root=path.resolve('build');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.json':'application/json','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{let file=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(!file.startsWith(root)){res.writeHead(403).end();return;}if(!fs.existsSync(file)||fs.statSync(file).isDirectory())file=path.join(root,'index.html');res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try {
browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(`http://127.0.0.1:${server.address().port}`,{waitUntil:'domcontentloaded'});await page.locator('#home').waitFor();
for(const width of [1440,768,390,320]){
await page.setViewportSize({width,height:900});await page.evaluate(()=>window.scrollTo(0,0));
const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
if(overflow)throw Error('Horizontal overflow at '+width);
if(width===1440)await page.screenshot({path:'tmp/qa/desktop.png'});
if(width===390){await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Projects',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.navbar-shell').classList.contains('is-scrolled'));await page.screenshot({path:'tmp/qa/mobile-projects.png'});}
console.log('Responsive layout passed:',width);
}
await page.setViewportSize({width:1440,height:1000});await page.locator('#projects').scrollIntoViewIfNeeded();await page.screenshot({path:'tmp/qa/projects.png'});
await page.locator('#contact').scrollIntoViewIfNeeded();await page.screenshot({path:'tmp/qa/contact.png'});
await page.getByRole('button',{name:'Send Message',exact:true}).click();if(await page.getByRole('alert').count()!==4)throw Error('Missing form feedback');
await page.getByRole('button',{name:'Toggle day night theme'}).click();await page.screenshot({path:'tmp/qa/light-contact.png'});
if(errors.length)throw Error(errors.join('\n'));console.log('Menu, scroll styling, form validation, theme and browser runtime passed.');
}finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
