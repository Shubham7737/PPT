// ==== Particle Network Background (no external images) ====
(function(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  let particles = [];
  const LINK_DISTANCE = 110;
  const SPEED = 0.28;

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth = window.innerWidth;
    height = canvas.clientHeight = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    spawnParticles();
  }
  window.addEventListener('resize', resize);
  resize();

  function rand(min,max){ return Math.random()*(max-min)+min; }

  function spawnParticles(){
    const MAX = Math.min(140, Math.floor((width*height)/13000));
    particles = new Array(MAX).fill(0).map(()=>{
      const angle = Math.random()*Math.PI*2;
      const speed = SPEED * (0.6 + Math.random()*0.8);
      return { x: Math.random()*width, y: Math.random()*height, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed, r: rand(1.0, 2.2) };
    });
  }

  function step(){
    ctx.clearRect(0,0,width,height);

    // links
    for(let i=0;i<particles.length;i++){
      const a = particles[i];
      for(let j=i+1;j<particles.length;j++){
        const b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y, dist = Math.hypot(dx,dy);
        if(dist < LINK_DISTANCE){
          const alpha = 1 - (dist / LINK_DISTANCE);
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.14*alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }

    // dots
    for(const p of particles){
      ctx.fillStyle = 'rgba(86, 246, 166, 0.9)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if(p.x < -10) p.x = width+10; if(p.x > width+10) p.x = -10;
      if(p.y < -10) p.y = height+10; if(p.y > height+10) p.y = -10;
    }
    requestAnimationFrame(step);
  }
  step();
})();

// ==== Scroll Reveal ====
(function(){
  const els = Array.from(document.querySelectorAll('.reveal'));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ==== Magnetic Buttons & hover light ====
document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    btn.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// ==== Tilt on cards ====
(function(){
  const tiltEls = document.querySelectorAll('.tilt');
  tiltEls.forEach(el=>{
    el.addEventListener('mousemove', e=>{
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (y - 0.5) * -8;
      const ry = (x - 0.5) * 8;
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    el.addEventListener('mouseleave', ()=>{
      el.style.transform = `perspective(800px) rotateX(0) rotateY(0)`;
    });
  });
})();

// ==== Count-ups ====
(function(){
  const els = document.querySelectorAll('.metric span[data-count]');
  const animate = (el)=>{
    const target = +el.dataset.count;
    const dur = 1200;
    const start = performance.now();
    const from = 0;
    function tick(t){
      const p = Math.min(1, (t - start) / dur);
      const val = Math.floor(from + (target - from) * (0.5 - Math.cos(p*Math.PI)/2));
      el.textContent = val;
      if(p<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => { if(e.isIntersecting){ animate(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  els.forEach(el=>io.observe(el));
})();

// ==== Footer Year ====
document.getElementById('year').textContent = new Date().getFullYear();


// word- swapper
(function(){
  const el = document.querySelector('.swapper');
  if(!el) return;
  const words = JSON.parse(el.getAttribute('data-words'));
  let i = 0;
  setInterval(()=>{
    i = (i + 1) % words.length;
    el.classList.add('out');
    setTimeout(()=>{
      el.textContent = words[i];
      el.classList.remove('out');
    }, 260);
  }, 2000);
})();


// marquee word scroll
// const track = document.getElementById('track');

// // Duplicate content for seamless scroll
// track.innerHTML += track.innerHTML;

// let speed = 1; // pixels per frame
// let pos = 0;

// function animate() {
//   pos -= speed;

//   // if scrolled half of the content, reset to 0
//   if (pos <= -track.offsetWidth / 2) {
//     pos = 0;
//   }

//   track.style.transform = `translateX(${pos}px)`;
//   requestAnimationFrame(animate);
// }

// animate();
const ecommerceProducts = [
  "Flipkart","Meesho","Snapdeal","Zepto","Blinkit (Zomato)","BigBasket","Myntra","Ajio",
  "Tata CLiQ / CLiQ","Nykaa","Purplle","Limeroad","ShopClues","Paytm Mall","Tira (by Reliance)",
  "Pepperfry","IndiaMART","TradeIndia","Alibaba India","Udaan","Swiggy Instamart","Amazon Fresh","Amazon.com"
];
const digitalMarketingTools = [
  "Instagram","Facebook","Twitter","Pinterest","Telegram","WhatsApp","Messenger","Trends",
  "YouTube","ShareChat / Moj","Josh","Roposo","LinkedIn","Snapchat","Google Business Profile (GMB)"
];
const webDevTools = [
  "Wordpress","Flutter","Shopify","Wix","C/C++","Java","Python","Html5","CSS3","Javascript",
  "PHP","React Native + React.js","WooCommerce","Tailwind CSS"
];

// Function to create smooth marquee line with hover pause
function createMarqueeLine(products, lineId, speed = 0.5) {
  const track = document.getElementById(lineId);
  track.innerHTML = "";

  products.forEach(p => {
    const span = document.createElement("span");
    span.textContent = p;
    span.style.margin = "0 24px";
    span.style.color = "#9cc9ff";
    span.style.flex = "none";
    span.style.fontSize = "16px"; // default font size
    track.appendChild(span);
  });

  // duplicate for seamless scroll
  track.innerHTML += track.innerHTML;

  let pos = 0;
  let animationId;
  let isPaused = false;

  track.parentElement.addEventListener("mouseenter", () => isPaused = true);          //pause on hover 
  track.parentElement.addEventListener("mouseleave", () => isPaused = false);          // resume on leave
  

  function animate() {
    if(!isPaused){
      pos -= speed;
      if(pos <= -track.offsetWidth / 2) pos = 0;
      track.style.transform = `translateX(${pos}px)`;
    }
    animationId = requestAnimationFrame(animate);
  }
  animate();

  // Responsive font size
  function adjustFontSize() {
    const width = window.innerWidth;
    const spans = track.querySelectorAll("span");
    let fontSize = 16;
    if(width < 768) fontSize = 14;
    if(width < 480) fontSize = 12;
    spans.forEach(span => span.style.fontSize = fontSize + "px");
  }
  window.addEventListener("resize", adjustFontSize);
  adjustFontSize();
}

// Start scroll after page load
window.onload = function() {
  createMarqueeLine(ecommerceProducts, "line1", 0.5);
  createMarqueeLine(digitalMarketingTools, "line2", 0.5);
  createMarqueeLine(webDevTools, "line3", 0.5);
};


// refresh page
 window.addEventListener("load", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top <= (window.innerHeight || document.documentElement.clientHeight) - 50;
}

function revealServicesOnScroll() {
  // Sirf #services ke andar ke reveal elements
  const reveals = document.querySelectorAll('#services .reveal');
  reveals.forEach(el => {
    if (isInViewport(el)) {
      el.classList.add('active');
    }
  });
}

// Run on page load and on scroll
window.addEventListener('DOMContentLoaded', revealServicesOnScroll);
window.addEventListener('scroll', revealServicesOnScroll);



