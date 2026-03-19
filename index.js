
(function () {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let W,
    H,
    particles = [],
    mouse = { x: -9999, y: -9999 };

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = document.getElementById('hero').offsetHeight;
    }
  resize();
  window.addEventListener('load', resize);              
window.addEventListener('resize', () => { resize(); init(); }); 

  canvas.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * 9999,
      y: Math.random() * 9999,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2.5 + 1,
      alpha: Math.random() * 0.5 + 0.2,
    });
  }

  function init() {
    particles.forEach((p) => {
      p.x = Math.random() * W;
      p.y = Math.random() * H;
    });
  }
  init();

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
      const dx = mouse.x - p.x,
        dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        p.vx -= (dx / dist) * 0.3;
        p.vy -= (dy / dist) * 0.3;
      }
      p.vx *= 0.99;
      p.vy *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(91,75,219,${p.alpha})`;
      ctx.fill();
    });

    // lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 160) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(91,75,219,${0.12 * (1 - d / 160)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// SCROLL REVEAL
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);

document
  .querySelectorAll(".reveal, .reveal-left, .reveal-right")
  .forEach((el) => observer.observe(el));

// COUNTER
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 40);
    const t = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (target > 5 ? "+" : "");
      if (current >= target) clearInterval(t);
    }, 40);
  });
}
setTimeout(animateCounters, 1500);

// NAV HAMBURGER
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.add("open");
});
document
  .getElementById("closeMenu")
  .addEventListener("click", closeMobile);
function closeMobile() {
  document.getElementById("mobileMenu").classList.remove("open");
}

// RESUME BTN

document
.getElementById("resumeBtn")
.addEventListener("click", function () {
this.textContent = "✅ Resume Downloading...";
this.style.background = "linear-gradient(135deg,#00c8a0,#059669)";

setTimeout(() => {
this.innerHTML = "⬇️ Download Resume PDF";
this.style.background = "";
}, 2500);
});

// CONTACT FORM
function sendMessage() {
  const fname = document.getElementById("fname").value.trim();
  const email = document.getElementById("femail").value.trim();
  const message = document.getElementById("fmessage").value.trim();
  const err = document.getElementById("formError");

  if (!fname) {
    err.textContent = "⚠️ Please enter your name.";
    err.style.display = "block";
    return;
  }
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    err.textContent = "⚠️ Please enter a valid email.";
    err.style.display = "block";
    return;
  }
  if (!message) {
    err.textContent = "⚠️ Please write a message.";
    err.style.display = "block";
    return;
  }
  err.style.display = "none";

  const btn = document.getElementById("sendBtn");
  btn.disabled = true;
  document.getElementById("sendText").textContent = "Sending...";
  document.getElementById("sendIcon").textContent = "⏳";

  setTimeout(() => {
    document.getElementById("contactFormWrap").style.display = "none";
    document.getElementById("successMsg").style.display = "block";
  }, 1400);
}

// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 50)
    nav.style.boxShadow = "0 4px 30px rgba(0,0,0,0.08)";
  else nav.style.boxShadow = "none";
});

// contact form section
const form = document.getElementById('form');
const sendText = document.getElementById('sendText');
const errorBox = document.getElementById('formError');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  formData.append("access_key", "5e7b78f4-647c-4d6a-8b45-5079c5d6e250");

  const originalText = sendText.textContent;
  sendText.textContent = "Sending...";
  
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    console.log("data :", data);

    // Check if the submission was successful using data.success
    if (data.success) {
      document.getElementById("successMsg").style.display = "block";
      document.getElementById("contactFormWrap").style.display = "none";
      errorBox.style.display = "none";
      alert(data.message);
      form.reset();
    } else {
      errorBox.style.display = "block";
      errorBox.textContent = data.message || "Form submission failed!";
    }

  } catch (error) {
    // errorBox.style.display = "block";
    errorBox.textContent = "Something went wrong!";
    form.reset();
  } finally {
    sendText.textContent = originalText;
  }
});

const navLinks = document.querySelectorAll('#navbar ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', function () {
    // remove active from all
    navLinks.forEach(item => item.classList.remove('active'));

    // add active to clicked
    this.classList.add('active');
  });
});

const mobLinks = document.querySelectorAll('#mobileMenu a');

mobLinks.forEach(link => {
  link.addEventListener('click', function () {
    // remove active from all
    mobLinks.forEach(item => item.classList.remove('active'));

    // add active to clicked
    this.classList.add('active');
  });
});