'use strict';
const services = [
  [
    "Окна",
    "Окна из ПВХ и алюминия",
    "Подберём профиль и стеклопакет под ваш дом. Для цветного фасада можно заказать ламинацию с одной или обеих сторон.",
    [
      "Профили с 3, 5 или 6 камерами",
      "Тонировка и энергосберегающие стёкла",
      "Подоконники, откосы, отливы и москитные сетки",
      "Остекление веранд и тамбуров"
    ]
  ],
  [
    "Двери",
    "Входные двери",
    "По размеру проёма изготовим и установим дверь из ПВХ или алюминия. Также монтируем сейф-двери.",
    [
      "Глухие полотна и варианты со стеклом",
      "Входные группы и стеклянные перегородки",
      "Отделка панелями ПВХ и МДФ"
    ]
  ],
  [
    "Балконы и лоджии",
    "Балконы и лоджии",
    "Остеклим балкон и выполним отделку снаружи и внутри. Расскажите, как хотите использовать пространство, и мы предложим подходящий вариант.",
    [
      "Балконные блоки с окном и дверью",
      "Остекление по размерам проёма",
      "Внутренняя и наружная обшивка"
    ]
  ],
  [
    "Гаражные ворота",
    "Гаражные ворота",
    "Подберём секционные ворота под проём гаража. При замере проверим, хватит ли места для направляющих и подъёма полотна.",
    [
      "Замер проёма и монтаж",
      "Подбор цвета полотна",
      "По запросу — электропривод и пульты"
    ]
  ],
  [
    "Ремонт окон",
    "Ремонт и регулировка",
    "Если из окна дует, ручка заедает или створка цепляет раму, опишите проблему мастеру. Уточним, какие работы нужны в вашем случае.",
    [
      "Настройка прижима створок",
      "Замена изношенного уплотнителя",
      "Ремонт и замена фурнитуры"
    ]
  ],
  [
    "Жалюзи и шторы",
    "Жалюзи и рулонные шторы",
    "Для кухни, спальни или офиса подберём материал по цвету, фактуре и тому, сколько света вы хотите оставить в комнате.",
    [
      "Вертикальные жалюзи",
      "Рулонные шторы на створки",
      "Плотные ткани блэкаут для затемнения"
    ]
  ]
];
const projects = [
  [
    "Балконы",
    "Обшивка балкона",
    "Остекление и наружная отделка на фасаде жилого дома.",
    [
      "balcony",
      "balcony-front"
    ]
  ],
  [
    "Окна",
    "Окна в коттедже",
    "Тёмный профиль на фоне светлых стен из блоков.",
    [
      "cottage",
      "cottage-front"
    ]
  ],
  [
    "Двери",
    "Входная дверь",
    "Дверь с боковыми секциями и вертикальными стеклянными вставками.",
    [
      "frontdoor"
    ]
  ],
  [
    "Балконы",
    "Лоджия изнутри",
    "Белые рамы и отделка панелями под окнами и на потолке.",
    [
      "loggia",
      "loggia-inside",
      "loggia-end"
    ]
  ],
  [
    "Окна",
    "Окна в срубе",
    "Два двустворчатых окна в стене из оцилиндрованного бревна.",
    [
      "loghouse"
    ]
  ],
  [
    "Другое",
    "Перегородка в школе",
    "Шестиметровая конструкция из алюминиевого профиля со стеклянным заполнением.",
    [
      "glass"
    ]
  ],
  [
    "Двери",
    "Входная группа",
    "Вход в здание из тёплого алюминиевого профиля.",
    [
      "entrance"
    ]
  ],
  [
    "Другое",
    "Жалюзи в офисе",
    "Вертикальные ламели в двух помещениях. Можно подобрать оттенок и плотность ткани.",
    [
      "blinds",
      "blinds-cocoa"
    ]
  ],
  [
    "Окна",
    "Остекление дома",
    "Белый профиль REHAU Grazio и декоративная раскладка внутри стеклопакета.",
    [
      "window-winter",
      "window-winter2"
    ]
  ],
  [
    "Другое",
    "Матовая перегородка",
    "Перегородка с дверью и матовым стеклом, которое скрывает помещение от посторонних глаз.",
    [
      "frost"
    ]
  ],
  [
    "Другое",
    "Шкаф под окном",
    "Две распашные створки для ниши под кухонным подоконником.",
    [
      "niche",
      "niche-open"
    ]
  ],
  [
    "Другое",
    "Варианты фурнитуры",
    "Образцы ручек. Оттенок можно подобрать под цвет профиля и фурнитуры в комнате.",
    [
      "handles",
      "handles2"
    ]
  ]
];

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const mast = $('#mast');
const menu = $('.menu');
const hero = $('.hero');
function setMenu(open) {
  if (mast.classList.contains('open') === open) return;
  mast.classList.toggle('open', open);
  $('#nav').inert = !open;
  $('.dock').inert = open;
  $('main').inert = open;
  $('footer').inert = open;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setMenu(!mast.classList.contains('open')));
document.addEventListener('click', event => {
  if (event.target.closest('#nav a,#nav button')) setMenu(false);
});
const rail=$('.rail');
const railItems=all('.rail a');
const sections=railItems.map(link=>$(link.hash));
const marker=$('.rail span');
let inView,queued=false;
function updateHeader(force=false){
  queued=false;
  const shown=scrollY > hero.offsetHeight * .74;
  mast.classList.toggle('scrolled',shown);
  if(!shown)return;
  const last=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  const visible=sections.filter(section=>section.getBoundingClientRect().top<=innerHeight*.42).pop() || $('#services');
  const currentNav=railItems[sections.indexOf(last?$('footer'):visible)];
  if(force||currentNav!==inView){
    inView=currentNav;
    railItems.forEach(a=>a.removeAttribute('aria-current'));
    inView.setAttribute('aria-current','location');
    marker.style.setProperty('--item-width', inView.offsetWidth+'px');
    marker.style.setProperty('--offset', inView.offsetLeft+'px');
  }
}
function layout(){
  const poster=$('.poster');
  poster.style.setProperty('--copy',(poster.offsetHeight-$('.identity').offsetTop)+'px');
  updateHeader(true);
}
layout();
document.fonts.ready.then(layout);
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>updateHeader())}}, {passive:true});
window.addEventListener('resize',layout);
new ResizeObserver(layout).observe($('.identity'));
const clock=new Intl.DateTimeFormat('ru-RU',{timeZone:'Asia/Yekaterinburg',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function localTime(){$('.clock time').textContent=clock.format(new Date());}
localTime();
setInterval(localTime,15000);
const prefersMotion=matchMedia('(prefers-reduced-motion:no-preference)');
if ('IntersectionObserver' in window && prefersMotion.matches) {
  const appear=new IntersectionObserver(changes=>{
    changes.forEach(change=>{
      if(!change.isIntersecting)return;
      const element=change.target;
      element.classList.remove('pending');
      appear.unobserve(element);
      setTimeout(()=>{element.classList.remove('reveal');element.style.removeProperty('--delay')},1050);
    });
  },{rootMargin:'0px 0px 28px 0px'});
  all('.section-top,.tile,.steps li,.house,.case,.filters,.gallery,.cta h2,.faq h2,.questions details,.direct,.contact-form,.footer-title').forEach(element=>{
    if(element.getBoundingClientRect().top<innerHeight)return;
    const pos=[...element.parentElement.children].indexOf(element);
    if(element.matches('.tile,.steps li,details'))element.style.setProperty('--delay', ((pos%3)*70)+'ms');
    element.classList.add('reveal','pending');
    appear.observe(element);
  });
  const visibility=new IntersectionObserver(([entry])=>hero.classList.toggle('stop', !entry.isIntersecting));
  visibility.observe(hero);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mast.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
all('[data-season]').forEach(button => button.addEventListener('click', () => {
  $('.house').classList.toggle('snowy', button.dataset.season === 'winter');
  all('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));

const service = $('#service-dialog');
const booking = $('#booking');
const maxDialog = $('#messenger');
const viewer = $('#viewer');
const request = $('#request');
const town = $('#town');
const prepared = $('.prepared');
const sms = $('#sms');

function show(dialog){
  const current = $('dialog[open]');
  if (current) current.close();
  dialog.showModal();
  dialog.scrollTop = 0;
}
all('dialog').forEach(dialog=>{
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click', e=>{
    if(e.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
  });
});
$('[data-pick]').addEventListener('click',()=>show($('#picker')));
all('[data-service]').forEach(button => button.addEventListener('click', () => {
  const idx=button.dataset.service;
  const [,title,description,options]=services[idx];
  $('.service-image .art').className='art a'+idx;
  $('#service-name').textContent=title;
  $('#service-dialog p').textContent=description;
  $('.options').replaceChildren(...options.map(text => {
    const li=document.createElement('li');
    li.textContent=text;
    return li;
  }));
  $('#service-book').onclick=()=>openBooking(idx);
  $('#service-book').lastChild.textContent=idx==='4'?'Обсудить ремонт':'Записаться на замер';
  show(service);
}));

const slot = $('#slot');
function message(){
  const place = town.value.trim();
  const when = slot.value.trim();
  const task = request.value==='4'?'Хочу обсудить ремонт окна и договориться о выезде мастера.':
    request.value==='6'?'Хочу проконсультироваться и договориться о выезде мастера.':
    'Хочу записаться на замер. Интересуют '+['окна','двери','остекление и отделка балкона','гаражные ворота','','жалюзи или рулонные шторы'][request.value]+'.';
  return 'Здравствуйте! '+task+(place?' Населённый пункт — '+place+'.':'')+(when?' Мне удобно '+when+'. Вы сможете приехать в это время?':' Когда вам будет удобно?');
}
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel'&& navigator.maxTouchPoints>1);
function prepareSms(){
  sms.href = 'sms:+79024411057'+(ios?'&':'?')+'body='+encodeURIComponent(message());
  $('#f-sms').href=sms.href;
  $('#booking-title').textContent=request.value==='4'?'Вызов мастера':'Запись на замер';
}
function openBooking(idx){
  if(idx!==undefined && idx!=='') request.value=$('#f-request').value=idx;
  prepareSms();
  show(booking);
}
for (const field of [request,town,slot]){
  const other=$('#f-'+field.id);
  for(const name of ['input','change']){
    field.addEventListener(name,()=>{other.value=field.value;prepareSms()});
    other.addEventListener(name,()=>{field.value=other.value;prepareSms()});
  }
}
prepareSms();
all('[data-book]').forEach(button => button.addEventListener('click',()=>openBooking(button.dataset.book)));
function openMax(withMessage,text=message()){
  prepared.hidden=!withMessage;
  $('.prepared p').textContent=withMessage?text:'';
  show(maxDialog);
}
all('[data-max]').forEach(button=>button.addEventListener('click',()=>openMax(false)));
$('#to-max').addEventListener('click',()=>openMax(true));
$('#f-to-max').addEventListener('click',()=>openMax(true));
all('[data-copy]').forEach(button=>{
  const number=button.dataset.copy==='number';
  const label=button.querySelector(number?'small':'span');
  label.setAttribute('aria-live','polite');
  const original=label.textContent;
  let timeout;
  button.addEventListener('click',async ()=>{
    const text=number?'+79024411057':$('.prepared p').textContent;
    let ok=false;
    try {
      await navigator.clipboard.writeText(text);
      ok=true;
    } catch {
      const area=document.createElement('textarea');
      area.value=text;
      area.style.cssText='position:fixed;opacity:0;top:0';
      maxDialog.append(area);
      area.select();
      try{ok=document.execCommand('copy')}catch{}
      area.remove();
      button.focus();
    }
    if(!ok){
      const range=document.createRange();
      range.selectNodeContents(number?button.querySelector('span'):$('.prepared p'));
      const selection=getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    label.textContent=ok?'Скопировано':'Выделено для копирования';
    clearTimeout(timeout);
    timeout=setTimeout(()=>{label.textContent=original},2400);
  });
});

const compare=$('.comparison');
const slider=$('.comparison input');
function comparePhotos(){
  compare.style.setProperty('--pos',slider.value+'%');
  $('.start').hidden=slider.value<25;
  $('.end').hidden=slider.value>75;
  slider.setAttribute('aria-valuetext','Монтаж '+slider.value+' процентов, результат '+(100-slider.value)+' процентов');
}
slider.addEventListener('input',comparePhotos);
comparePhotos();
const more=$('.more');
const gallery=$('#gallery');
const filters=$('.filters');
let active='Все';
let expanded=false;
let photos=[];
let current=0;
function renderProjects(){
  const matching=projects.filter(p=>active==='Все'||p[0]===active);
  const items=expanded?matching:matching.slice(0,4);
  photos=matching.flatMap(([,name,description,images])=>images.map((img,index)=>({name,description,img,index})));
  gallery.replaceChildren(...items.map(([,name,,images])=>{
    const button=document.createElement('button');
    button.className='shot';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label','Смотреть фотографии. '+name);
    button.innerHTML='<img loading="lazy" alt="" src="assets/'+images[0]+'.webp"><span>'+name+'</span><svg class="icon" aria-hidden="true"><use href="#zoom"></use></svg>';
    button.addEventListener('click',()=>{
      renderPhoto(photos.findIndex(photo=>photo.img===images[0]));
      show(viewer);
    });
    return button;
  }));
  more.hidden=matching.length<=4;
  more.setAttribute('aria-expanded',String(expanded));
  more.querySelector('span').textContent=expanded?'Свернуть':'Ещё работы';
  [...filters.children].forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===active)));
}
['Все','Окна','Двери','Балконы','Другое'].forEach(category=>{
  const button=document.createElement('button');
  button.textContent=category;
  button.addEventListener('click',()=>{
    active=category;
    expanded=active!=='Все';
    renderProjects();
    button.scrollIntoView({block:'nearest',inline:'nearest'});
  });
  filters.append(button);
});
more.addEventListener('click',()=>{
  expanded=!expanded;
  renderProjects();
  if (!expanded) filters.scrollIntoView({block:'start'});
  else {
    gallery.children[4]?.focus({preventScroll:true});
    gallery.children[4]?.scrollIntoView({block:'nearest'});
  }
});
renderProjects();
function renderPhoto(position){
  current=(position+photos.length)%photos.length;
  const photo=photos[current];
  $('#large').src='assets/'+photo.img+'.webp';
  $('#large').alt=photo.name+', фото '+(photo.index+1);
  $('#caption').textContent=photo.name;
  $('.caption p').textContent=photo.description;
  $('#position').textContent=(current+1)+' / '+photos.length;
}
$('.next').addEventListener('click',()=>renderPhoto(current+1));
$('.prev').addEventListener('click',()=>renderPhoto(current-1));
viewer.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight')renderPhoto(current+1);
  if(event.key==='ArrowLeft')renderPhoto(current-1);
});
let touch;
viewer.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
viewer.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  const dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)renderPhoto(current+(dx<0?1:-1));
  touch=null;
},{passive:true});

