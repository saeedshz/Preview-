const root = document.documentElement;
const languageButton = document.querySelector("#languageButton");
const themeButtons = document.querySelectorAll("[data-theme-value]");

const translations = {
  sv: {
    navHome: "HEM",
    navAbout: "OM OSS",
    navCakes: "TÅRTOR",
    navProducts: "PRODUKTER",
    navCollab: "SAMARBETE",
    navBlog: "BLOGG",
    subCakes: "TÅRTOR",
    subChocolate: "CHOKLAD",
    subMacarons: "MACARONS",
    navGallery: "GALLERI",
    navContact: "KONTAKT",
    productsEyebrow: "S&A CAKE PATISSERIE · PRODUKTER",
    productsTitle: "Produkter för dina viktigaste ögonblick.",
    productsLead: "Utforska våra tre huvudkategorier. Sortiment, smak, storlek och utförande bekräftas alltid i samband med din förfrågan.",
    productsCakesText: "Personliga tårtor för bröllop, födelsedag, student och andra firanden.",
    productsChocolateText: "Chokladbaserade beställningar med fokus på smak, textur och presentation.",
    productsMacaronsText: "Macarons för mindre firanden, dessertbord, presenter och event.",
    exploreCategory: "UTFORSKA KATEGORIN",
    cakesPageEyebrow: "PRODUKTER · TÅRTOR",
    cakesPageTitle: "Tårtor, skapade en i taget.",
    cakesPageLead: "Varje tårta formas efter tillfälle, antal personer, smak och visuellt uttryck. Skicka din idé så går vi igenom detaljerna manuellt.",
    chocolatePageEyebrow: "PRODUKTER · CHOKLAD",
    chocolatePageTitle: "Choklad med ett personligt uttryck.",
    chocolatePageLead: "För chokladbaserade beställningar anpassas smak, format och presentation efter tillfälle och önskemål. Aktuellt sortiment och pris bekräftas vid förfrågan.",
    macaronsPageEyebrow: "PRODUKTER · MACARONS",
    macaronsPageTitle: "Macarons för små och stora firanden.",
    macaronsPageLead: "Färger, smaker och antal planeras efter tillfälle och tillgänglighet. Skicka en förfrågan så hjälper vi dig vidare.",
    collabEyebrow: "SAMARBETE",
    collabTitle: "Samarbeten för event, företag och festlokaler.",
    collabLead: "Vi välkomnar förfrågningar från företag, eventplanerare, festlokaler och andra verksamheter som söker ett personligt och professionellt upplägg.",
    blogEyebrow: "S&A CAKE PATISSERIE · BLOGG",
    blogTitle: "Inspiration, planering och hantverk.",
    blogLead: "Artiklar och guider för dig som planerar ett firande, väljer tårta eller vill förstå mer om vårt arbetssätt.",
    order: "BESTÄLL",
    heroTitle: "Skapad för<br />ditt<br /><em>ögonblick.</em>",
    heroLead: "Handgjorda tårtor skapade med<br />precision, smak och personlighet.",
    startOrder: "STARTA DIN BESTÄLLNING",
    seeGallery: "Se galleri",
    scrollDown: "SCROLLA NER",
    feeling: "More<br />than cake<br />it's a<br />feeling<br /><span>♡</span>",
    featureNatural: "NATURLIGA<br />RÅVAROR",
    featureHandmade: "HANDGJORT<br />MED KÄRLEK",
    featureDesigns: "UNIKA DESIGNS<br />FÖR ALLA TILLFÄLLEN",
    featureClients: "FÖR PRIVATPERSONER<br />OCH FÖRETAG",
    ourCakes: "VÅRA TÅRTOR",
    cakesHeading: "Mer än bara tårta<br /><em>– det är en känsla</em>",
    wedding: "Bröllopstårtor",
    birthday: "Födelsedagstårtor",
    graduation: "Studenttårtor",
    kids: "Barntårtor",
    craftLabel: "HANTVERK",
    craftHeading: "Gjorda för hand,<br />en i taget.",
    footerTagline: "Handgjorda tårtor för dina viktigaste ögonblick.",
    footerExplore: "UTFORSKA",
    footerContact: "KONTAKT",
    contactUs: "Kontakta oss",
    backTop: "Till toppen ↑"
  },
  en: {
    navHome: "HOME",
    navAbout: "ABOUT",
    navCakes: "CAKES",
    navProducts: "PRODUCTS",
    navCollab: "PARTNERS",
    navBlog: "BLOG",
    subCakes: "CAKES",
    subChocolate: "CHOCOLATE",
    subMacarons: "MACARONS",
    navGallery: "GALLERY",
    navContact: "CONTACT",
    productsEyebrow: "S&A CAKE PATISSERIE · PRODUCTS",
    productsTitle: "Products for your most important moments.",
    productsLead: "Explore our three main categories. Range, flavour, size and execution are always confirmed as part of your enquiry.",
    productsCakesText: "Personal cakes for weddings, birthdays, graduations and other celebrations.",
    productsChocolateText: "Chocolate-based orders with a focus on flavour, texture and presentation.",
    productsMacaronsText: "Macarons for smaller celebrations, dessert tables, gifts and events.",
    exploreCategory: "EXPLORE CATEGORY",
    cakesPageEyebrow: "PRODUCTS · CAKES",
    cakesPageTitle: "Cakes, made one at a time.",
    cakesPageLead: "Each cake is shaped around the occasion, guest count, flavour and visual direction. Send your idea and we will review the details manually.",
    chocolatePageEyebrow: "PRODUCTS · CHOCOLATE",
    chocolatePageTitle: "Chocolate with a personal expression.",
    chocolatePageLead: "For chocolate-based orders, flavour, format and presentation are adapted to the occasion and request. Current range and price are confirmed with your enquiry.",
    macaronsPageEyebrow: "PRODUCTS · MACARONS",
    macaronsPageTitle: "Macarons for small and large celebrations.",
    macaronsPageLead: "Colours, flavours and quantities are planned around the occasion and availability. Send an enquiry and we will help you further.",
    collabEyebrow: "PARTNERS",
    collabTitle: "Partnerships for events, businesses and venues.",
    collabLead: "We welcome enquiries from businesses, event planners, venues and other organisations looking for a personal and professional setup.",
    blogEyebrow: "S&A CAKE PATISSERIE · BLOG",
    blogTitle: "Inspiration, planning and craft.",
    blogLead: "Articles and guides for anyone planning a celebration, choosing a cake or wanting to learn more about our approach.",
    order: "ORDER",
    heroTitle: "Created for<br />your<br /><em>moment.</em>",
    heroLead: "Handmade cakes created with<br />precision, flavour and personality.",
    startOrder: "START YOUR ORDER",
    seeGallery: "View gallery",
    scrollDown: "SCROLL DOWN",
    feeling: "More<br />than cake<br />it's a<br />feeling<br /><span>♡</span>",
    featureNatural: "NATURAL<br />INGREDIENTS",
    featureHandmade: "HANDMADE<br />WITH LOVE",
    featureDesigns: "UNIQUE DESIGNS<br />FOR EVERY OCCASION",
    featureClients: "FOR INDIVIDUALS<br />AND BUSINESSES",
    ourCakes: "OUR CAKES",
    cakesHeading: "More than just cake<br /><em>– it's a feeling</em>",
    wedding: "Wedding cakes",
    birthday: "Birthday cakes",
    graduation: "Graduation cakes",
    kids: "Children's cakes",
    craftLabel: "CRAFT",
    craftHeading: "Made by hand,<br />one at a time.",
    footerTagline: "Handmade cakes for your most important moments.",
    footerExplore: "EXPLORE",
    footerContact: "CONTACT",
    contactUs: "Contact us",
    backTop: "Back to top ↑"
  }
};

function applyLanguage(language) {
  const dictionary = translations[language];

  document.documentElement.lang = language === "sv" ? "sv" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });

  if (languageButton) languageButton.textContent = language === "sv" ? "SV / EN" : "EN / SV";
  document.querySelectorAll('[data-sv][data-en]').forEach(el=>el.innerHTML=el.dataset[language]);
  localStorage.setItem("sa-language", language);
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  document.querySelectorAll('img[data-dark-src]').forEach(img=>{img.src=theme==='light'?img.dataset.lightSrc:img.dataset.darkSrc;});

  themeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.themeValue === theme);
    button.setAttribute("aria-pressed", String(button.dataset.themeValue === theme));
  });

  localStorage.setItem("sa-theme", theme);
}

languageButton?.addEventListener("click", () => {
  const nextLanguage = root.lang === "sv" ? "en" : "sv";
  const filename=location.pathname.split('/').pop()||'index.html';
  location.href=(nextLanguage==='en'?'./en/':'../')+filename;
});

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.themeValue);
  });
});

const savedTheme = localStorage.getItem("sa-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
applyTheme(["dark","light"].includes(savedTheme)?savedTheme:preferredTheme);

const savedLanguage = location.pathname.includes("/en/") ? "en" : "sv";
applyLanguage(savedLanguage);

const menuToggle=document.querySelector(".mobile-menu-toggle");
const menu=document.querySelector("#main-navigation");
menuToggle?.addEventListener("click",()=>{
 const opened=menu.classList.toggle("is-open");
 menuToggle.setAttribute("aria-expanded",String(opened));
 menuToggle.setAttribute("aria-label",root.lang==="en"?(opened?"Close menu":"Open menu"):(opened?"Stäng menyn":"Öppna menyn"));
});
menu?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{menu.classList.remove("is-open");menuToggle?.setAttribute("aria-expanded","false")}));
const reel=document.querySelector(".home-reel");
if(reel&&"IntersectionObserver" in window){
 const observer=new IntersectionObserver(entries=>{for(const e of entries){reel.style.opacity=String(Math.min(1,Math.max(0,e.intersectionRatio*1.6)));}}, {threshold:[0,.1,.25,.5,.75,1]});
 observer.observe(reel);
}


menuToggle?.addEventListener('keydown',e=>{if(e.key==='Escape'){menu?.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.classList.contains('is-open')){menu.classList.remove('is-open');menuToggle?.setAttribute('aria-expanded','false');menuToggle?.focus();}});
themeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeValue===root.dataset.theme)));
const originalTheme=applyTheme;applyTheme=function(t){originalTheme(t);themeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeValue===t)));};
