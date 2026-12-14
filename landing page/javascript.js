(function() {
    // ===== STARFIELD ANIMADO =====
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    let width, height;
    let stars = [];
  
    // Cores da paleta neon
    const colors = ['#d946ef', '#06b6d4', '#8b5cf6', '#a78bfa', '#e879f9'];
  
    function initStars() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
  
      const starCount = Math.floor((width * height) / 9000);
      stars = [];
      for (let i = 0; i < starCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const radius = Math.random() * 2.2 + 0.5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const speedX = (Math.random() - 0.5) * 0.15;
        const speedY = (Math.random() - 0.5) * 0.15;
        const alpha = Math.random() * 0.7 + 0.3;
  
        stars.push({
          x, y, radius, color, speedX, speedY,
          baseAlpha: alpha,
          alpha: alpha,
          pulse: Math.random() * 0.02 + 0.008,
          pulseDir: 1,
        });
      }
    }
  
    function drawStars() {
      ctx.clearRect(0, 0, width, height);
  
      // Desenha um gradiente sutil de fundo (opcional)
      const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
      gradient.addColorStop(0, '#0a0418');
      gradient.addColorStop(1, '#12071f');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
  
      stars.forEach(star => {
        // Atualiza posição suavemente
        star.x += star.speedX;
        star.y += star.speedY;
  
        // Wrap around (bordas)
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;
  
        // Efeito de pulsação na opacidade
        star.alpha += star.pulse * star.pulseDir;
        if (star.alpha >= star.baseAlpha + 0.4) {
          star.alpha = star.baseAlpha + 0.4;
          star.pulseDir = -1;
        } else if (star.alpha <= star.baseAlpha - 0.2) {
          star.alpha = star.baseAlpha - 0.2;
          star.pulseDir = 1;
        }
  
        // Desenha a estrela com brilho
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.shadowColor = star.color;
        ctx.shadowBlur = 12;
        ctx.fill();
      });
  
      // Reset globalAlpha para evitar conflitos
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
  
      requestAnimationFrame(drawStars);
    }
  
    // Inicia
    initStars();
    drawStars();
  
    // Redimensionamento
    window.addEventListener('resize', () => {
      initStars();
    });
  
    // ===== INTERATIVIDADE EXTRA: brilho nos botões =====
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'all 0.2s';
      });
    });
  
    // Pequeno efeito no título (opcional)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      heroTitle.addEventListener('mouseenter', () => {
        heroTitle.style.transition = 'filter 0.3s';
        heroTitle.style.filter = 'drop-shadow(0 0 40px #d946ef)';
      });
      heroTitle.addEventListener('mouseleave', () => {
        heroTitle.style.filter = 'drop-shadow(0 0 25px rgba(217, 70, 239, 0.5))';
      });
    }
  
    // Efeito de clique nos botões (apenas demonstração)
    const btnPrimary = document.querySelector('.btn-primary');
    if (btnPrimary) {
      btnPrimary.addEventListener('click', () => {
        alert('✨ Bem-vinda à NEON VALKIRIA, guerreira! ✨');
      });
    }
  })();