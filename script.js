/* ==================== THEME: DARK / LIGHT ==================== */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
root.dataset.theme = savedTheme || preferredTheme;
function updateThemeIcon(){
  const dark = root.dataset.theme === "dark";
  themeToggle.innerHTML = dark ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>' : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
  themeToggle.setAttribute("aria-label", dark ? "Ubah ke tema terang" : "Ubah ke tema gelap");
}
updateThemeIcon();
themeToggle.addEventListener("click",()=>{
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme",root.dataset.theme);
  updateThemeIcon();
});

/* ==================== MOBILE NAV ==================== */
const menuToggle=document.getElementById("menuToggle");
const navMenu=document.getElementById("navMenu");
menuToggle.addEventListener("click",()=>{
  const open=navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
});
navMenu.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>';
}));

/* ==================== CHANGE PROFILE PHOTO ====================
   Pilih gambar dari perangkat. Preview aktif untuk sesi halaman ini.
   Untuk foto permanen, simpan foto sebagai assets/profile.jpg lalu ubah src di HTML. */
const photoInput=document.getElementById("photoInput");
const profilePhoto=document.getElementById("profilePhoto");
photoInput.addEventListener("change",event=>{
  const file=event.target.files?.[0];
  if(!file) return;
  if(!file.type.startsWith("image/")){alert("Silakan pilih file gambar.");return;}
  const reader=new FileReader();
  reader.onload=()=>{profilePhoto.src=reader.result;};
  reader.readAsDataURL(file);
});

/* ==================== ACTIVE SECTION NAV + FOOTER YEAR ==================== */
document.getElementById("year").textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...navMenu.querySelectorAll('a[href^="#"]')];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section=>observer.observe(section));
