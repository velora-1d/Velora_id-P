const fs = require('fs');
const path = require('path');
const {chromium} = require('/home/pak-hakim/.local/share/pnpm/global/v11/ab338ac99f5969f98c4df934b8e1bd43e8eaa907295ae2d1a698ad37eaef01c3/node_modules/rea-agents/node_modules/playwright-core');
const root=__dirname;
const urls=JSON.parse(fs.readFileSync(path.join(root,'sitemap-urls.json')));
const slug=url=>new URL(url).pathname.replace(/^\/$/,'home').replace(/^\//,'').replaceAll('/','__');
fs.mkdirSync(path.join(root,'runtime'),{recursive:true});
fs.mkdirSync(path.join(root,'screenshots'),{recursive:true});
(async()=>{
 const browser=await chromium.connectOverCDP('http://127.0.0.1:9333');
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference',locale:'id-ID'});
 const page=await context.newPage();
 const results=[];
 for(const mode of ['desktop','mobile']){
  await page.setViewportSize(mode==='desktop'?{width:1440,height:1000}:{width:390,height:844});
  const selected=mode==='desktop'?urls:urls.filter(u=>!new URL(u).pathname.startsWith('/en')&&(!new URL(u).pathname.startsWith('/blog/')||u.endsWith('struktur-live-shopping-tiktok')));
  for(const url of selected){
   const name=slug(url);const core=!new URL(url).pathname.startsWith('/en')&&(!new URL(url).pathname.startsWith('/blog/')||url.endsWith('struktur-live-shopping-tiktok'));
   try{
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(core?900:250);
    const data=await page.evaluate(()=>{
     const sel=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,5).join('.'): '');
     const cs=e=>{const s=getComputedStyle(e);return {animation:s.animationName,duration:s.animationDuration,delay:s.animationDelay,easing:s.animationTimingFunction,iterations:s.animationIterationCount,direction:s.animationDirection,playState:s.animationPlayState,transform:s.transform,opacity:s.opacity,transition:s.transition,position:s.position,display:s.display,visibility:s.visibility}};
     const all=[...document.querySelectorAll('body *')];
     const headingOf=e=>e.closest('section')?.querySelector('h1,h2')?.textContent?.trim()||null;
     return {url:location.href,title:document.title,width:innerWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight,scrollWidth:document.documentElement.scrollWidth,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,
      headings:[...document.querySelectorAll('main h1,main h2,main h3')].map(e=>({level:e.tagName,text:e.textContent.trim(),id:e.id,y:Math.round(e.getBoundingClientRect().top+scrollY)})),
      sections:[...document.querySelectorAll('main section')].map(e=>({id:e.id,heading:e.querySelector('h1,h2')?.textContent.trim(),class:e.className,y:Math.round(e.getBoundingClientRect().top+scrollY),height:Math.round(e.getBoundingClientRect().height),animatedChildren:[...e.querySelectorAll('[class]')].filter(x=>getComputedStyle(x).animationName!=='none').map(x=>({selector:sel(x),...cs(x)}))})),
      animations:all.filter(e=>getComputedStyle(e).animationName!=='none').map(e=>({selector:sel(e),section:headingOf(e),text:e.textContent.trim().slice(0,70),...cs(e)})),
      transitions:all.filter(e=>{const s=getComputedStyle(e);return s.transitionDuration!=='0s'&&e.matches('a,button,article,summary,[role="button"],img,header,header *')}).map(e=>({selector:sel(e),text:e.textContent.trim().slice(0,70),section:headingOf(e),...cs(e)})),
      buttons:[...document.querySelectorAll('main button,header button,main summary')].map(e=>({text:e.textContent.trim(),aria:e.getAttribute('aria-label'),expanded:e.getAttribute('aria-expanded'),class:e.className})),
      forms:[...document.querySelectorAll('main form')].map(e=>({action:e.getAttribute('action'),method:e.getAttribute('method'),controls:[...e.querySelectorAll('input,select,textarea,button')].map(c=>({tag:c.tagName,type:c.type,name:c.name,placeholder:c.placeholder,label:c.getAttribute('aria-label'),text:c.tagName==='BUTTON'?c.textContent.trim():undefined,required:c.required}))})),
      videos:[...document.querySelectorAll('video')].map(e=>({src:e.currentSrc||e.getAttribute('src')||e.querySelector('source')?.src,autoplay:e.autoplay,loop:e.loop,muted:e.muted,paused:e.paused,controls:e.controls,readyState:e.readyState,section:headingOf(e)})),
      links:[...document.querySelectorAll('header a,footer a')].map(e=>({text:e.textContent.trim(),aria:e.getAttribute('aria-label'),href:e.getAttribute('href')})),
      fixed:all.filter(e=>['fixed','sticky'].includes(getComputedStyle(e).position)&&e.getBoundingClientRect().width>0).map(e=>({selector:sel(e),text:e.textContent.trim().slice(0,80),position:getComputedStyle(e).position}))};
    });
    data.status=response.status();data.mode=mode;
    if(core){
     const positions=await page.locator('main section').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().top+scrollY));
     if(!positions.length)positions.push(0,1500,3000);
     const scrollSamples=[];
     for(const y of positions){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(100);scrollSamples.push(await page.evaluate(()=>({y:scrollY,header:getComputedStyle(document.querySelector('header')).position,animations:document.getAnimations().map(a=>({name:a.animationName||null,state:a.playState,currentTime:typeof a.currentTime==='number'?Math.round(a.currentTime):String(a.currentTime),target:a.effect?.target?.className})).slice(0,60)})));}
     data.scrollSamples=scrollSamples;
     await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(250);
     await page.screenshot({path:path.join(root,'screenshots',name+'-'+mode+'.png'),fullPage:true,timeout:30000});
     data.screenshot='screenshots/'+name+'-'+mode+'.png';
     await page.screenshot({path:path.join(root,'screenshots',name+'-'+mode+'-top.png'),timeout:30000});
    }
    fs.writeFileSync(path.join(root,'runtime',name+'-'+mode+'.json'),JSON.stringify(data,null,2));results.push({url,mode,status:data.status,sections:data.sections.length,animations:data.animations.length,headingCount:data.headings.length,overflow:data.scrollWidth>data.width});
    console.log(JSON.stringify(results.at(-1)));
   }catch(e){results.push({url,mode,error:e.message});console.error(url,e.message);}
  }
 }
 fs.writeFileSync(path.join(root,'runtime-summary.json'),JSON.stringify(results,null,2));
 await context.close();await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
