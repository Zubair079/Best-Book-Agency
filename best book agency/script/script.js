/* js/main.js - Complete Script */
document.addEventListener("DOMContentLoaded", () => {
    console.log("Premium Book Agency Website initialized seamlessly.");

    // Auto active link highlighting
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        if(window.location.pathname.includes(link.getAttribute('href'))) {
            link.classList.remove('text-gray-400');
            link.classList.add('text-[var(--accent-gold)]');
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    'section, .service-card, .stat-item, .pricing-card, .contact-card'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      }
    });
  }, {threshold:0.12});

  targets.forEach(el => observer.observe(el));
});
