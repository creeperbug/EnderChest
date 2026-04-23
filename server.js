// Parallax glow on mouse move
const glow1 = document.querySelector('.bg-glow-1');
const glow2 = document.querySelector('.bg-glow-2');
const services = document.querySelector(".dropdown-arrow");
const servicesContent = document.querySelector(".services")


services.addEventListener("click",()=>{
  servicesContent.style.display = "block"
})

document.addEventListener('mousemove', e => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  glow1.style.transform = `translate(${x * 30}px, ${y * 20}px)`;
  glow2.style.transform = `translate(${-x * 20}px, ${-y * 15}px)`;
});

// Animate stat numbers on scroll
const statNums = document.querySelectorAll('.stat-num');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.textContent);
      let count = 0;
      const step = Math.ceil(target / 40);
      const span = el.querySelector('span');
      const suffix = span ? span.textContent : '';

      const interval = setInterval(() => {
        count = Math.min(count + step, target);
        el.textContent = count;
        if (span) {
          const s = document.createElement('span');
          s.textContent = suffix;
          el.appendChild(s);
        }
        if (count >= target) clearInterval(interval);
      }, 30);

      observer.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(s => observer.observe(s));