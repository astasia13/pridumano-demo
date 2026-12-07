if(document.querySelector("#first")){const mobileContent=document.querySelector("#first").cloneNode(true);mobileContent.removeAttribute("id");document.querySelector(".mobile-content").append(mobileContent);
const tabs=[...document.querySelectorAll('[role=tab]')];const colors=['var(--green)','var(--lav)','var(--blue)'];function select(i){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1});document.querySelector('.projects').style.setProperty('--active',colors[i]);document.querySelector('#panel').setAttribute('aria-labelledby',tabs[i].id);document.querySelector('#first').hidden=i!==0;document.querySelector('#pending').hidden=i===0}tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{let j=({ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2})[e.key];if(j!==undefined){e.preventDefault();select(j);tabs[j].focus()}})});}
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.onclick=()=>{nav.hidden=!nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden))};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.focus()}});document.querySelectorAll('[data-dialog]').forEach(b=>b.onclick=()=>{document.querySelector('#dialog-title').textContent='Скоро здесь будет личный кабинет придумщика.';document.querySelector('dialog').showModal()});

document.querySelector("dialog .close").onclick=()=>document.querySelector("dialog").close();
if(document.querySelector(".pip video")){const mascot=document.querySelector('.pip video');const motion=matchMedia('(prefers-reduced-motion: reduce)');function syncMascot(){if(motion.matches){mascot.pause();mascot.parentElement.classList.remove('is-playing')}else{mascot.play().catch(()=>{})}}mascot.addEventListener('playing',()=>{if(!motion.matches)mascot.parentElement.classList.add('is-playing')});mascot.addEventListener('error',()=>mascot.parentElement.classList.remove('is-playing'));motion.addEventListener('change',syncMascot);syncMascot();}

// Keep dropdown width and left edge aligned to the login button.
(()=>{const login=document.querySelector(".login"),nav=document.querySelector("#nav"),header=document.querySelector("header");function align(){const a=login.getBoundingClientRect(),h=header.getBoundingClientRect();nav.style.width=a.width+"px";nav.style.left=(a.left-h.left)+"px";nav.style.right="auto";}new ResizeObserver(align).observe(login);new ResizeObserver(align).observe(header);align();})();
for(const c of document.querySelectorAll('.carousel')){let i=0;const slides=[...c.querySelectorAll('.slide')],buttons=c.querySelectorAll('button');function show(j){i=(j+slides.length)%slides.length;slides.forEach((s,k)=>s.hidden=k!==i);c.querySelector('.carousel-controls span').textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}buttons[0].onclick=()=>show(i-1);buttons[1].onclick=()=>show(i+1)}
const detail = document.querySelector('#detail');
if (detail) {
  // Mobile disclosure content follows the Figma frames; never clone or paginate desktop markup.
  const text = {"89:51": "ПРОБЛЕМЫ ДЕТЕЙ, КОТОРЫЕ МЫ РЕШАЕМ", "89:52": "Детям скучно, а фантазии некуда деться", "89:54": "«", "89:55": "«Мне часто бывает скучно. Не знаю, что делать»", "89:56": "Аня, 8 лет", "89:58": "«", "89:59": "«Мне нравится придумывать. Я всегда ищу что-то интересное»", "89:60": "Максим, 7 лет", "89:61": "Детям не хватает задач, где можно придумывать, взрослых, которые покажут, как это делать, и веры в свои силы.", "89:62": "ПРОБЛЕМЫ РОДИТЕЛЕЙ, КОТОРЫЕ МЫ РЕШАЕМ", "89:63": "Родители волнуются за будущее детей", "89:65": "«", "89:66": "«Мир так быстро меняется, я волнуюсь за будущее Риты»", "89:67": "Мама Риты", "89:69": "«", "89:70": "«У соседей ребёнок постоянно что-то придумывает. Это так круто»", "89:71": "Мама Марка", "89:72": "Родители видят, что умение придумывать становится главным навыком, но не знают, где ему научиться.", "182:50": "01 / 02 Листайте", "89:74": "ПОЧЕМУ МЫ УЧИМ ИДЕЯМ", "89:78": "ПОЧЕМУ МЫ УЧИМ ИДЕЯМ", "89:79": "ИИ берёт на себя исполнение", "89:80": "60–70%", "89:81": "рабочего времени сотрудников уходит на задачи, которые генеративный ИИ и другие технологии уже могут автоматизировать", "89:82": "McKinsey Global Institute, 2023", "89:83": "−40%", "89:84": "времени и +18% к качеству: так меняется работа специалистов над текстами, когда им помогает ChatGPT", "89:85": "Noy & Zhang, MIT, журнал Science, 2023", "89:86": "Сделать что-то становится всё проще. Решить, что именно стоит делать, остаётся задачей человека.", "89:88": "ПОЧЕМУ МЫ УЧИМ ИДЕЯМ", "89:89": "Ценность смещается к идеям", "89:90": "WEF · 2025", "89:91": "Работодатели ждут роста", "89:92": "Креативное мышление — среди навыков, чья важность будет расти до 2030 года. Опрошено более 1000 работодателей.", "89:93": "OECD PISA · 2022", "89:94": "Школы начали его измерять", "89:95": "Впервые проверили креативное мышление 15-летних в 64 странах — наравне с математикой и чтением.", "89:96": "Sci. Adv. · 2024", "89:97": "Оригинальность в дефиците", "89:98": "С подсказками ИИ тексты становятся лучше, но всё больше похожи друг на друга. Оригинальная идея становится редкостью.", "89:100": "ПОЧЕМУ МЫ УЧИМ ИДЕЯМ", "89:101": "Креативная экономика растёт", "89:102": "$1,7 трлн", "89:103": "мировой экспорт креативных услуг в 2024 году. С 2010 года он вырос более чем вдвое", "89:104": "UNCTAD, 2025", "89:105": "4,1% ВВП", "89:106": "доля креативных индустрий в экономике России в 2024 году. В секторе занято около 5,4 млн человек", "89:107": "Росстат; А. Новак, 2025", "89:108": "6% ВВП", "89:109": "цель к 2030 году по доле креативных индустрий в экономике. Под неё создают систему господдержки", "89:110": "Указ № 309, 2024", "89:111": "Ей нужны люди, которые умеют придумывать.", "103:36": "01 / 03 Листайте", "89:113": "ЧЕМУ МЫ УЧИМ", "89:114": "Мета-креативность", "89:115": "Умение осознанно использовать креатив в прикладных задачах", "89:116": "Не творчество ради творчества, а творчество с целью", "89:120": "01", "89:121": "Меняет восприятие", "89:122": "Помогает по-новому увидеть мир и его задачи", "89:124": "02", "89:125": "Меняет жизнь к лучшему", "89:126": "Даёт силы менять то, что не нравится, в себе и вокруг", "89:128": "03", "89:129": "Решает задачи лучше", "89:130": "Эффективнее и оригинальнее привычных способов", "103:43": "01 / 03 Листайте", "89:132": "КАК ПОМОГАЕТ ОСОЗНАННАЯ КРЕАТИВНОСТЬ", "89:136": "КАК ПОМОГАЕТ ОСОЗНАННАЯ КРЕАТИВНОСТЬ · 01", "89:137": "Меняет восприятие задачи", "89:138": "ИССЛЕДОВАНИЕ: Getzels, Csikszentmihalyi · The Creative Vision, 1976", "89:140": "31 студент", "89:141": "Будущие художники за час рисовали натюрморт. Одни сразу брались за рисунок, другие долго искали, что именно изобразить.", "89:142": "Работы тех, кто искал задачу, критики признали более оригинальными. Через 5 лет они были успешнее в искусстве, а из 11 хуже всех искавших 8 его бросили.", "89:143": "ЧТО ЭТО ЗНАЧИТ", "89:144": "Сначала разобраться, в чём на самом деле задача, и только потом искать решение. Кто тратит время на поиск и формулировку проблемы, находит идеи сильнее.", "89:145": "В «ПРИДУМАНО»", "89:146": "Шаг «Повод»: ребёнок сначала ищет, зачем нужна идея и что она решает.", "89:148": "КАК ПОМОГАЕТ ОСОЗНАННАЯ КРЕАТИВНОСТЬ · 02", "89:149": "Меняет жизнь к лучшему", "89:150": "ИССЛЕДОВАНИЕ: Oishi · Stanford, 2012 · курс Designing Your Life", "89:152": "42 студента", "89:153": "10 недель применяли дизайн-мышление к планированию своей жизни. Их сравнили с 62 студентами без курса.", "89:154": "У прошедших курс выросла уверенность в своих силах и снизилась тревога о карьере. У остальных за то же время стало больше ложных убеждений о будущем.", "89:155": "ЧТО ЭТО ЗНАЧИТ", "89:156": "Подходить к своей жизни как к задаче, которую можно исследовать и улучшать: придумывать варианты, пробовать и выбирать лучший.", "89:157": "В «ПРИДУМАНО»", "89:158": "Тот же цикл — повод, идея, проверка — ребёнок учится применять к своим задачам.", "89:160": "КАК ПОМОГАЕТ ОСОЗНАННАЯ КРЕАТИВНОСТЬ · 03", "89:161": "Решает задачи лучше", "89:162": "ИССЛЕДОВАНИЕ: IBM Global CEO Study, 2010 · 1500+ CEO из 60 стран", "89:164": "Главные качества лидера на 5 лет вперёд:", "89:165": "Креативность 60%", "89:167": "Честность 52%", "89:169": "Глобальное мышление 35%", "89:171": "Креативность обошла честность и глобальное мышление: она помогает справляться со сложностью, к которой не готовы старые подходы.", "89:172": "ЧТО ЭТО ЗНАЧИТ", "89:173": "Не хвататься за первую идею, а осознанно искать решение, которое сработает лучше привычного, и проверять его.", "89:174": "В «ПРИДУМАНО»", "89:175": "Идею проверяем на совпадение с поводом и учимся презентовать так, чтобы её поддержали.", "103:50": "01 / 03 Листайте", "89:193": "КАК УСТРОЕНО", "89:194": "Один метод для онлайн и оффлайн", "89:198": "ДОМА", "89:199": "Обучающее приложение", "89:200": "Интерактивные истории, в которых ребёнок помогает героям решить задачу.", "89:202": "В ОСНОВЕ", "89:203": "Метод ПИП", "89:204": "Повод, идея, презентация. Один и тот же путь в каждом курсе и на каждой встрече.", "89:206": "ВЖИВУЮ", "89:207": "Оффлайн-лекции", "89:208": "Встречи с практиками из рекламы, дизайна и медиа. Работа в команде и презентация своих идей.", "103:57": "01 / 03 Листайте", "89:209": "Идею из комикса ребёнок может развить и представить на встрече.", "89:211": "КУРСЫ-КОМИКСЫ · НОВЫЕ ВЫХОДЯТ РЕГУЛЯРНО", "89:212": "Ребёнок вовлекается и учится сам", "89:216": "История с задачей", "89:217": "Каждый онлайн курс — комикс, где герою нужна помощь.", "89:219": "Мы – помощники", "89:220": "Пип и кураторы «Придумано» – персонажи онлайн-приложения.", "89:222": "Шаги, как у профи", "89:223": "Изучаем примеры, ищем повод, придумываем и презентуем.", "89:225": "Практика", "89:226": "Ребенок сам думает, ищет, рисует, диктует и презентует идеи", "89:228": "8 учебных часов", "89:229": "Приложение включает теоретическую часть и практику, разбитые на 3 сессии по 2 часа.", "89:231": "Результат виден", "89:232": "Ребенок придумывает сам и тренируется презентовать идеи на родителях", "103:64": "01 / 06 Листайте", "89:246": "РЕЗУЛЬТАТ", "89:247": "Как выглядит результат?", "89:251": "«Давай по-другому»", "89:252": "Перестаёт говорить «я не хочу» и предлагает, как сделать иначе.", "89:254": "Верит в себя", "89:255": "Уверен в своих силах и идеях, с удовольствием делится ими.", "89:257": "Не скучает", "89:258": "Придумывает, исследует и творит сам.", "89:260": "Знает, чего хочет", "89:261": "Понимает, что ему интересно и чем он хочет заниматься.", "103:74": "01 / 04 Листайте", "89:263": "ДО И ПОСЛЕ КУРСА", "89:264": "Что меняется в ребёнке", "106:38": "ДО", "106:39": "Отказывается от того, что ему не нравится", "106:41": "ПОСЛЕ", "106:42": "Предлагает, как это изменить", "106:46": "ДО", "106:47": "Нужна помощь, чтобы начать или освоиться в группе", "106:49": "ПОСЛЕ", "106:50": "Сам берётся за задачу и находит место в команде", "106:54": "ДО", "106:55": "Неохотно рассказывает о своих идеях", "106:57": "ПОСЛЕ", "106:58": "С удовольствием делится идеями и работами", "106:62": "ДО", "106:63": "Часто скучает и ждёт, что его займут", "106:65": "ПОСЛЕ", "106:66": "Знает, чем себя занять, и придумывает сам", "89:276": "ЧЕМ МЫ ОТЛИЧАЕМСЯ", "89:277": "Не кружок, а суперсила на всю жизнь", "107:37": "Школа / кружок", "107:38": "ПРИДУМАНО", "106:103": "Учит", "106:107": "чему-то конкретному", "106:110": "придумывать и думать иначе", "106:112": "Результат", "106:116": "поделка или навык", "106:119": "суперсила на всю жизнь", "106:121": "Как устроено", "106:125": "наставник объясняет", "106:128": "ребёнок открывает сам", "106:130": "Оценки", "106:134": "есть", "106:137": "нет, есть прогресс", "106:139": "Кто ведёт", "106:143": "педагоги", "106:146": "практики из рекламы, дизайна, медиа", "106:147": "Мы не учим отдельно рисованию и дизайну. Мы учим создавать идеи.", "89:301": "Дети, которых мы ищем", "89:302": "01", "89:303": "Открыты к творчеству и к новому", "89:304": "02", "89:305": "Готовы учиться придумывать", "89:306": "03", "89:307": "Готовы говорить об идеях, обсуждать их и делиться ими", "89:308": "Нам важна не подготовка, а открытость: всему остальному научим.", "89:310": "Родители, с которыми нам по пути", "89:311": "01", "89:312": "Понимают ценность творчества в мире будущего", "89:313": "02", "89:314": "Готовы не учить ребёнка, а позволять ему учиться", "89:315": "03", "89:316": "Верят в своих детей и своим детям", "89:317": "Родитель — союзник: он поддерживает и даёт ребёнку открывать самому.", "103:82": "01 / 02 Листайте", "89:319": "КОМАНДА", "89:320": "Кем это придумано", "89:335": "Олег", "89:336": "Креативный директор", "89:337": "153 трофея рекламных фестивалей, куратор креативной школы.", "89:330": "Оксана", "89:331": "Продакт-менеджер, бизнес-психоаналитик", "89:332": "Топовые стартапы и компании страны, психоанализ, сценарные гранты.", "89:325": "Настя", "89:326": "Арт-директор, фотограф", "89:327": "«Каннские львы», Central Saint Martins, преподавание.", "103:88": "01 / 03 Листайте", "89:339": "ЦЕННОСТИ", "89:340": "Во что мы верим", "89:341": "Идеи\nи творчество", "89:342": "Мы верим, что идеи меняют\nмир к лучшему.", "89:343": "Открытость\nи честность", "89:344": "Не лукавим и не скрываем, ни с собой, ни с нашими креаторами. И ждём того же в ответ.", "89:345": "Делиться и поддерживать", "89:346": "Делиться знаниями, силами и эмоциями — лучший способ сделать сильнее себя и других."};
  const txt = (id) => typeof id === 'number' ? text['89:'+id] : text[id] ?? id;
  const el = (tag, cls, ...children) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    for (const child of children.flat(Infinity)) {
      if (child instanceof Node) node.append(child);
      else if (child !== null && child !== undefined) node.append(String(child));
    }
    return node;
  };
  const n = (tag, id, cls) => el(tag, cls, txt(id));
  const small = id => n('p',id,'mc-label');
  const h = id => n('h2',id,'mc-title');
  const sub = (id,cls='') => n('h3',id,'mc-sub '+cls);
  const p = (id, cls='') => n('p',id,cls);
  const block = (color,...children) => el('div','mc-panel mc-'+color,...children);
  const pair = (label, heading) => [small(label),h(heading)];
  const page = (...children) => el('section','mc-page',...children);
  const quote = (color, q, author) => block(color,sub(q,'mc-quote'),p(author,'mc-credit'));
  const portraits = {335:'assets/oksana.jpg', 330:'assets/oksana-close.jpg', 325:'assets/nastya-close.jpg'};
  const cards = {
    pain: [
      () => page(pair(51,52),quote('green',55,56),quote('lav',59,60),p(61)),
      () => page(pair(62,63),quote('blue',66,67),quote('green',70,71),p(72))
    ],
    why: [
      () => page(small(74),block('black',small(78),h(79),[80,83].map(i=>el('div','mc-data',sub(i),p(i+1),p(i+2,'mc-credit'))),p(86))),
      () => page(small(74),block('lav',small(88),h(89),[90,93,96].map(i=>el('div','mc-data',p(i,'mc-credit'),sub(i+1),p(i+2))))),
      () => page(small(74),block('green',small(100),h(101),[102,105,108].map(i=>el('div','mc-data',sub(i),p(i+1),p(i+2,'mc-credit'))),p(111,'mc-strong')))
    ],
    meta: [120,124,128].map((i,j)=>()=>page(small(113),h(114),sub(115),p(116),block(['green','cream','blue'][j],sub(i),sub(i+1),p(i+2)))),
    research: [
      () => page(small(132),block('green',small(136),h(137),p(138,'mc-source'),sub(140),p(141),p(142),sub(143),p(144),sub(145),p(146))),
      () => page(small(132),block('lav',small(148),h(149),p(150,'mc-source'),sub(152),p(153),p(154),sub(155),p(156),sub(157),p(158))),
      () => page(small(132),block('sage',small(160),h(161),p(162,'mc-source'),sub(164,'mc-brief'),el('ul','mc-stats', [165,167,169].map(i=>n('li',i))),p(171),sub(172),p(173),sub(174),p(175)))
    ],
    format: [198,202,206].map((i,j)=>()=>page(pair(193,194),block(['lav','green','blue'][j],sub(i,'mc-format-label'),sub(i+1),p(i+2)))),
    comics: [216,219,222,225,228,231].map(i=>()=>page(pair(211,212),block('cream',sub(i),p(i+1)))),
    result: [251,254,257,260].map((i,j)=>()=>page(pair(246,247),block(['green','lav','blue','black'][j],sub(i),p(i+1)))),
    before: [() => page(pair(263,264),el('div','mc-compare mc-before', [38,46,54,62].map(i=>el('div','mc-row', el('div','',small('106:'+i),p('106:'+(i+1))),el('div','',small('106:'+(i+3)),p('106:'+(i+4),'mc-strong'))))))],
    diff: [()=>page(pair(276,277),block('cream',el('div','mc-compare mc-diff',el('div','mc-row mc-compare-head',p('107:37'),p('107:38','mc-strong')), [103,112,121,130,139].map(i=>el('div','mc-line',sub('106:'+i),el('div','mc-row',p('106:'+(i+4)),p('106:'+(i+7),'mc-strong')))),p('106:147','mc-compare-end'))))],
    audience: [301,310].map((i,j)=>()=>page(block(j?'lav':'green',h(i),[i+1,i+3,i+5].map(k=>el('div','mc-audience-row',sub(k),p(k+1,'mc-strong'))),p(i+7)))),
    team: [335,330,325].map(i=>()=>{
      const portrait=el('img','mc-portrait');portrait.src=portraits[i];portrait.alt=txt(i);portrait.width=138;portrait.height=138;
      return page(pair(319,320),portrait,sub(i),sub(i+1),p(i+2));
    }),
    values: [()=>page(pair(339,340),[341,343,345].map(i=>el('div','mc-value',sub(i===345?'Делиться\nи поддерживать':i),p(i+1))))]
  };
  const body=detail.querySelector('.detail-body');
  const close=detail.querySelector('.close');
  detail.classList.add('mc-modal');
  close.textContent='';
  const nav=el('div','detail-nav mc-nav');
  const indexLabel=el('span','mc-index');
  indexLabel.setAttribute('aria-live','polite');
  const dots=el('div','mc-dots');dots.setAttribute('aria-label','Слайды');
  const prev=el('button','mc-arrow mc-prev');prev.type='button';prev.setAttribute('aria-label','Назад');
  const next=el('button','mc-arrow mc-next');next.type='button';next.setAttribute('aria-label','Вперёд');
  nav.append(indexLabel,el('span','mc-hint','Листайте'),dots,prev,next);
  const note=p(209,'mc-note');
  const footer=el('div','mc-footer',nav,note);
  detail.append(footer);
  let current='', slides=[], idx=0, opener=null, start=null;
  const two=x=>String(x).padStart(2,'0');
  function fit() {
    if (!detail.open) return;
    delete detail.dataset.compact;
    const tooTall = () => body.scrollHeight > body.clientHeight + 1;
    if (tooTall()) detail.dataset.compact='1';
    if (tooTall()) detail.dataset.compact='2';
  }
  function show(n){
    if (!slides.length) return;
    idx=(n+slides.length)%slides.length;
    body.replaceChildren(slides[idx]());
    body.scrollTop=0;
    indexLabel.textContent=two(idx+1)+' / '+two(slides.length);
    for (const [i,dot] of [...dots.children].entries()) dot.setAttribute('aria-current', i===idx ? 'true' : 'false');
    fit();
  }
  function reveal(id, button) {
    if (!cards[id]) return;
    if (!detail.open) opener=button || document.activeElement;
    current=id;
    slides=cards[id];
    detail.dataset.section=current;
    detail.setAttribute('aria-label', button?.firstChild?.textContent?.trim() || 'Подробности');
    footer.hidden=slides.length<=1;
    note.hidden=current!=='format';
    dots.replaceChildren(...slides.map((_,i)=>{
      const dot=el('button','mc-dot');dot.type='button';dot.setAttribute('aria-label','Слайд '+(i+1));dot.onclick=()=>show(i);return dot;
    }));
    if (!detail.open) detail.showModal();
    document.documentElement.classList.add('detail-open');
    show(0);
    document.fonts.ready.then(fit);
  }
  close.addEventListener('click',()=>detail.close());
  detail.addEventListener('close',()=>{document.documentElement.classList.remove('detail-open');if(opener instanceof HTMLElement)opener.focus({preventScroll:true});});
  prev.onclick=()=>show(idx-1);next.onclick=()=>show(idx+1);
  detail.addEventListener('keydown',e=>{if(slides.length<2)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(idx+(e.key==='ArrowLeft'?-1:1));}});
  body.addEventListener('touchstart',e=>{start=e.changedTouches[0];},{passive:true});
  body.addEventListener('touchcancel',()=>{start=null;},{passive:true});
  body.addEventListener('touchend',e=>{if(!start||slides.length<2)return;const t=e.changedTouches[0], dx=t.clientX-start.clientX, dy=t.clientY-start.clientY;start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)show(idx+(dx<0?1:-1));},{passive:true});
  window.addEventListener('resize',fit);
  window.visualViewport?.addEventListener('resize',fit);
  document.querySelectorAll('.mobile-editorial [data-section]').forEach(button=>button.onclick=()=>reveal(button.dataset.section,button));
  const openTeam=()=>{if(matchMedia('(max-width:767px)').matches&&location.hash==='#team')reveal('team',document.querySelector('.mobile-editorial [data-section="team"]'));};
  openTeam();
  window.addEventListener('hashchange',openTeam);
}
// Course preview: tap to reveal chapter descriptions, tap again to return.
for(const b of document.querySelectorAll('.course-toggle')){b.addEventListener('click',()=>{const c=b.closest('.course');const open=c.classList.toggle('is-open');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Вернуться к обложке':'Показать главы курса')})}
// Swipe carousels, including cloned mobile details.
let swipeStart=null;document.addEventListener('touchstart',e=>{const c=e.target.closest('.carousel');swipeStart=c?{c,x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}:null},{passive:true});document.addEventListener('touchend',e=>{if(!swipeStart)return;const t=e.changedTouches[0],dx=t.clientX-swipeStart.x,dy=t.clientY-swipeStart.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){const b=swipeStart.c.querySelectorAll('.carousel-controls button');b[dx<0?1:0]?.click()}swipeStart=null},{passive:true});

// Desktop result strips reveal on hover; touch retains native tap disclosure.
for(const strip of document.querySelectorAll('#result .result-strip')){
 const d=strip.querySelector('details');const hover=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine)');
 strip.addEventListener('mouseenter',()=>{if(hover.matches)d.open=true});
 strip.addEventListener('mouseleave',()=>{if(hover.matches&&!strip.contains(document.activeElement))d.open=false});
 strip.addEventListener('focusin',()=>{if(hover.matches)d.open=true});
 strip.addEventListener('focusout',e=>{if(hover.matches&&!strip.contains(e.relatedTarget)&&!strip.matches(':hover'))d.open=false});
 d.querySelector('summary').addEventListener('click',e=>{if(hover.matches)e.preventDefault()});
}

// v29: audience cards flip on pointer hover; keyboard and touch retain disclosure.
for(const card of document.querySelectorAll('#audience .aud-flip')){
 const hover=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine)');
 card.addEventListener('mouseenter',()=>{if(hover.matches)card.open=true});
 card.addEventListener('mouseleave',()=>{if(hover.matches)card.open=false});
 card.querySelector('summary').addEventListener('click',e=>{if(hover.matches&&e.detail>0)e.preventDefault()});
}
