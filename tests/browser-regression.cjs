const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { webkit } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const html = path.resolve(process.env.GAME_HTML || path.join(__dirname, '..', 'index.html'));
async function run(test) {
    const browser = await webkit.launch({headless:true});
    try {
      for (const mobile of [false,true]) {
        const context=await browser.newContext({viewport:mobile?{width:320,height:568}:{width:1280,height:800},isMobile:mobile,hasTouch:mobile});
        const page=await context.newPage();
        const errors=[],external=[];
        page.on('pageerror',e=>errors.push(e.message));
        page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
        await context.route(/^https?:/,r=>r.abort());
        const click=selector=>mobile?page.locator(selector).tap():page.locator(selector).click();
        await test(page,click,mobile);
        assert.deepEqual(errors,[]);
        assert.deepEqual(external,[]);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        console.log(mobile?'mobile touch PASS':'desktop PASS');
        await context.close();
      }
    } finally { await browser.close(); }
}
run(async (page,click)=>{
    await page.addInitScript(()=>{Math.random=()=>208.1/397;try{localStorage.setItem('saga01-1-best','Infinity')}catch{}});
    await page.goto(pathToFileURL(html).href);
    assert.equal(await page.locator('#best').textContent(),'0','invalid best should not display Infinity');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.evaluate(()=>mode),'ready','inverse direction must not start play');
    const blocked=await page.evaluate(()=>{
      const e=new KeyboardEvent('keydown',{key:'ArrowDown',ctrlKey:true,bubbles:true,cancelable:true});
      document.body.dispatchEvent(e);return [mode,e.defaultPrevented];
    });
    assert.deepEqual(blocked,['ready',false]);
    await click('#start');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'board');
    await page.waitForFunction(()=>document.getElementById('score').textContent==='10');
    await page.keyboard.press('Space');
    assert.equal(await page.evaluate(()=>mode),'pause');
    await page.keyboard.press('Space');
    assert.equal(await page.evaluate(()=>mode),'run');
    await click('#reset');
    assert.equal(await page.locator('#score').textContent(),'0');
    await click('[data-dir="down"]');
    await page.waitForFunction(()=>dir.y===1);
    assert.equal(await page.evaluate(()=>mode),'run');
    await click('#reset');
    await page.locator('#reset').focus();
    await page.keyboard.press('Space');
    assert.equal(await page.evaluate(()=>mode),'ready','focused native reset button retains Space activation');
}).catch(e=>{console.error(e);process.exitCode=1});
