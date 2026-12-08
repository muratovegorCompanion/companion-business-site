const partnerLogos=[
  ["Allianz","presentation-assets/insurers/allianz.jpg?v=4","https://www.allianz.ua/"],
  ["ARX","presentation-assets/insurers/arx.jpg?v=4","https://arx.com.ua/publichna-ta-finansova-informatsiya"],
  ["Colonnade","presentation-assets/insurers/colonnade.jpg?v=4","https://colonnade.com.ua/"],
  ["PZU","presentation-assets/insurers/pzu.jpg?v=4","https://www.pzu.com.ua/"],
  ["UNIQA","presentation-assets/insurers/uniqa.jpg?v=4","https://uniqa.ua/"],
  ["VUSO","presentation-assets/insurers/vuso.jpg?v=4","https://vuso.ua/"],
  ["Арсенал","presentation-assets/insurers/arsenal.jpg?v=4","https://arsenal-ic.ua/"],
  ["Євроінс","presentation-assets/insurers/euroins.png?v=4","https://euroins.com.ua/"],
  ["ЄСА","presentation-assets/insurers/esa.jpg?v=4","https://eia.com.ua/"],
  ["ЄТС","presentation-assets/insurers/ets.png?v=1","https://eurotravelins.com.ua/"],
  ["ІНГО","presentation-assets/insurers/ingo.jpg?v=4","https://ingo.ua/publichna-ta-finansova-informacziya"],
  ["Княжа","presentation-assets/insurers/knyazha.jpg?v=4","https://kniazha.ua/"],
  ["Країна","presentation-assets/insurers/kraina.jpg?v=4","https://krayina.com/"],
  ["Оранта","presentation-assets/insurers/oranta.png?v=1","https://oranta.ua/"],
  ["Перша","presentation-assets/insurers/persha.png?v=4","https://persha.ua/dlja-vas/"],
  ["СГ «ТАС»","presentation-assets/insurers/tas.jpg?v=4","https://sgtas.ua/company/"],
  ["СК «ТАС»","presentation-assets/insurers/tas-life.png?v=4","https://taslife.com.ua/"],
  ["Трансмагістраль","presentation-assets/insurers/transmagistral.jpg?v=4","https://www.transmagistral.com.ua/"],
  ["Універсальна","presentation-assets/insurers/universalna.jpg?v=4","https://universalna.com/"],
  ["УСГ","presentation-assets/insurers/usg.jpg?v=4","https://www.usg.ua/about/"]
];
const shell=(content,kicker="")=>`<section class="section"><div class="shell">${kicker?`<p class="section-kicker">${kicker}</p>`:""}${content}</div></section>`;
function presentation(file,title){return `<iframe class="presentation-frame" src="${file}" title="${title}"></iframe>`}
function services(){return presentation("services.html","Сервіси Компаньйон")}
function dms(){return presentation("dms.html","Медичне страхування для бізнесу")}
function partners(){return `${shell(`<h1 class="section-title">Наші партнери</h1><p class="lead">Страхове бюро Компаньйон не володіє прямо або опосередковано частками чи акціями у статутному капіталі перелічених партнерів зі страхування та перестрахування. Також жоден із перелічених партнерів не володіє частками у статутному капіталі СБ Компаньйон.</p><div class="partner-grid">${partnerLogos.map(([name,src,url])=>`<article class="partner-card"><img src="${src}" alt="${name}"><a href="${url}" target="_blank" rel="noreferrer">ІНФОРМАЦІЯ ПРО СТРАХОВУ КОМПАНІЮ ↗</a></article>`).join("")}</div>`)}`}
function app(){return `<iframe class="app-frame" src="app.html" title="Презентація застосунку Компаньйон"></iframe>`}
const params=new URLSearchParams(location.search);
const movedPages={about:"about.html",contacts:"contacts.html",services:"services.html"};
const requested=params.get("page")||"home";
if(movedPages[requested])location.replace(movedPages[requested]);
const page=movedPages[requested]?"home":requested; const embed=params.get("embed")==="1"; const main=document.querySelector("main");
const homePage=()=>window.CompanionHome?.render()||"";
const pages={home:homePage,services,dms,partners,app};
// about.html і contacts.html мають власну розмітку — скрипт заповнює лише порожній слот.
const isRenderSlot=params.has("page")||main.children.length===0;
if(isRenderSlot)main.innerHTML=(pages[page]||homePage)();
const siteNav=document.querySelector('.site-nav');
// Активний пункт меню: раніше стан ставився вручну тільки для «Про нас»,
// через що «Послуги» ніколи не підсвічувались і не піднімались.
const setNavActive=(link,active)=>{
  if(!link)return;
  link.classList.toggle('nav-active',active);
  if(active){
    link.setAttribute('aria-current','page');
    link.style.setProperty('transform','translateY(-4px)','important');
    link.style.setProperty('color','#245dce','important');
    link.style.setProperty('border-bottom','2px solid #245dce','important');
  }else{
    link.removeAttribute('aria-current');
    link.style.removeProperty('transform');
    link.style.removeProperty('color');
    link.style.removeProperty('border-bottom');
  }
};
const syncNav=()=>{
  siteNav?.querySelectorAll('a[data-page]').forEach(link=>setNavActive(link,link.dataset.page===page));
  // Коли активний пункт із data-page, «Головна» більше не підсвічена:
  // інакше на ?page=services горіли обидва.
  if(page!=='home'){
    const home=siteNav?.querySelector('a[href="/"]');
    if(home){ home.removeAttribute('aria-current'); home.classList.remove('nav-active');
      ['transform','color','border-bottom'].forEach(k=>home.style.removeProperty(k)); }
  }
  setNavActive(siteNav?.querySelector('a[data-section="solutions"]'),page==='home'&&location.hash==='#solutions');
};
syncNav();
window.addEventListener('hashchange',syncNav);
if(isRenderSlot)document.title={home:"Страхове бюро «Компаньйон» — страхування для бізнесу",services:"Сервіси — Компаньйон",dms:"Медичне страхування — Компаньйон",partners:"Страхові компанії — Компаньйон",about:"Про нас — Компаньйон",contacts:"Контакти — Компаньйон",app:"Застосунок — Компаньйон"}[page]||document.title;
if(embed){document.body.classList.add("embed-mode");document.querySelector(".site-header")?.remove();document.querySelector(".site-footer")?.remove()}

const presentationFrame=document.querySelector(".presentation-frame");
if(presentationFrame){
  let observer;
  const sizeFrame=()=>{
    observer?.disconnect();
    try{
      const doc=presentationFrame.contentDocument;
      if(!doc?.body)return;
      const update=()=>{
        const height=Math.ceil(doc.body.getBoundingClientRect().height);
        if(height>0)presentationFrame.style.height=height+"px";
      };
      observer=new ResizeObserver(update);
      observer.observe(doc.body);
      update();
    }catch(error){/* Cross-origin destinations retain normal iframe scrolling. */}
  };
  presentationFrame.addEventListener("load",sizeFrame);
  sizeFrame();
}

// Уточнення з форми (поля з data-detail) і джерело візиту воркер окремо
// не приймає, тож складаємо їх у текст задачі — так вони доїдуть до
// Telegram без зміни воркера. Приховані поля (інший напрямок) пропускаємо.
function companionLeadBody(form){
  const data=Object.fromEntries(new FormData(form));
  const details={};
  form.querySelectorAll('[data-detail]').forEach(el=>{
    if(el.closest('[hidden]'))return;
    const v=el.type==='checkbox'?(el.checked?el.value:''):el.value.trim();
    if(v)(details[el.dataset.detail]=details[el.dataset.detail]||[]).push(v);
  });
  const lines=Object.entries(details).map(([k,v])=>`${k}: ${v.join(', ')}`);
  Object.keys(data).forEach(k=>{if(k.startsWith('d_'))delete data[k];});
  const source=window.companionLeadSource?window.companionLeadSource():'';
  if(source)lines.push(`Джерело: ${source}`);
  if(lines.length)data.message=[lines.join('\n'),data.message].filter(Boolean).join('\n\n').slice(0,2000);
  return data;
}

// Заявки: один обробник на всі форми сайту. Форма позначається класом
// .b-meeting-form і несе приховане поле source, щоб у заявці було видно,
// звідки вона прийшла.
(function initCompanionForms(){
  const ALLOWED=[];
  // Домен сайту не на Cloudflare, тож воркер живе на *.workers.dev.
  // Приймаємо тільки наш воркер за іменем, а не будь-що на цьому хості.
  const isOurWorker=o=>/^https:\/\/companion-meeting-form\.[a-z0-9-]+\.workers\.dev$/.test(o);
  const endpoint=document.documentElement.dataset.meetingEndpoint;
  document.querySelectorAll('form.b-meeting-form').forEach(form=>{
    const status=form.querySelector('.b-form-status');
    const button=form.querySelector('button[type="submit"]');
    const contact=form.elements.contact;
    if(!endpoint){
      button.disabled=true;
      if(status)status.textContent='Онлайн-запис ще не відкрито. Щоб погодити зустріч, зателефонуйте: +38 (050) 145 2605.';
    }
    contact?.addEventListener('input',()=>contact.setCustomValidity(''));
    // Під обраний напрямок показуємо своє уточнююче поле, решту ховаємо.
    const topic=form.elements.interest,details=form.querySelector('[data-details]');
    const syncDetails=()=>{if(!details||!topic)return;
      details.querySelectorAll('[data-for]').forEach(el=>{const f=el.dataset.for;el.hidden=f!=='current'&&f!==topic.value;});};
    topic?.addEventListener('change',syncDetails);
    form.addEventListener('reset',()=>setTimeout(syncDetails));
    syncDetails();
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if(contact){
        const v=contact.value.trim();
        const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        const digits=v.replace(/\D/g,'');
        const phone=/^\+?[\d\s().-]+$/.test(v)&&digits.length>=10&&digits.length<=15;
        contact.setCustomValidity(email||phone?'':'Вкажіть коректний email або номер телефону з кодом країни.');
      }
      if(!form.reportValidity()){
        // Поле, що не пройшло, злегка здригається — видно, де саме помилка
        const bad=form.querySelector(':invalid');
        if(bad){bad.classList.remove('m-shake');void bad.offsetWidth;bad.classList.add('m-shake');}
        return;
      }
      if(!endpoint){
        if(status)status.textContent='Заявку не надіслано. Щоб погодити зустріч, зателефонуйте: +38 (050) 145 2605.';
        return;
      }
      button.disabled=true; form.setAttribute('aria-busy','true');
      if(status)status.textContent='Надсилаємо ваш запит…';
      try{
        const target=new URL(endpoint,location.href);
        const trusted=target.origin===location.origin||ALLOWED.includes(target.origin)||isOurWorker(target.origin);
        if(!trusted||target.protocol!=='https:')throw new Error('Untrusted endpoint');
        const response=await fetch(target,{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify(companionLeadBody(form)),signal:AbortSignal.timeout(15000)});
        if(!response.ok)throw new Error('Delivery failed');
        const result=await response.json();
        if(result.accepted!==true)throw new Error('Delivery not confirmed');
        if(status){status.textContent='Дякуємо! Ми отримали ваш запит і зв’яжемося з вами.';
          const ok=document.createElement('span');ok.className='m-check';ok.setAttribute('aria-hidden','true');status.prepend(ok);}
        // Заявка дійсно доїхала до воркера — тільки тепер рахуємо її
        // як конверсію в Google Ads (див. analytics.js).
        if(window.companionLead)window.companionLead();
        form.reset();
      }catch{
        if(status)status.textContent='Не вдалося надіслати запит. Ваші дані залишилися у формі. Спробуйте ще раз або зателефонуйте: +38 (050) 145 2605.';
        form.classList.remove('m-shake');void form.offsetWidth;form.classList.add('m-shake');
      }finally{ button.disabled=false; form.removeAttribute('aria-busy'); }
    });
  });
})();

// Цифри «розкручуються» з нуля, коли блок з'являється на екрані.
// Справжнє число лежить у розмітці: якщо скрипт не спрацює або людина
// просила менше руху, вона побачить значення, а не нуль.
(function initCounters(){
  const nodes=[...document.querySelectorAll('[data-count]')];
  if(!nodes.length) return;
  const fmt=new Intl.NumberFormat('uk-UA');
  const paint=(el,v)=>{
    const suffix=el.dataset.suffix||'';
    el.textContent=fmt.format(v);
    if(suffix){ const sp=document.createElement('span'); sp.textContent=suffix; el.append(sp); }
  };
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still||!('IntersectionObserver' in window)) return;
  const run=el=>{
    const to=Number(el.dataset.count); if(!Number.isFinite(to)) return;
    const dur=Math.min(1100, 380+Math.log10(Math.max(to,1))*260);
    const t0=performance.now();
    const tick=now=>{
      const k=Math.min((now-t0)/dur,1);
      paint(el, Math.round(to*(1-Math.pow(1-k,3))));
      if(k<1) requestAnimationFrame(tick);
    };
    paint(el,0); requestAnimationFrame(tick);
  };
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ run(e.target); io.unobserve(e.target); }
  }),{threshold:.4});
  nodes.forEach(n=>io.observe(n));
})();

/* Слайдер відгуків: гортання нативне (scroll-snap), кнопки лише
   підштовхують доріжку й показують, на якій картці ми стоїмо. */
(function initVoices(){
  const track=document.querySelector('.b-voices-track');
  if(!track) return;
  const slides=[...track.children];
  const box=track.closest('.b-voices');
  const counter=box?.querySelector('.b-voices-count b');
  const buttons=[...(box?.querySelectorAll('.b-voices-btn')||[])];
  if(!slides.length) return;
  const current=()=>{
    const x=track.scrollLeft;
    let best=0, dist=Infinity;
    slides.forEach((el,i)=>{
      const d=Math.abs(el.offsetLeft-track.offsetLeft-x);
      if(d<dist){ dist=d; best=i; }
    });
    return best;
  };
  const EDGE=4;
  const atEndNow=()=>track.scrollLeft>=track.scrollWidth-track.clientWidth-EDGE;
  const atStartNow=()=>track.scrollLeft<=EDGE;
  const step=()=>{
    const a=slides[0].getBoundingClientRect();
    const b=slides[1]?.getBoundingClientRect();
    return b ? b.left-a.left : a.width;
  };
  const sync=()=>{
    const atStart=atStartNow();
    const atEnd=atEndNow();
    // видно дві картки одразу, тож показуємо діапазон: «3–4 / 7».
    // Один номер тут брехав би — остання картка ніколи не стає лівою.
    if(counter){
      const seen=Math.max(1, Math.round(track.clientWidth/step()));
      let first=atEnd ? slides.length-seen+1 : current()+1;
      first=Math.min(Math.max(1,first), slides.length-seen+1);
      const last=Math.min(slides.length, first+seen-1);
      counter.textContent = last>first ? `${first}–${last}` : String(first);
    }
  };
  // з кінця йдемо на початок, з початку — в кінець: стрічка замкнена
  const goTo=x=>track.scrollTo({left:x});
  const maxX=()=>track.scrollWidth-track.clientWidth;
  buttons.forEach(b=>b.addEventListener('click',()=>{
    const dir=Number(b.dataset.dir);
    if(dir>0 && atEndNow()) return goTo(0);
    if(dir<0 && atStartNow()) return goTo(maxX());
    track.scrollBy({left: step()*dir});
  }));

  // те саме для пальця й колеса: доштовхнув за край — повернувся до першого
  let push=0, idle;
  const nudge=delta=>{
    if(delta>0 && atEndNow()) push+=delta;
    else if(delta<0 && atStartNow()) push-=delta;
    else push=0;
    if(push>110){ push=0; goTo(atStartNow() ? maxX() : 0); }
    clearTimeout(idle); idle=setTimeout(()=>{push=0;},400);
  };
  track.addEventListener('wheel',e=>{
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY)) nudge(e.deltaX);
  },{passive:true});
  let touchX=null;
  track.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;},{passive:true});
  track.addEventListener('touchmove',e=>{
    if(touchX===null) return;
    const x=e.touches[0].clientX; nudge(touchX-x); touchX=x;
  },{passive:true});
  track.addEventListener('touchend',()=>{touchX=null;},{passive:true});
  let raf;
  track.addEventListener('scroll',()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(sync); },{passive:true});
  addEventListener('resize',sync);
  sync();
})();
