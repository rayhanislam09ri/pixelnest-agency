/* PixelNest Studio — site data, rendering, chatbot and in-site admin */
'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const taka = n => '৳' + Number(n || 0).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const DB_KEY = 'pixelnest_db_v1';

const seed = {
  settings: {
    announce: 'Free 30-minute brand consultation this month — limited slots.',
    phone: '+880 1700-000000',
    email: 'hello@pixelnest.example',
    address: 'House 12, Road 5, Dhanmondi, Dhaka 1205'
  },
  services: [
    {id:'s1',icon:'🌐',name:'Business Website',category:'Web',price:25000,time:'7–10 days',desc:'A fast, mobile-friendly website with services, gallery, contact form and Google Maps — perfect for shops, clinics and offices.'},
    {id:'s2',icon:'🛒',name:'E-commerce Store',category:'Web',price:55000,time:'14–21 days',desc:'Full online shop with product catalog, cart, bKash/Nagad payment guidance and an easy admin panel to manage orders.'},
    {id:'s3',icon:'🎨',name:'Logo & Brand Identity',category:'Branding',price:12000,time:'5–7 days',desc:'Logo, colour palette, fonts and a mini brand guide so your shop, page and packaging all look like one family.'},
    {id:'s4',icon:'📣',name:'Social Media Marketing',category:'Marketing',price:15000,time:'Monthly',desc:'12 designed posts a month, caption writing in Bangla + English, and monthly reach report you can understand.'},
    {id:'s5',icon:'🔎',name:'SEO — Google Ranking',category:'Marketing',price:18000,time:'Monthly',desc:'Keyword research, on-page fixes and Google Business Profile setup so nearby customers find you first.'},
    {id:'s6',icon:'✍️',name:'Content & Copywriting',category:'Content',price:8000,time:'3–5 days',desc:'Website text, product descriptions and ad copy in simple Bangla or English that sounds like a human, not a robot.'},
    {id:'s7',icon:'🎬',name:'Short Video & Reels',category:'Content',price:10000,time:'4–6 days',desc:'Four short product or shop videos with captions and music, sized for Facebook, Instagram and YouTube Shorts.'},
    {id:'s8',icon:'🖨️',name:'Print & Packaging Design',category:'Branding',price:9000,time:'4–7 days',desc:'Business card, leaflet, banner and packaging design — print-ready files with the right size and colour.'},
    {id:'s9',icon:'🛠️',name:'Website Care Plan',category:'Web',price:3000,time:'Monthly',desc:'Updates, backups, small text/photo changes and priority support. Your website stays safe while you run the business.'}
  ],
  leads: [
    {id:'l1',name:'Demo Lead — Rahim Store',phone:'01700000001',business:'Shop / E-commerce',service:'E-commerce Store',budget:'৳50,000 – ৳1,00,000',details:'Wants online ordering for a grocery shop in Savar.',status:'New',date:'2026-12-20'},
    {id:'l2',name:'Demo Lead — Sunrise Coaching',phone:'01700000002',business:'School / Coaching',service:'Business Website',budget:'৳20,000 – ৳50,000',details:'Admission form and course list on website.',status:'Contacted',date:'2026-12-21'}
  ],
  messages: [
    {id:'m1',type:'Newsletter',text:'demo.subscriber@example.com',date:'2026-12-19'}
  ]
};

let db;
try { db = JSON.parse(localStorage.getItem(DB_KEY)) || structuredClone(seed); }
catch { db = structuredClone(seed); }
if (!db.services || !db.settings) db = structuredClone(seed);
const save = () => localStorage.setItem(DB_KEY, JSON.stringify(db));

const work = [
  {title:'FreshCart Grocery',cat:'E-commerce',grad:'linear-gradient(140deg,#2e8b6e,#57b98f)',desc:'Online grocery store with cart, category filter and admin order panel.',result:'+212% online orders in 3 months',
   challenge:'A busy Savar grocery shop was taking orders over the phone and losing sales every evening when the line stayed busy.',
   solution:'We built a mobile-first online store with category browsing, a simple cart, bKash/Nagad payment guidance and an admin panel the owner updates himself.',
   services:['E-commerce Store','Admin Panel','SEO Setup'],time:'Delivered in 18 days'},
  {title:'Sunrise Academy',cat:'Education',grad:'linear-gradient(140deg,#e08a2e,#f2c879)',desc:'School website with course list, admission form and notice board.',result:'Admission enquiries doubled',
   challenge:'Parents queued at the office for admission forms and routine notices, and the school had no way to answer questions after hours.',
   solution:'A clear school website with course pages, an online admission form, a notice board the office updates in minutes, and a Bangla AI Assistant for common questions.',
   services:['Business Website','AI Assistant Chatbot','Content Writing'],time:'Delivered in 9 days'},
  {title:'Ember & Moshla',cat:'Hospitality',grad:'linear-gradient(140deg,#b42318,#e0704f)',desc:'Restaurant site with menu search, table reservation and online ordering.',result:'Weekend bookings up 68%',
   challenge:'Weekend tables were booked through scattered Facebook messages, and customers kept asking for the menu and prices in comments.',
   solution:'A warm, photo-led restaurant site with a searchable menu, table reservation form and online ordering, all manageable from one admin panel.',
   services:['Business Website','Social Media Marketing','Short Video Pack'],time:'Delivered in 11 days'},
  {title:'NovaCare Clinic',cat:'Health',grad:'linear-gradient(140deg,#2b6cb0,#63b3d9)',desc:'Clinic website with doctor search and appointment booking.',result:'Phone calls for booking down 40%',
   challenge:'The clinic reception handled every appointment by phone, so lines stayed busy and patients could not check doctor schedules themselves.',
   solution:'Doctor profiles with search by department, an appointment booking form with confirmation, and clear chamber time and fee information on every profile.',
   services:['Business Website','Admin Panel','SEO Setup'],time:'Delivered in 10 days'},
  {title:'Meghna Travels',cat:'Hospitality',grad:'linear-gradient(140deg,#285e61,#4fb3a9)',desc:'Travel agency site with tour packages and booking requests.',result:'First 50 online bookings in a month',
   challenge:'Tour packages were shared as screenshots in Messenger, with prices changing often and no single place for customers to compare trips.',
   solution:'Package pages with price, itinerary and photo highlights, a booking request form, and an admin panel to update seasonal prices instantly.',
   services:['Business Website','Logo & Branding','Content Writing'],time:'Delivered in 12 days'},
  {title:'Nirman Interiors',cat:'E-commerce',grad:'linear-gradient(140deg,#6b46c1,#9f7aea)',desc:'Interior studio portfolio with project gallery and quote form.',result:'Quote requests up 3x',
   challenge:'A talented interior studio had beautiful finished projects but no portfolio to show, so every enquiry started from zero trust.',
   solution:'An elegant project gallery with before/after stories, service pages with starting prices, and a quote form that asks the right questions first.',
   services:['Business Website','Logo & Branding','Print Design'],time:'Delivered in 8 days'}
];
const packages = [
  {name:'Starter',price:25000,per:'one-time · for new businesses',features:['5-page business website','Mobile-friendly design','Contact form + Google Maps','Basic SEO setup','7 days delivery'],featured:false},
  {name:'Growth',price:55000,per:'one-time · most popular',features:['Everything in Starter','E-commerce or booking system','Admin panel included','Logo refresh','AI Assistant chatbot','30 days free support'],featured:true},
  {name:'Partner',price:15000,per:'per month · marketing partner',features:['12 social media posts / month','SEO + Google profile care','Monthly performance report','Website updates included','Priority WhatsApp support'],featured:false}
];
const estItems = [
  {label:'Business website (5 pages)',price:25000,days:8},
  {label:'E-commerce / online ordering',price:30000,days:7},
  {label:'Logo & brand identity',price:12000,days:5},
  {label:'AI Assistant chatbot',price:8000,days:2},
  {label:'Admin panel',price:10000,days:3},
  {label:'SEO setup',price:9000,days:3},
  {label:'Content writing (Bangla + English)',price:8000,days:3},
  {label:'Short video pack (4 videos)',price:10000,days:4}
];
const stories = [
  {text:'“Our grocery shop finally takes orders online. PixelNest explained everything in Bangla and delivered before the deadline.”',name:'Haji Rahim Uddin',role:'Owner, FreshCart Grocery — Savar'},
  {text:'“Admission enquiries doubled after the new website. Parents now apply from their phones, no queue at the office.”',name:'Farhana Akter',role:'Principal, Sunrise Academy — Uttara'},
  {text:'“They redesigned our menu and booking page. Weekend tables fill up by Thursday now. Worth every taka.”',name:'Tanvir Hasan',role:'Manager, Ember & Moshla — Dhanmondi'}
];
const team = [
  {name:'Arif Chowdhury',role:'Creative Director',bio:'12 years designing brands for retail and hospitality across Bangladesh.',color:'#d97b8c'},
  {name:'Sharmin Sultana',role:'Lead Web Developer',bio:'Builds fast, accessible websites that work on every phone and laptop.',color:'#8fa0e8'},
  {name:'Mahmudul Karim',role:'Marketing Strategist',bio:'SEO and social campaigns measured in sales, not just likes.',color:'#6fbfa3'},
  {name:'Nabila Rahman',role:'Content & Video',bio:'Bangla-first copy and short videos people actually finish watching.',color:'#e0a458'}
];
const faqs = [
  {q:'How much does a website cost?',a:'A business website starts at ৳25,000 and an e-commerce store at ৳55,000. You get a written quote before we start — no hidden cost later. Payment is 50% to start, 50% after delivery.'},
  {q:'How long will my project take?',a:'Most business websites launch in 7–10 days. E-commerce stores take 14–21 days depending on product count. We agree the date in writing before starting.'},
  {q:'I am not technical. Can I update the website myself?',a:'Yes. Every site includes an easy admin panel and a Bangla training video. You can change prices, photos and text yourself — or take our ৳3,000/month care plan and we do it for you.'},
  {q:'Do you work outside Dhaka?',a:'Yes, most of our work is remote. We serve clients in Savar, Gazipur, Chattogram, Khulna and abroad over WhatsApp and video calls.'},
  {q:'What do you need from me to start?',a:'Your logo (if any), business details, product or service list, and a few photos. No logo? Our branding package can create one first.'},
  {q:'Can customers pay with bKash or Nagad?',a:'Yes. For e-commerce we set up bKash/Nagad payment guidance or gateway integration depending on your merchant account.'}
];

/* ---------- toast ---------- */
let toastTimer;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

/* ---------- settings on site ---------- */
function applySettings(){
  $('#announceText').textContent = db.settings.announce;
  $('#contactPhone').textContent = db.settings.phone;
  $('#contactEmail').textContent = db.settings.email;
  $('#contactAddress').textContent = db.settings.address;
}
$('#announceClose').addEventListener('click', () => $('#announceBar').remove());

/* ---------- services ---------- */
let serviceFilter = 'all';
function renderServices(){
  const q = $('#serviceSearch').value.trim().toLowerCase();
  const list = db.services.filter(s =>
    (serviceFilter === 'all' || s.category === serviceFilter) &&
    (s.name + ' ' + s.category + ' ' + s.desc).toLowerCase().includes(q));
  $('#serviceGrid').innerHTML = list.map(s => `
    <article class="service-card">
      <div class="service-icon" aria-hidden="true">${esc(s.icon || '✦')}</div>
      <span class="cat">${esc(s.category)}</span>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.desc)}</p>
      <div class="service-meta"><strong>${taka(s.price)}</strong><span>⏱ ${esc(s.time)}</span></div>
      <button class="btn btn-ghost" data-brief-service="${esc(s.name)}">Request This Service</button>
    </article>`).join('');
  $('#serviceEmpty').hidden = list.length > 0;
  const sel = $('#briefService');
  sel.innerHTML = db.services.map(s => `<option>${esc(s.name)}</option>`).join('') + '<option>Something else</option>';
}
$('#serviceSearch').addEventListener('input', renderServices);
$('#serviceFilters').addEventListener('click', e => {
  const btn = e.target.closest('[data-filter]'); if (!btn) return;
  serviceFilter = btn.dataset.filter;
  $$('#serviceFilters .chip').forEach(c => c.classList.toggle('active', c === btn));
  renderServices();
});
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-brief-service]'); if (!btn) return;
  $('#briefService').value = btn.dataset.briefService;
  document.getElementById('brief').scrollIntoView({behavior:'smooth'});
  toast('Service selected: ' + btn.dataset.briefService);
});

/* ---------- work ---------- */
function renderWork(filter = 'all'){
  $('#workGrid').innerHTML = work.map((w, i) => ({w, i}))
    .filter(({w}) => filter === 'all' || w.cat === filter).map(({w, i}) => `
    <article class="work-card">
      <div class="work-art" style="background:${w.grad}"><small>${esc(w.cat)}</small>${esc(w.title)}</div>
      <div class="work-body"><h3>${esc(w.title)}</h3><p>${esc(w.desc)}</p><span class="work-result">${esc(w.result)}</span>
      <div class="work-actions"><button class="btn btn-ghost btn-small" type="button" data-case="${i}">View Case Study</button></div></div>
    </article>`).join('');
}
/* ---------- case study modal ---------- */
const caseOverlay = $('#caseOverlay');
let caseReturnFocus = null;
function openCase(i){
  const w = work[i]; if (!w) return;
  caseReturnFocus = document.activeElement;
  $('#caseArt').style.background = w.grad;
  $('#caseCat').textContent = w.cat;
  $('#caseArtTitle').textContent = w.title;
  $('#caseTitle').textContent = w.title;
  $('#caseResult').textContent = w.result;
  $('#caseChallenge').textContent = w.challenge;
  $('#caseSolution').textContent = w.solution;
  $('#caseMeta').innerHTML = [...w.services, w.time].map(m => `<li>${esc(m)}</li>`).join('');
  caseOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#caseClose').focus();
}
function closeCase(){
  caseOverlay.hidden = true;
  document.body.style.overflow = '';
  if (caseReturnFocus) caseReturnFocus.focus();
}
$('#workGrid').addEventListener('click', e => {
  const btn = e.target.closest('[data-case]'); if (btn) openCase(+btn.dataset.case);
});
$('#caseClose').addEventListener('click', closeCase);
$('#caseClose2').addEventListener('click', closeCase);
caseOverlay.addEventListener('click', e => { if (e.target === caseOverlay) closeCase(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !caseOverlay.hidden) closeCase(); });
$('#caseCta').addEventListener('click', () => {
  const title = $('#caseTitle').textContent;
  closeCase();
  document.getElementById('brief').scrollIntoView({behavior:'smooth'});
  const details = document.querySelector('#briefForm [name="details"]');
  if (details && !details.value) details.value = 'I saw the ' + title + ' case study and want something similar for my business.';
  toast('Tell us about your project — we reply within one working day.');
});
$('#workFilters').addEventListener('click', e => {
  const btn = e.target.closest('[data-wfilter]'); if (!btn) return;
  $$('#workFilters .chip').forEach(c => c.classList.toggle('active', c === btn));
  renderWork(btn.dataset.wfilter);
});

/* ---------- pricing + estimator ---------- */
$('#priceGrid').innerHTML = packages.map(p => `
  <article class="price-card ${p.featured ? 'featured' : ''}">
    ${p.featured ? '<span class="tag">Most Popular</span>' : ''}
    <h3>${esc(p.name)}</h3>
    <div class="amount">${taka(p.price)}</div>
    <p class="per">${esc(p.per)}</p>
    <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
    <a class="btn ${p.featured ? 'btn-admin' : 'btn-primary'}" href="#brief">Choose ${esc(p.name)}</a>
  </article>`).join('');
$('#estOptions').innerHTML = estItems.map((it, i) => `
  <label class="est-opt"><input type="checkbox" data-est="${i}"><span>${esc(it.label)}<small>${taka(it.price)} · about ${it.days} days</small></span></label>`).join('');
$('#estOptions').addEventListener('change', () => {
  let total = 0, days = 0;
  $$('[data-est]:checked').forEach(c => { const it = estItems[+c.dataset.est]; total += it.price; days += it.days; });
  $('#estTotal').textContent = taka(total);
  $('#estTime').textContent = total ? `Estimated delivery: about ${days} working days` : 'Pick options to see delivery time';
});

/* ---------- stories slider ---------- */
let storyIdx = 0, storyTimer;
$('#storyTrack').innerHTML = stories.map(s => `
  <div class="story"><div class="story-card"><div class="stars" aria-label="5 star rating">★★★★★</div>
  <blockquote>${esc(s.text)}</blockquote><cite>${esc(s.name)}<small>${esc(s.role)}</small></cite></div></div>`).join('');
$('#storyDots').innerHTML = stories.map((_, i) => `<button data-dot="${i}" aria-label="Go to story ${i + 1}"></button>`).join('');
function showStory(i){
  storyIdx = (i + stories.length) % stories.length;
  $('#storyTrack').style.transform = `translateX(-${storyIdx * 100}%)`;
  $$('#storyDots button').forEach((d, j) => d.classList.toggle('active', j === storyIdx));
}
function autoStory(){ clearInterval(storyTimer); storyTimer = setInterval(() => showStory(storyIdx + 1), 6000); }
$('#storyPrev').addEventListener('click', () => { showStory(storyIdx - 1); autoStory(); });
$('#storyNext').addEventListener('click', () => { showStory(storyIdx + 1); autoStory(); });
$('#storyDots').addEventListener('click', e => { const d = e.target.closest('[data-dot]'); if (d) { showStory(+d.dataset.dot); autoStory(); } });
showStory(0); autoStory();

/* ---------- team + faq ---------- */
$('#teamGrid').innerHTML = team.map(m => `
  <article class="team-card"><div class="avatar" style="background:${m.color}" aria-hidden="true">${esc(m.name.split(' ').map(w => w[0]).join(''))}</div>
  <h3>${esc(m.name)}</h3><p class="role">${esc(m.role)}</p><p>${esc(m.bio)}</p></article>`).join('');
$('#faqList').innerHTML = faqs.map(f => `
  <div class="faq-item"><button class="faq-q" aria-expanded="false">${esc(f.q)}<span aria-hidden="true">+</span></button>
  <div class="faq-a"><p>${esc(f.a)}</p></div></div>`).join('');
$('#faqList').addEventListener('click', e => {
  const btn = e.target.closest('.faq-q'); if (!btn) return;
  const item = btn.parentElement, ans = item.querySelector('.faq-a'), open = item.classList.contains('open');
  $$('.faq-item.open').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = '0'; i.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
  if (!open) { item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; btn.setAttribute('aria-expanded', 'true'); }
});
$('#faqSearch').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  let visible = 0;
  $$('.faq-item').forEach(item => {
    const match = !q || item.textContent.toLowerCase().includes(q);
    item.hidden = !match;
    if (match) visible++;
  });
  $('#faqEmpty').hidden = visible > 0;
});

/* ---------- brief + newsletter ---------- */
$('#briefForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get('name') || '').trim(), phone = String(f.get('phone') || '').trim();
  const err = $('#briefError');
  if (name.length < 2) { err.textContent = 'Please write your name.'; return; }
  if (!/^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ''))) { err.textContent = 'Please give a valid Bangladeshi mobile number (01XXXXXXXXX).'; return; }
  err.textContent = '';
  db.leads.unshift({id:'l' + Date.now(), name, phone, business:f.get('business'), service:f.get('service'),
    budget:f.get('budget'), details:String(f.get('details') || '').trim(), status:'New', date:new Date().toISOString().slice(0, 10)});
  save(); e.target.reset(); renderServices();
  toast('Dhonnobad, ' + name.split(' ')[0] + '! Your project brief is received. We reply within one working day.');
});
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('#newsEmail').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Please write a valid email address.'); return; }
  db.messages.unshift({id:'m' + Date.now(), type:'Newsletter', text:email, date:new Date().toISOString().slice(0, 10)});
  save(); e.target.reset(); toast('Subscribed! One marketing tip every month, in Bangla.');
});

/* ---------- header / reveal / counters ---------- */
const menuBtn = $('#menuBtn'), mainNav = $('#mainNav');
menuBtn.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
mainNav.addEventListener('click', e => { if (e.target.tagName === 'A') { mainNav.classList.remove('open'); menuBtn.classList.remove('open'); } });
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold:.12});
$$('.reveal').forEach(el => io.observe(el));
const cio = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; cio.unobserve(en.target);
  const target = +en.target.dataset.count, t0 = performance.now();
  const tick = t => { const p = Math.min((t - t0) / 1400, 1);
    en.target.textContent = Math.round(target * p) + (p === 1 && target > 20 ? '+' : '');
    if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), {threshold:.5});
$$('[data-count]').forEach(el => cio.observe(el));
$('#year').textContent = new Date().getFullYear();

/* ---------- AI Assistant chatbot (Bangla + English) ---------- */
const chatPanel = $('#chatPanel'), chatBody = $('#chatBody');
const quickQs = ['Website-er dam koto?', 'E-commerce price?', 'Delivery time?', 'Office kothay?', 'How to start?'];
$('#chatQuick').innerHTML = quickQs.map(q => `<button type="button">${esc(q)}</button>`).join('');
function addMsg(text, who = 'bot'){
  const d = document.createElement('div');
  d.className = 'msg ' + who; d.textContent = text;
  chatBody.appendChild(d); chatBody.scrollTop = chatBody.scrollHeight;
  return d;
}
let chatOpened = false;
function openChat(){
  chatPanel.hidden = false;
  $('#chatFab').setAttribute('aria-expanded', 'true');
  if (!chatOpened) {
    chatOpened = true;
    addMsg('Assalamu alaikum! Ami PixelNest Studio-r AI Assistant. Website, logo, marketing — dam, somoy, process jekono proshno korun, Bangla ba English-e.');
  }
  $('#chatInput').focus();
}
function closeChat(){ chatPanel.hidden = true; $('#chatFab').setAttribute('aria-expanded', 'false'); }
$('#chatFab').addEventListener('click', () => chatPanel.hidden ? openChat() : closeChat());
$('#chatClose').addEventListener('click', closeChat);
$('#chatQuick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) askChat(b.textContent); });
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#chatInput').value.trim(); if (!v) return;
  $('#chatInput').value = ''; askChat(v);
});
function serviceLine(s){ return `${s.name}: ${taka(s.price)} (${s.time}). ${s.desc}`; }
function botAnswer(raw){
  const q = raw.toLowerCase();
  const has = (...words) => words.some(w => q.includes(w));
  const svc = db.services.find(s => q.includes(s.name.toLowerCase().split(' ')[0]) && s.name.length > 3);
  if (has('assalamu', 'hello', 'hi', 'hey', 'salam')) return 'Wa alaikum assalam! Ki help korte pari? Website-er dam, delivery time, ba project shuru korar process — jekono ta jiggesh korun.';
  if (has('e-commerce', 'ecommerce', 'online shop', 'online store', 'dokane', 'shop website')) { const s = db.services.find(x => x.name.includes('E-commerce')); return s ? serviceLine(s) + ' bKash/Nagad payment guidance-o thakbe.' : 'E-commerce store ৳55,000 theke shuru.'; }
  if (has('logo', 'brand')) { const s = db.services.find(x => x.category === 'Branding'); return s ? serviceLine(s) : ''; }
  if (has('seo', 'google', 'ranking')) { const s = db.services.find(x => x.name.startsWith('SEO')); return s ? serviceLine(s) : ''; }
  if (has('facebook', 'social', 'marketing', 'post')) { const s = db.services.find(x => x.name.includes('Social')); return s ? serviceLine(s) : ''; }
  if (has('video', 'reels', 'youtube')) { const s = db.services.find(x => x.name.includes('Video')); return s ? serviceLine(s) : ''; }
  if (has('dam', 'price', 'cost', 'koto', 'taka', 'charge', 'package')) return 'Amader dam gulo clear:\n• Business Website — ৳25,000\n• E-commerce Store — ৳55,000\n• Logo & Branding — ৳12,000\n• Social Media Marketing — ৳15,000/month\nPricing section-e cost estimator diye nijer estimate-o dekhte paren.';
  if (has('time', 'din', 'delivery', 'kotodin', 'how long', 'deadline')) return 'Business website 7–10 dine, e-commerce store 14–21 dine delivery hoy. Logo 5–7 din. Shuru korar age likhito date diye dei.';
  if (has('office', 'address', 'kothay', 'location', 'where')) return `Amader office: ${db.settings.address}. Saturday–Thursday, sokal 10ta – sondha 7ta. Dhaka-r baire thekeo remote-e kaj kori.`;
  if (has('phone', 'call', 'whatsapp', 'contact', 'number', 'email')) return `Call/WhatsApp: ${db.settings.phone}\nEmail: ${db.settings.email}\nBa niche project brief form fill korlei amra call back korbo.`;
  if (has('start', 'shuru', 'process', 'order', 'book', 'hire', 'kaj')) return 'Shuru kora shohoj:\n1) Free consultation (30 minute)\n2) Likhit quote 24 ghontay\n3) Design preview, tarpor build\n4) Launch + Bangla training video\nNiche "Start a Project" form-e brief pathan, ba call korun ' + db.settings.phone + '.';
  if (has('payment', 'bkash', 'nagad', 'advance', 'pay')) return 'Payment: 50% shuru te, 50% delivery-r pore. bKash, Nagad ar bank transfer — sob chole.';
  if (has('admin', 'update', 'change', 'edit')) return 'Proti website-e easy admin panel thake — nijei dam, chobi, lekha bodlate parben. Chaile ৳3,000/month care plan-e amrai sob update kore dei.';
  if (has('dhonnobad', 'thank', 'thanks')) return 'Apnakeo dhonnobad! Aro kichu janar thakle jiggesh korun, ba free consultation-er jonno brief pathan.';
  if (svc) return serviceLine(svc);
  return 'Bhalo proshno! Sothik uttorer jonno amader team-ke jiggesh korun: ' + db.settings.phone + ' (WhatsApp-o ache). Ba bolun — website-er dam, delivery time, naki project shuru korar process jante chan?';
}
function askChat(text){
  addMsg(text, 'user');
  const typing = addMsg('AI Assistant likhche…', 'bot typing');
  setTimeout(() => { typing.remove(); addMsg(botAnswer(text)); }, 650);
}

/* ---------- in-site admin ---------- */
const overlay = $('#adminOverlay');
let adminAuthed = sessionStorage.getItem('pixelnest_admin') === '1';
function openAdmin(){
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#adminLogin').hidden = adminAuthed;
  $('#adminApp').hidden = !adminAuthed;
  if (adminAuthed) renderAdmin(); else setTimeout(() => $('#adminPassword').focus(), 60);
}
function closeAdmin(){ overlay.hidden = true; document.body.style.overflow = ''; }
$('#adminOpenBtn').addEventListener('click', openAdmin);
$('#adminOpenBtnFooter').addEventListener('click', openAdmin);
$('#adminLoginClose').addEventListener('click', closeAdmin);
$('#adminClose').addEventListener('click', closeAdmin);
overlay.addEventListener('click', e => { if (e.target === overlay) closeAdmin(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !overlay.hidden) closeAdmin(); });
$('#adminLoginForm').addEventListener('submit', e => {
  e.preventDefault();
  if ($('#adminPassword').value === 'admin123') {
    adminAuthed = true; sessionStorage.setItem('pixelnest_admin', '1');
    $('#adminLoginError').textContent = ''; $('#adminPassword').value = '';
    openAdmin(); toast('Welcome to PixelNest Admin Panel');
  } else {
    $('#adminLoginError').textContent = 'Wrong password. Demo password is admin123.';
  }
});
$('#adminLogout').addEventListener('click', () => {
  adminAuthed = false; sessionStorage.removeItem('pixelnest_admin'); openAdmin();
});
$('#adminNav').addEventListener('click', e => {
  const btn = e.target.closest('[data-tab]'); if (!btn) return;
  $$('#adminNav button').forEach(b => b.classList.toggle('active', b === btn));
  $$('.admin-tab').forEach(t => t.hidden = t.id !== 'tab-' + btn.dataset.tab);
  renderAdmin();
});
function leadRow(l, withActions = true){
  return `<div class="admin-row"><div><strong>${esc(l.name)}</strong> <span class="status-pill ${l.status === 'Done' ? 'done' : ''}">${esc(l.status)}</span>
    <p>${esc(l.service)} · ${esc(l.budget)} · ${esc(l.phone)} · ${esc(l.date)}</p>
    ${l.details ? `<p>${esc(l.details)}</p>` : ''}</div>
    ${withActions ? `<div class="actions">
      <button class="btn btn-ghost btn-small" data-lead-status="${l.id}">${l.status === 'Done' ? 'Reopen' : 'Mark Done'}</button>
      <button class="btn btn-danger btn-small" data-lead-del="${l.id}">Delete</button></div>` : ''}</div>`;
}
function renderAdmin(){
  const newLeads = db.leads.filter(l => l.status === 'New').length;
  $('#leadBadge').textContent = newLeads || '';
  $('#msgBadge').textContent = db.messages.length || '';
  $('#adminStats').innerHTML = [
    [db.services.length, 'Live services'],
    [db.leads.length, 'Project leads'],
    [newLeads, 'New leads waiting'],
    [db.messages.length, 'Subscribers / messages']
  ].map(([n, label]) => `<div class="stat-card"><strong>${n}</strong><span>${label}</span></div>`).join('');
  $('#adminRecent').innerHTML = db.leads.slice(0, 3).map(l => leadRow(l, false)).join('') || '<p class="empty-state">No leads yet.</p>';
  $('#adminServiceList').innerHTML = db.services.map(s => `
    <div class="admin-row"><div><strong>${esc(s.icon || '✦')} ${esc(s.name)}</strong>
    <p>${esc(s.category)} · ${taka(s.price)} · ${esc(s.time)}</p></div>
    <div class="actions"><button class="btn btn-ghost btn-small" data-svc-edit="${s.id}">Edit</button>
    <button class="btn btn-danger btn-small" data-svc-del="${s.id}">Delete</button></div></div>`).join('')
    || '<p class="empty-state">No services. Add one above.</p>';
  $('#adminLeadList').innerHTML = db.leads.map(l => leadRow(l)).join('') || '<p class="empty-state">No project leads yet. They appear here when visitors send the brief form.</p>';
  $('#adminMessageList').innerHTML = db.messages.map(m => `
    <div class="admin-row"><div><strong>${esc(m.type)}</strong><p>${esc(m.text)} · ${esc(m.date)}</p></div>
    <div class="actions"><button class="btn btn-danger btn-small" data-msg-del="${m.id}">Delete</button></div></div>`).join('')
    || '<p class="empty-state">No messages yet.</p>';
  const sf = $('#settingsForm');
  sf.announce.value = db.settings.announce; sf.phone.value = db.settings.phone;
  sf.email.value = db.settings.email; sf.address.value = db.settings.address;
}
document.addEventListener('click', e => {
  const edit = e.target.closest('[data-svc-edit]'), del = e.target.closest('[data-svc-del]'),
        ls = e.target.closest('[data-lead-status]'), ld = e.target.closest('[data-lead-del]'),
        md = e.target.closest('[data-msg-del]');
  if (edit) {
    const s = db.services.find(x => x.id === edit.dataset.svcEdit); if (!s) return;
    const f = $('#serviceForm'); f.hidden = false;
    f.id.value = s.id; f.name.value = s.name; f.category.value = s.category;
    f.price.value = s.price; f.time.value = s.time; f.desc.value = s.desc;
    f.scrollIntoView({behavior:'smooth', block:'center'});
  }
  if (del && confirm('Delete this service from the website?')) {
    db.services = db.services.filter(x => x.id !== del.dataset.svcDel);
    save(); renderServices(); renderAdmin(); toast('Service deleted');
  }
  if (ls) {
    const l = db.leads.find(x => x.id === ls.dataset.leadStatus);
    if (l) { l.status = l.status === 'Done' ? 'New' : 'Done'; save(); renderAdmin(); }
  }
  if (ld && confirm('Delete this lead?')) {
    db.leads = db.leads.filter(x => x.id !== ld.dataset.leadDel);
    save(); renderAdmin(); toast('Lead deleted');
  }
  if (md) {
    db.messages = db.messages.filter(x => x.id !== md.dataset.msgDel);
    save(); renderAdmin(); toast('Message deleted');
  }
});
$('#serviceAddBtn').addEventListener('click', () => {
  const f = $('#serviceForm'); f.reset(); f.id.value = ''; f.hidden = false; f.name.focus();
});
$('#serviceCancel').addEventListener('click', () => { $('#serviceForm').hidden = true; });
$('#serviceForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const data = {name:f.name.value.trim(), category:f.category.value, price:+f.price.value,
    time:f.time.value.trim() || 'Ask us', desc:f.desc.value.trim()};
  if (!data.name || !(data.price >= 0)) { toast('Service name and price are required.'); return; }
  if (f.id.value) Object.assign(db.services.find(s => s.id === f.id.value), data);
  else db.services.unshift({id:'s' + Date.now(), icon:'✦', ...data});
  save(); f.hidden = true; renderServices(); renderAdmin();
  toast('Service saved — website updated');
});
$('#settingsForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  db.settings = {announce:f.announce.value.trim(), phone:f.phone.value.trim(),
    email:f.email.value.trim(), address:f.address.value.trim()};
  save(); applySettings(); toast('Settings saved — website updated');
});
$('#resetDataBtn').addEventListener('click', () => {
  if (!confirm('Reset all demo data to the original?')) return;
  db = structuredClone(seed); save(); applySettings(); renderServices(); renderAdmin();
  toast('Demo data reset');
});

/* ---------- init ---------- */
applySettings();
renderServices();
renderWork();

/* ---------- scroll progress + back to top ---------- */
(function(){
  var bar = $('#scrollProgress'), btn = $('#backTopBtn');
  if (!bar || !btn) return;
  function onScroll(){
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    bar.style.width = pct + '%';
    var show = window.scrollY > 600;
    btn.hidden = !show;
    btn.classList.toggle('show', show);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  btn.addEventListener('click', function(){
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'});
  });
  onScroll();
})();

/* ---------- scrollspy: highlight the nav link for the section in view ---------- */
(function(){
  var links = $$('#mainNav a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var byId = {};
  links.forEach(function(a){ byId[a.getAttribute('href').slice(1)] = a; });
  function setActive(id){
    links.forEach(function(a){
      var on = a === byId[id];
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  var seen = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if (en.isIntersecting) setActive(en.target.id); });
  }, {rootMargin: '-40% 0px -55% 0px'});
  Object.keys(byId).forEach(function(id){
    var el = document.getElementById(id);
    if (el) seen.observe(el);
  });
})();
