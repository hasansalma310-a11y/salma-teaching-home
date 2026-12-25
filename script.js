const menuToggle=document.getElementById("menuToggle");
const navMenu=document.getElementById("navMenu");
menuToggle.addEventListener("click",()=>{const open=navMenu.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{navMenu.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
const languageToggle=document.getElementById("languageToggle");
let language="en";
function setLanguage(next){language=next;document.documentElement.lang=next;document.body.classList.toggle("bn",next==="bn");document.querySelectorAll("[data-en][data-bn]").forEach(el=>{el.textContent=el.dataset[next];});document.querySelectorAll("[data-en-placeholder][data-bn-placeholder]").forEach(el=>{el.placeholder=el.dataset[next+"Placeholder"];});languageToggle.textContent=next==="en"?"EN | বাংলা":"বাংলা | EN";}
languageToggle.addEventListener("click",()=>setLanguage(language==="en"?"bn":"en"));
const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...document.querySelectorAll(".nav-link")];
function updateActive(){let current="home";for(const section of sections){if(window.scrollY+130>=section.offsetTop)current=section.id;}navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+current));}
window.addEventListener("scroll",updateActive,{passive:true});updateActive();
const form=document.getElementById("inquiryForm");
form.addEventListener("submit",event=>{event.preventDefault();const name=document.getElementById("studentName").value.trim();const phone=document.getElementById("phone").value.trim();const level=document.getElementById("classLevel").value;const message=document.getElementById("message").value.trim();const digits=phone.replace(/[\s()+-]/g,"");const validPhone=/^(?:\+?88)?01[3-9]\d{8}$/.test(digits);
document.getElementById("nameError").textContent=name?"":(language==="bn"?"নাম লিখুন।":"Please enter a name.");
document.getElementById("phoneError").textContent=validPhone?"":(language==="bn"?"সঠিক বাংলাদেশি মোবাইল নম্বর লিখুন।":"Enter a valid Bangladesh mobile number.");
document.getElementById("classError").textContent=level?"":(language==="bn"?"একটি শ্রেণি নির্বাচন করুন।":"Please select a class.");
if(!name||!validPhone||!level){document.getElementById("formMessage").textContent="";return;}
const text=["Salma Teaching Home - Inquiry","Name: "+name,"Phone: "+phone,"Class: "+level,"Message: "+(message||"N/A")].join("\n");
document.getElementById("formMessage").textContent=language==="bn"?"হোয়াটসঅ্যাপ খুলছে—বার্তাটি দেখে পাঠিয়ে দিন।":"Opening WhatsApp—please review and send your message.";
window.open("https://wa.me/8801718648289?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
});
