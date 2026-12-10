/* ============================================================
   SARAS COFFEE HOUSE — Google presence PREVIEW
   Single config block: all facts + placeholders live here.
   ============================================================ */
const SITE = {
  name: "Saras Coffee House",        // TODO confirm signboard spelling (Google shows "Saaras")
  nameLive: "Saaras coffee house",   // exactly as it appears on Google today
  nameTa: "சாரஸ் காபி ஹவுஸ்",
  tagline: "T Nagar's coffee stop",

  address: "58, T Nagar, Ramanathapuram, Coimbatore 641045",

  // VERIFIED LIVE FACTS (Google Maps, checked today)
  today: { rating: 4.0, reviews: 5, photos: 23, phone: false, website: false },

  // NEVER show higher rating/review counts/call numbers for "After".
  // After-state keeps the same real 4.0 · 5 — placeholders only elsewhere.

  phone: "",        // TODO NEEDS OWNER
  whatsapp: "",     // TODO NEEDS OWNER
  website: "sarascoffee.example",  // placeholder domain
  instagram: "@saarascoffeehouse",

  hours: { open: "06:15", close: "21:30", days: "Mo-Su" },
  mapsLink: "https://www.google.com/maps/place/?q=place_id:ChIJr8DYBABZqDsRd0JlF5SQ1rk",
  realSite: "https://rgokulkrishna44-debug.github.io/saras-coffee-house/",

  pricePlaceholder: "₹[PRICE]",
};

/* ============ i18n ============ */
const I18N = {
  en: {
    heroSub:"Today your listing is missing a phone number and a website. Here's the same listing — and your future website — once every field, photo and post is in place.",
    sKicker:"Step 1 · Search", sTitle:"When someone searches \u201ccoffee shop Ramanathapuram\u201d",
    mKicker:"Step 2 · Maps", mTitle:"Your full listing page, filled in",
    mSub:"Tap the tabs — same structure as the real Maps panel.",
    oKicker:"Step 3 · Behind the scenes", oTitle:"What we manage every week — about 10 minutes of your time",
    oSub:"No dashboards to learn, no fake numbers — we show you real insights monthly and you approve everything before it goes live.",
    cKicker:"Step 4 · Content engine", cTitle:"Ready-to-publish posts, answers & replies",
    postsH:"6 posts ready — week 1 calendar", qaH:"8 questions customers actually ask — answered", repH:"The reply waiting to happen",
    wKicker:"Step 5 · Your website", wTitle:"Already built — same brand, same motion",
    wSub:"Live preview of the real site: scroll-driven hero, signature chapters, 81-item menu, day timeline, gallery and map.",
    ofKicker:"The offer", ofTitle:"Free setup. Then we run it.",
    of1:"Claim & verify your listing — we prepare, you click",
    of2:"Every field, photo plan, menu, posts & Q&A filled",
    of3:"Website already live — just needs your phone number",
    of4:"Weekly posts + review replies, ~10 min of your time",
    ofPrice:"/ month management · placeholder", ofNote:"No lock-in. Cancel anytime.",
  },
  ta: {
    heroSub:"Inru ungal listing-il phone number-um website-um illai. Ellaa details-um fill aana apram enna irukumnu ippo kaattugiren.",
    sKicker:"Padil 1 · Search", sTitle:"\u201ccoffee shop Ramanathapuram\u201d-nnu someone search panna",
    mKicker:"Padil 2 · Maps", mTitle:"Ungal full listing page, fill aagum",
    mSub:"Tabs-ah thodungu paakunga — real Maps panel mathiri.",
    oKicker:"Padil 3 · Pinnaadi", oTitle:"Naalae naanga yenna seivom — ungaluku 10 nimisham mattum",
    oSub:"Fake numbers illa — real insights-ah monthly kaattuvom, ellam ungaloda approval apram thaan.",
    cKicker:"Padil 4 · Content", cTitle:"Ready-a irukkura posts, answers & replies",
    postsH:"6 posts ready — first week calendar", qaH:"Vandhu kelukkura 8 questions-kku answers", repH:"Replied ka appadi irukku",
    wKicker:"Padil 5 · Ungal website", wTitle:"Already build airukku — same brand",
    wSub:"Real site live preview: scroll hero, signature chapters, 81-item menu, day timeline, gallery, map.",
    ofKicker:"Offer", ofTitle:"Free setup. Apparam naanga run panrom.",
    of1:"Claim & verify — naanga prepare seivom, ungal click pannunga",
    of2:"Ellaa fields, photo plan, menu, posts & Q&A fill",
    of3:"Website already live — phone number mattum venum",
    of4:"Weekly posts + review replies, ~10 nimisham ungal time",
    ofPrice:"/ maatham management · placeholder", ofNote:"No lock-in. Yenga vendiyum mudiyum.",
  }
};

let lang = "en";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function t(k){ return (I18N[lang]&&I18N[lang][k]) || I18N.en[k] || k; }
function applyLang(){
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  $("#langBtn").textContent = lang==="en" ? "தமிழ்" : "EN";
}

/* ============ Q&A data ============ */
const QA = [
  ["Is filter coffee available all day?","Yes — filter kaapi, masala tea and badham milk are served every day 6:15 AM to 9:30 PM."],
  ["What's the must-try?","The signature trio: filter kaapi, bun maska and chilled badham milk. Most regulars order all three."],
  ["Is it family and veg friendly?","Very. Everything on the menu is vegetarian, seating is calm, and it's a regular family spot in the evenings."],
  ["Is parking available?","Street parking on T Nagar plus a free parking lot nearby — spaces can be tight at peak hours."],
  ["Can I work or study here?","Seating is quiet and easy to talk in. We're a coffee stop first, so plugs and Wi-Fi aren't guaranteed."],
  ["What does it cost?","Budget-friendly — filter coffee from ₹90, bun maska ₹60, most snacks under ₹150."],
  ["Do you deliver or take away?","Takeaway yes — call ahead. Delivery [confirm with owner]."],
  ["Open on holidays?","[Confirm holiday hours with owner — draft: reduced hours on major festivals.]"],
];

/* ============ QR placeholder pattern ============ */
function renderQR(){
  const box = $("#qrBox"); if(!box) return;
  let seed = 7;
  const rnd = () => (seed = (seed*1103515245+12345)%2147483648)/2147483648;
  let html = "";
  for(let y=0;y<11;y++)for(let x=0;x<11;x++){
    const corner = (x<3&&y<3)||(x>7&&y<3)||(x<3&&y>7);
    const on = corner ? ((x%3===1||y%3===1)?false:true) : rnd()>0.52;
    html += `<i class="${on?"on":""}"></i>`;
  }
  box.innerHTML = html;
}

/* ============ maps tabs ============ */
function initTabs(){
  const tabs = $$("#mapsTabs .mtab");
  tabs.forEach(b=>b.onclick=()=>{
    tabs.forEach(x=>x.classList.toggle("active",x===b));
    $$(".mpane").forEach(p=>p.classList.toggle("active",p.dataset.pane===b.dataset.tab));
  });
}

/* ============ reveals ============ */
function initReveals(){
  const els = $$(".rv");
  if("IntersectionObserver" in window){
    const io = new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}
    }),{rootMargin:"0px 0px -8% 0px",threshold:.1});
    els.forEach(el=>io.observe(el));
  } else els.forEach(el=>el.classList.add("in"));
}

/* ============ word split hero ============ */
function splitHero(){
  const el = $("#heroH"); if(!el||el.dataset.done)return; el.dataset.done="1";
  const frag=document.createDocumentFragment();
  const walk=(node,parent)=>{
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===Node.TEXT_NODE){
        n.textContent.split(/(\s+)/).forEach(tok=>{
          if(!tok.trim()){parent.appendChild(document.createTextNode(tok));return}
          const s=document.createElement("span");s.className="w";
          const i=document.createElement("span");i.textContent=tok;s.appendChild(i);parent.appendChild(s);
        });
      } else if(n.nodeName==="BR"){parent.appendChild(n.cloneNode(true))}
      else{const c=n.cloneNode(false);walk(n,c);parent.appendChild(c)}
    });
  };
  walk(el,frag);el.textContent="";el.appendChild(frag);
  [...el.querySelectorAll(".w>span")].forEach((s,i)=>s.style.transitionDelay=(i*60)+"ms");
  requestAnimationFrame(()=>setTimeout(()=>el.classList.add("in"),120));
}

/* CSS for word reveal (injected so markup stays clean) */
const st=document.createElement("style");
st.textContent=`
.w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}
.w>span{display:inline-block;transform:translateY(112%);transition:transform 1s cubic-bezier(.2,.7,.2,1)}
#heroH.in .w>span{transform:none}
@media(prefers-reduced-motion:reduce){.w>span{transform:none!important;transition:none!important}}
`;
document.head.appendChild(st);

document.addEventListener("DOMContentLoaded",()=>{
  splitHero(); renderQR(); initTabs(); initReveals(); applyLang();
  $("#qaList").innerHTML = QA.map(([q,a])=>`
    <details class="qa-item rv"><summary>${q}</summary><p>${a}</p></details>`).join("");
  initReveals();
  $("#langBtn").onclick=()=>{lang=lang==="en"?"ta":"en";applyLang()};
});
