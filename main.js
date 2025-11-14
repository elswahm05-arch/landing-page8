function scrollToSection(id){
  const el = document.getElementById(id);
  if(!el) return;

  // نحسب المسافة بدون تغطية العنصر في الموبايل
  const extra = window.innerWidth < 768 ? 160 : 100;
  const top = el.offsetTop - extra;

  window.scrollTo({
    top,
    behavior:'smooth'
  });
}

// إظهار الكتب عند النزول
const books = document.querySelectorAll('.book');
const showBooks = () => {
  const trigger = window.innerHeight * 0.9;
  books.forEach(b=>{
    if(b.getBoundingClientRect().top < trigger) b.classList.add('visible');
  });
};
window.addEventListener('scroll', showBooks);
window.addEventListener('load', showBooks);