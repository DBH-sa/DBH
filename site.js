// Shared header, footer, language and page transitions for DBH inner pages.
(function () {
const SITE = {
 ar: { dir: "rtl", sw: "English", skip: "تخطَّ إلى المحتوى", cta: "طلب استشارة", menu: "القائمة", close: "إغلاق",
  nav: ["الرئيسية", "من نحن", "الخدمات", "الخبرات", "القيادة", "تواصل معنا"],
  fExplore: "استكشف", fContact: "تواصل معنا", fFollow: "تابعنا", slogan: "من القرارات إلى أثر مستدام.",
  legal: ["سياسة الخصوصية", "شروط الاستخدام"],
  id: "ديجتال بزنس هاوس شركة سعودية مسجّلة وفق أنظمة المملكة العربية السعودية، ومقرها الرئيسي في مدينة الرياض.",
  ctaEy: "الخطوة التالية", ctaH: "لديك قرار أو مشروع؟ ناقشه معنا", ctaP: "تواصل معنا لمناقشة احتياجات مؤسستك والخطوة التالية.", ctaWa: "راسلنا على واتساب", trySim: "جرّب قرارك في المحاكي",
  wa: "مرحبًا ديجتال بزنس هاوس، أرغب في طلب استشارة بشأن خدماتكم.", notesT: "ملاحظات للمراجعة (لا تظهر في الموقع)", home: "الرئيسية", name: "ديجتال بزنس هاوس", hq: "الرياض، المملكة العربية السعودية", desc: "ديجتال بزنس هاوس شركة سعودية يقع مقرها الرئيسي في الرياض، وتقدم للمؤسسات حلول أعمال متكاملة وخدمات استشارية وتقنية وتنفيذية." },
 en: { dir: "ltr", sw: "العربية", skip: "Skip to content", cta: "Request a consultation", menu: "Menu", close: "Close",
  nav: ["Home", "About", "Services", "Expertise", "Leadership", "Contact"],
  fExplore: "Explore", fContact: "Contact us", fFollow: "Follow us", slogan: "From Decisions to Sustainable Impact.",
  legal: ["Privacy Policy", "Terms of Service"],
  id: "Digital Business House is a Saudi company registered under the laws of the Kingdom of Saudi Arabia, headquartered in Riyadh.",
  ctaEy: "Next step", ctaH: "Have a decision or a project? Discuss it with us", ctaP: "Get in touch to discuss your organization’s needs and next steps.", ctaWa: "Message us on WhatsApp", trySim: "Try your decision in the simulator",
  wa: "Hello Digital Business House, I would like to request a consultation about your services.", notesT: "Review notes (not on the live site)", home: "Home", name: "Digital Business House", hq: "Riyadh, Saudi Arabia", desc: "Digital Business House is a Saudi company headquartered in Riyadh. It provides integrated business solutions and advisory, technology, and delivery services to organizations." }
};
const HREF = ["index.html", "about.html", "services.html", "expertise.html", "leadership.html", "contact.html"];
const LEGAL = ["privacy.html", "terms.html"];
const NICO = ["i-home", "i-info", "i-layers", "i-award", "i-users", "i-chat"];
const SOC = [["LinkedIn", "https://www.linkedin.com/company/dbh-sa/", "linkedin"], ["Facebook", "https://www.facebook.com/DBH.DigitalBusinessHouse.sa/", "facebook"], ["YouTube", "https://www.youtube.com/@DBH.SaudiArabia", "youtube"], ["Instagram", "https://www.instagram.com/digitalbusinesshouse.sa/", "instagram"], ["X", "https://x.com/DBHsaudiArabia", "x"], ["TikTok", "https://www.tiktok.com/@dbh.sa", "tiktok"], ["Snapchat", "https://www.snapchat.com/add/dbh.saudiarabia", "snapchat"]];
const BRAND = {"facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "youtube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "snapchat": "M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z", "whatsapp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "linkedin": "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45z"};
const soc = () => `<div class="soc2">${SOC.map(s => `<a class="si si-${s[2]}" href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[0]}" title="${s[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${BRAND[s[2]]}"/></svg></a>`).join("")}</div>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const VT = false;
try { sessionStorage.removeItem("dbh-vt"); } catch (e) {}
try { localStorage.removeItem("dbh-tone"); } catch (e) {}
let lang = localStorage.getItem("dbh-lang") === "en" ? "en" : "ar";
const waLink = () => "https://wa.me/966502548246?text=" + encodeURIComponent(SITE[lang].wa);
const ic = (id, cls = "") => `<svg class="ic ${cls}" aria-hidden="true"><use href="#${id}"/> <symbol id="g-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></symbol>
 <symbol id="g-spark" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></symbol>
 <symbol id="g-hand" viewBox="0 0 24 24"><path d="M3 12l4-4 4 2 3-2 7 5"/><path d="M7 8l-4 4 6 6 2-1 2 1 6-5"/><path d="M11 17l-2-2M13 15l-2-2"/></symbol>
 <symbol id="g-trend" viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></symbol>
 <symbol id="g-eye" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
 <symbol id="g-pen" viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></symbol>
 <symbol id="g-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></symbol>
 <symbol id="g-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/><path d="M5 21h14"/></symbol>
 <symbol id="g-chip" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></symbol>
 <symbol id="g-card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></symbol>
 <symbol id="g-cap" viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></symbol>
 <symbol id="g-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></symbol>
</svg>`;

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
 <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
 <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></symbol>
 <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
 <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
 <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/></symbol>
 <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></symbol>
 <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></symbol>
 <symbol id="i-bank" viewBox="0 0 24 24"><path d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></symbol>
 <symbol id="i-health" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></symbol>
 <symbol id="i-server" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="7" rx="2"/><path d="M8 6.5h.01M8 17.5h.01"/></symbol>
 <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></symbol>
 <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></symbol>
 <symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></symbol>
 <symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/></symbol>
 <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.6 3.2-6 6.5-6s6 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.4c2 .8 3.3 2.9 3.5 5.6"/></symbol>
 <symbol id="i-part" viewBox="0 0 24 24"><circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/></symbol>
 <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></symbol>
</svg>`;

function chrome(cur) {
 const t = SITE[lang];
 document.documentElement.lang = lang; document.documentElement.dir = t.dir;
 $("dbhHead").innerHTML = `<div class="wrap"><div class="hd"><a class="logo" href="index.html" data-go aria-label="${esc(t.name)}"><img class="lf" src="logo-full.png" alt="${esc(t.name)}" width="491" height="356"></a><nav aria-label="${lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}">${t.nav.map((n, i) => `<a href="${HREF[i]}" ${i === cur ? 'aria-current="page"' : "data-go"}>${esc(n)}</a>`).join("")}</nav><span class="sp"></span><button class="lang" type="button" data-lang>${t.sw}</button><a class="cta" href="${waLink()}" target="_blank" rel="noopener">${ic("i-chat")}${esc(t.cta)}</a><button class="mnu" type="button" data-mnu aria-label="${t.menu}">${ic("i-menu")}</button></div></div>`;
 $("dbhDrawer").innerHTML = `<div class="pn"><button class="mnu" style="display:grid;align-self:flex-end" type="button" data-mnu aria-label="${t.close}">${ic("i-x")}</button>${t.nav.map((n, i) => `<a href="${HREF[i]}" ${i === cur ? 'aria-current="page"' : "data-go"}>${esc(n)}</a>`).join("")}<a class="cta" style="margin-top:14px;justify-content:center;border:0" href="${waLink()}" target="_blank" rel="noopener">${esc(t.cta)}</a></div>`;
 const close = $("dbhClose");
 if (close) close.innerHTML = `<div class="wrap"><div class="cbox" data-in><span class="cmark"><img src="logo-full.png" alt=""></span><div class="ctx"><div class="ey">${esc(t.ctaEy)}</div><h2>${esc(t.ctaH)}</h2><p>${esc(t.ctaP)}</p></div><div class="cact"><a class="wbtn" href="${waLink()}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${BRAND.whatsapp}"/></svg>${esc(t.ctaWa)}</a><a class="ghost" href="index.html#sim" data-go>${esc(t.trySim)} ${ic("i-arrow", "dir")}</a><div class="cline"><a href="tel:+966502548246" dir="ltr">${ic("i-phone")}+966502548246</a><a href="mailto:info@dbh.sa">${ic("i-mail")}info@dbh.sa</a></div></div></div></div>`;
 $("dbhFoot").innerHTML = `<div class="wrap"><div class="fgrid">
  <div class="fbrand"><a class="flogo" href="index.html" data-go aria-label="${esc(t.name)}"><img src="logo-full.png" alt="${esc(t.name)}"></a><div><b class="fname">${esc(t.name)}</b><p>${esc(t.slogan)}</p><span class="ftag">INSPIRE · INNOVATE · GROW</span></div></div>
  <div><h2 class="fh">${t.fExplore}</h2><div class="flinks">${t.nav.map((n, i) => `<a href="${HREF[i]}" data-go>${ic(NICO[i])}<span>${esc(n)}</span></a>`).join("")}</div></div>
  <div><h2 class="fh">${t.fContact}</h2><div class="fcon"><a href="tel:+966502548246">${ic("i-phone")}<span class="num" dir="ltr">+966 50 254 8246</span></a><a href="mailto:info@dbh.sa">${ic("i-mail")}<span dir="ltr">info@dbh.sa</span></a><a href="${waLink()}" target="_blank" rel="noopener"><svg class="ic wai" viewBox="0 0 24 24" aria-hidden="true"><path d="${BRAND.whatsapp}"/></svg><span>${lang === "ar" ? "واتساب" : "WhatsApp"}</span></a><span class="frow">${ic("i-pin")}<span>${esc(t.hq)}</span></span></div></div>
  <div><h2 class="fh">${t.fFollow}</h2>${soc()}</div></div>
  <div class="fbot"><span>© 2026 ${esc(t.name)}</span><nav>${t.legal.map((l, i) => `<a href="${LEGAL[i]}" data-go>${esc(l)}</a>`).join("")}</nav></div><p class="fid">${esc(t.id)}</p></div>`;
 $("skipL").textContent = t.skip;
 document.querySelectorAll("[data-brand]").forEach(e => e.textContent = t.name);
 const wf = $("waf"); if (wf) { wf.href = waLink(); wf.querySelector("span").textContent = lang === "ar" ? "واتساب" : "WhatsApp"; wf.setAttribute("aria-label", t.cta + " · WhatsApp"); }
}
const $ = id => document.getElementById(id);
function meta() {
 const t = SITE[lang], h = document.head, set = (sel, mk) => { let e = h.querySelector(sel); if (!e) { e = mk(); h.appendChild(e); } return e; };
 set('meta[name=description]', () => Object.assign(document.createElement("meta"), { name: "description" })).content = t.desc;
 set('meta[property="og:title"]', () => { const m = document.createElement("meta"); m.setAttribute("property", "og:title"); return m; }).content = document.title;
 set('meta[property="og:description"]', () => { const m = document.createElement("meta"); m.setAttribute("property", "og:description"); return m; }).content = t.desc;
 set('meta[property="og:image"]', () => { const m = document.createElement("meta"); m.setAttribute("property", "og:image"); return m; }).content = "logo-mark.png";
 set('link[rel=icon]', () => Object.assign(document.createElement("link"), { rel: "icon", type: "image/png" })).href = "logo-mark.png";
}

function markIn() {
 const els = document.querySelectorAll("[data-in]:not(.in)");
 if (reduce || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
 els.forEach(e => io.observe(e));
}

// Official logos, each captured from the organization's own website (see logos/ and the review notes).
const LOGO = [["مصرف الإنماء", "alinma.png"], ["البنك الإسلامي الأردني", "jib.png"], ["بنك التضامن", "tadhamon.png"], ["البنك التجاري اليمني", "ycb.png"], ["بنك الأمل للتمويل الأصغر", "alamal.png"], ["شركة Loan للتمويل الأصغر", "loan.png"], ["LOAN Finance", "loan.png"], ["مستشفى الحمادي", "alhammadi.png"], ["ROSHN GROUP", "roshn-dark.png"], ["Ruijie", "ruijie.png"]];
function logo(name) { const n = String(name); const m = LOGO.find(l => n === l[0] || n.startsWith(l[0])); return m ? { src: "logos/" + m[1], dark: !!m[2], bg: typeof m[2] === "string" ? m[2] : "" } : null; }
function logoTile(name, meta, type, chips) {
 const l = logo(name), m = chips && chips.length ? chips.join(" · ") : meta || "";
 return `<figure class="et">${l ? `<span class="etl"><img src="${l.src}" alt="${esc(name)}"></span>` : `<span class="etl etw" lang="ar" dir="rtl">${esc(name)}</span>`}<figcaption lang="ar" dir="rtl">${l ? `<b>${esc(name)}</b>` : ""}${m ? `<small>${esc(m)}</small>` : ""}</figcaption></figure>`;
}
function entities(el) {
 const P = window.PROFILE; if (!P || !el) return;
 const ar = lang === "ar", H = P.tracks.find(t => t.k === "health");
 const G = [["banks", ar ? "بنوك ومؤسسات مالية" : "Banks and financial institutions", P.gov.banks.map(b => [b[0], b[1]])],
  ["hosp", ar ? "مستشفيات" : "Hospitals", H.hosp.map(h => [h[0], [h[1], h[2]].filter(Boolean).join(" · ")])],
  ["part", ar ? "شركاء" : "Partners", P.partners.list.map(p => [p[0], p[1]])]];
 const cur = el.dataset.f || "all", all = G.reduce((a, g) => a + g[2].length, 0);
 const items = G.filter(g => cur === "all" || g[0] === cur).flatMap(g => g[2]);
 const tile = x => logoTile(x[0], x[1]);
 el.innerHTML = `<div class="e3h"><div class="e3t" role="tablist">${[["all", ar ? "الكل" : "All", all]].concat(G.map(g => [g[0], g[1], g[2].length])).map(t => `<button type="button" role="tab" data-ef="${t[0]}" aria-selected="${t[0] === cur}">${esc(t[1])} <em>${t[2]}</em></button>`).join("")}</div><div class="e3a"><button type="button" data-es="-1" aria-label="${ar ? "السابق" : "Previous"}">${ic("i-arrow", "e3p")}</button><button type="button" data-es="1" aria-label="${ar ? "التالي" : "Next"}">${ic("i-arrow", "e3n")}</button></div></div><div class="e3r" tabindex="0"><div class="e3l">${items.map(tile).join("")}</div></div>`;
 requestAnimationFrame(() => { const r = el.querySelector(".e3r"); el.querySelector(".e3a").hidden = r.scrollWidth <= r.clientWidth + 4; });
}
document.addEventListener("click", e => {
 const b = e.target.closest("[data-ef]"); if (b) { const w = b.closest("[data-ents]"); if (w) { w.dataset.f = b.dataset.ef; entities(w); } return; }
 const sb = e.target.closest("[data-es]"); if (sb) { const r = sb.closest("[data-ents]").querySelector(".e3r"); const d = +sb.dataset.es * (lang === "ar" ? -1 : 1); r.scrollBy({ left: d * r.clientWidth * .8, behavior: "smooth" }); }
});

window.DBH = {
 esc, ic, get lang() { return lang; }, waLink, BRAND, wa: (txt) => "https://wa.me/966502548246?text=" + encodeURIComponent(txt), get name() { return SITE[lang].name; },
 init(cur, paint, notes) {
  document.body.insertAdjacentHTML("afterbegin", SPRITE + `<a class="skip" id="skipL" href="#main"></a><header id="dbhHead"></header><div class="drawer" id="dbhDrawer"></div>`);
  document.body.insertAdjacentHTML("beforeend", `<footer id="dbhFoot"></footer><button class="nbtn" id="nbtn" type="button" aria-expanded="false"></button><div class="npan" id="npan" hidden></div><a class="waf" id="waf" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${BRAND.whatsapp}"/></svg><span></span></a>`);
  const all = () => { chrome(cur); paint(lang); meta(); const n = notes ? notes[lang] : []; $("nbtn").hidden = !n.length; $("nbtn").textContent = SITE[lang].notesT; $("npan").innerHTML = `<b>${SITE[lang].notesT}</b><ul>${n.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`; markIn(); };
  all();
  addEventListener("scroll", () => $("dbhHead").classList.toggle("sc", scrollY > 30), { passive: true });
  document.addEventListener("click", e => {
   if (e.target.closest("[data-lang]")) { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("dbh-lang", lang); document.startViewTransition && !reduce ? document.startViewTransition(all) : all(); return; }
   if (e.target.closest("[data-mnu]")) { $("dbhDrawer").classList.toggle("on"); return; }
   if (e.target === $("dbhDrawer")) { $("dbhDrawer").classList.remove("on"); return; }
   if (e.target.closest("#nbtn")) { const p = $("npan"); p.hidden = !p.hidden; $("nbtn").setAttribute("aria-expanded", !p.hidden); return; }
   const a = e.target.closest("a[data-go]");
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") $("dbhDrawer").classList.remove("on"); });
 },
 markIn, entities, logo, logoTile
};
})();
