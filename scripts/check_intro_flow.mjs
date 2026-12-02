/** Exercise the release entry point, media, saved game and real pointer targets in Chrome. */
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {mkdir,mkdtemp,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {setTimeout as delay} from "node:timers/promises";

const url = new URL(process.argv[2]);
const profile = await mkdtemp(join(tmpdir(),"paris-braise-final-"));
const chrome = spawn(process.env.CHROME_BIN || "C:/Program Files/Google/Chrome/Application/chrome.exe",
    ["--headless=new","--disable-gpu","--no-first-run","--no-default-browser-check",
     "--remote-debugging-pipe","--window-size=1280,720","--user-data-dir="+profile],
    {windowsHide:true,stdio:["ignore","ignore","ignore","pipe","pipe"]});
let serial=0,buffer="",session;
const pending=new Map(),errors=[];
chrome.stdio[4].on("data",chunk=>{
    buffer+=chunk.toString();
    let end;
    while ((end=buffer.indexOf("\0"))>=0) {
        const m=JSON.parse(buffer.slice(0,end));
        buffer=buffer.slice(end+1);
        if(m.id && pending.has(m.id)) {
            const {resolve,reject}=pending.get(m.id);pending.delete(m.id);
            if(m.error)reject(Error(m.error.message));else resolve(m.result);
        }
        if(m.method==="Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
    }
});
function send(method,params={},sid=session) {
    return new Promise((resolve,reject)=>{
        const id=++serial;pending.set(id,{resolve,reject});
        chrome.stdio[3].write(JSON.stringify({id,method,params,sessionId:sid})+"\0");
    });
}
async function evaluate(expression) {
    const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
}
async function until(expression,timeout=30000) {
    const end=Date.now()+timeout;
    do {if(await evaluate(expression))return;await delay(100);} while(Date.now()<end);
    throw Error("Timeout: "+expression);
}
async function click(selector,count=1) {
    const inspect = `(()=>{const e=document.querySelector(${JSON.stringify(selector)});
        if(!e)return null;const r=e.getBoundingClientRect();
        const x=r.x+r.width/2,y=r.y+r.height/2,hit=document.elementFromPoint(x,y);
        return {x,y,hit:e.contains(hit),top:hit?.outerHTML.slice(0,120),vw:innerWidth,vh:innerHeight}})()`;
    let point;
    for(let tries=0;tries<15;tries++) {
        point=await evaluate(inspect);
        if(point?.hit)break;
        await delay(50);
    }
    assert(point?.hit,"Target is not hittable: "+selector+" "+JSON.stringify(point));
    const {x,y}=point;
    for(let i=1;i<=count;i++) {
        for(const type of ["mousePressed","mouseReleased"])
            await send("Input.dispatchMouseEvent",{type,x,y,button:"left",clickCount:i});
    }
}
async function key(key) {
    for(const type of ["keyDown","keyUp"]) await send("Input.dispatchKeyEvent",{type,key,code:key});
}
async function screenshot(name) {
    const directory=process.argv[3];
    if (!directory) return;
    await mkdir(directory,{recursive:true});
    const {data}=await send("Page.captureScreenshot",{format:"png"});
    await writeFile(join(directory,name+".png"),Buffer.from(data,"base64"));
}
const deadline=setTimeout(()=>{chrome.kill();process.exit(2)},125000);
try {
    const target=await send("Target.createTarget",{url:"about:blank"});
    session=(await send("Target.attachToTarget",{targetId:target.targetId,flatten:true})).sessionId;
    await send("Runtime.enable");await send("Page.enable");await send("Network.enable");
    await send("Page.navigate",{url:url.href});
    await until("document.querySelector('#intro')?.dataset.phase==='ready'");
    await until("document.querySelector('#intro-film').readyState>=3");
    assert(await evaluate("document.querySelector('#intro-film').paused && document.querySelector('#intro-film').currentTime===0"));
    await evaluate(`window.mediaQA={waits:0};const film=document.querySelector('#intro-film');
        film.addEventListener('waiting',()=>{if(film.currentTime>.1)mediaQA.waits++});
        film.addEventListener('ended',()=>Object.assign(mediaQA,{duration:film.duration,
            width:film.videoWidth,height:film.videoHeight,frames:film.getVideoPlaybackQuality().totalVideoFrames,
            dropped:film.getVideoPlaybackQuality().droppedVideoFrames,audio:film.webkitAudioDecodedByteCount}),{once:true})`);
    await click("#fullscreen-intro");
    await until("!!document.fullscreenElement");
    await screenshot("01-plein-ecran");
    await click("#start-intro");
    await until("document.querySelector('#intro-film').currentTime>.15");
    assert(await evaluate("!document.querySelector('#intro-film').muted"));
    await until("document.querySelector('#intro').classList.contains('hidden')",45000);
    const media=await evaluate("mediaQA");
    assert.equal(media.width,1920);assert.equal(media.height,1080);assert.equal(media.duration,16);
    assert.equal(media.frames,480);assert(media.audio>0);
    assert(await evaluate("!document.querySelector('#desktop').inert"));
    await click('.app-icon[data-app="archives"]');
    assert(await evaluate("document.querySelector('.app-icon[data-app=archives]').classList.contains('selected') && !document.querySelector('#win-archives')"));
    await click('.app-icon[data-app="archives"]',2);
    await until("!!document.querySelector('#win-archives')");
    await click("#win-archives .file",2);await until("!!document.querySelector('[id^=win-doc-]')");
    await click('[id^=win-doc-] .close');await click("#win-archives .min");
    await click('[data-win="win-archives"]');await until("!document.querySelector('#win-archives').classList.contains('minimized')");
    await click("#win-archives .min");
    await click('.app-icon[data-app="notes"]');await key("Enter");await until("!!document.querySelector('#win-notes')");
    assert(await evaluate("document.querySelectorAll('.window').length>=2"));
    await screenshot("02-bureau-interactif");
    await click("#win-notes .close");
    await click('[data-win="win-archives"]');
    await click("#win-archives .maxi");await until("document.querySelector('#win-archives').classList.contains('max')");
    await click("#win-archives .maxi");await click("#win-archives .close");
    for (const [app,id] of [["usb","usb-lock"],["browser","browser"],["cloud","browser"],["trash","trash"]]) {
        await click(`.app-icon[data-app="${app}"]`,2);
        await until(`!!document.getElementById("win-${id}")`);
        await click(`#win-${id} .close`);
    }
    await click("#language-indicator");await click('#language-panel [data-lang="en"]');
    await click("#sound");
    await click("#start");await click("#replay-intro");await until("document.querySelector('#intro-film').currentTime>.10");
    assert(await evaluate("document.querySelector('#intro-film').muted && document.querySelector('#skip-intro').textContent==='Skip'"));
    await click("#skip-intro");await until("document.querySelector('#intro').classList.contains('hidden')");
    await send("Page.reload",{ignoreCache:true});
    await until("performance.getEntriesByType('navigation')[0]?.type==='reload' && document.readyState==='complete'");
    await until("document.querySelector('#desktop') && !document.querySelector('#desktop').classList.contains('hidden') && document.querySelector('#intro').classList.contains('hidden')");
    assert(await evaluate("document.querySelector('#language-indicator').textContent==='ENG' && !document.querySelector('#intro-film').hasAttribute('src')"));
    await click("#resume-save");
    assert(await evaluate("!document.querySelector('#desktop').inert"));
    // Simulate an unavailable stream. The player must still allow entry into the game.
    await send("Network.setCacheDisabled",{cacheDisabled:true});
    await send("Network.setBlockedURLs",{urls:["*paris-braise-final-r01.mp4*"]});
    const forced=new URL(url);forced.searchParams.set("intro","1");
    await send("Page.navigate",{url:forced.href});await until("document.querySelector('#intro')?.dataset.phase==='retry'");
    await click("#skip-intro");await click('.app-icon[data-app="archives"]',2);
    await until("!!document.querySelector('#win-archives')");
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({url:url.href,media,fullscreen:true,archives:true,files:true,notepad:true,
        desktopApps:6,taskbarRestore:true,multipleWindows:true,maximize:true,replay:true,skip:true,resume:true,language:true,mute:true,mediaErrorRecovery:true,errors}));
} finally {
    clearTimeout(deadline);
    chrome.stdio[3].end(JSON.stringify({id:++serial,method:"Browser.close"})+"\0");
}
