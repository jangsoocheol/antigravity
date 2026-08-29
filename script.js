document.addEventListener('DOMContentLoaded', () => {
  // Cursor glow follower
  const cursorGlow = document.getElementById('cursor-glow');
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;
    requestAnimationFrame(updateGlow);
  }
  updateGlow();

  // 3D Card tilt effect
  const card = document.getElementById('idea-card');
  if (card) {
    window.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;
      
      const distanceX = (e.clientX - cardCenterX) / (window.innerWidth / 2);
      const distanceY = (e.clientY - cardCenterY) / (window.innerHeight / 2);
      
      const rotateX = -distanceY * 8;
      const rotateY = distanceX * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    window.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
  }

  // Particle Canvas Setup
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const PARTICLE_COUNT = 45;

  class Particle {
    constructor(x, y, isBurst = false) {
      this.x = x ?? Math.random() * width;
      this.y = y ?? Math.random() * height;
      this.size = isBurst ? Math.random() * 4 + 2 : Math.random() * 2.5 + 0.8;
      this.speedX = isBurst ? (Math.random() - 0.5) * 8 : (Math.random() - 0.5) * 0.5;
      this.speedY = isBurst ? (Math.random() - 0.5) * 8 : -Math.random() * 0.6 - 0.2;
      this.alpha = isBurst ? 1 : Math.random() * 0.6 + 0.2;
      this.decay = isBurst ? Math.random() * 0.02 + 0.015 : 0;
      this.color = this.getRandomColor();
    }

    getRandomColor() {
      const colors = ['#38bdf8', '#60a5fa', '#00f2fe', '#93c5fd', '#2563eb', '#bae6fd', '#0284c7'];
      return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.decay > 0) {
        this.alpha -= this.decay;
      } else {
        if (this.y < 0) {
          this.y = height + 10;
          this.x = Math.random() * width;
        }
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Initialize background ambient particles
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  const burstParticles = [];

  function createBurst(x, y, count = 30) {
    for (let i = 0; i < count; i++) {
      burstParticles.push(new Particle(x, y, true));
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Ambient particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    // Burst particles
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.update();
      p.draw();
      if (p.alpha <= 0) {
        burstParticles.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }
  animate();

  // Click celebration effect
  const sparkleBtn = document.getElementById('btn-sparkle');
  const subtitles = [
    "작은 스파크가 거대한 혁신을 만듭니다. ✨",
    "상상하는 모든 것이 곧 현실이 됩니다. 🚀",
    "오늘 떠오른 영감이 세상을 바꿀 수 있습니다. 💡",
    "당신의 첫걸음을 힘차게 응원합니다! 🌟",
    "가장 빛나는 아이디어는 지금부터 시작됩니다. 🔮"
  ];
  let subIndex = 0;

  if (sparkleBtn) {
    sparkleBtn.addEventListener('click', (e) => {
      const rect = sparkleBtn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      createBurst(centerX, centerY, 40);

      // Change subtitle inspiraton
      subIndex = (subIndex + 1) % subtitles.length;
      const subtitle = document.getElementById('subtitle');
      if (subtitle) {
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(6px)';
        setTimeout(() => {
          subtitle.textContent = subtitles[subIndex];
          subtitle.style.transition = 'all 0.4s ease';
          subtitle.style.opacity = '1';
          subtitle.style.transform = 'translateY(0)';
        }, 200);
      }
    });
  }

  // Click anywhere to burst subtle sparkles
  window.addEventListener('click', (e) => {
    if (e.target.closest('#btn-sparkle')) return;
    createBurst(e.clientX, e.clientY, 15);
  });
});
