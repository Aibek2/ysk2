document.addEventListener('DOMContentLoaded', () => {
  const card = document.getElementById('main-card');
  const glow = document.querySelector('.card-glow');
  const ambientGlow = document.getElementById('ambient-glow');

  // 1. Apple Intro
  setTimeout(() => {
      document.getElementById('apple-intro').classList.add('fade-out');
  }, 2500);

  // 2. 3D Parallax & Light Effect
  document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      
      // Фондық нұрды жылжыту
      ambientGlow.style.left = `${clientX}px`;
      ambientGlow.style.top = `${clientY}px`;

      // Картаның параллакс есебі
      const x = clientX - window.innerWidth / 2;
      const y = clientY - window.innerHeight / 2;
      
      const xRotation = (y / window.innerHeight) * 20; // 20 градусқа дейін еңкею
      const yRotation = (x / window.innerWidth) * -20;

      card.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;

      // Карта ішіндегі жарық (Reflections)
      const cardRect = card.getBoundingClientRect();
      const relX = clientX - cardRect.left;
      const relY = clientY - cardRect.top;
      card.style.setProperty('--x', `${relX}px`);
      card.style.setProperty('--y', `${relY}px`);
  });

  // 3. Form Handling
  const form = document.getElementById('authForm');
  form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const music = document.getElementById('music');
      
      music.play().catch(() => console.log("Музыканы қосу үшін браузер рұқсаты керек"));

      form.style.transition = '0.5s';
      form.style.opacity = '0';

      setTimeout(() => {
          form.style.display = 'none';
          const greeting = document.getElementById('greeting');
          const text = document.getElementById('greetingText');
          
          text.innerHTML = `
              Құрметті <span style="color:#ff4d6d; font-weight:600; font-size: 1.4rem;">${name}</span> 💐 <br><br>
              Сені 8 Наурыз мерекесімен шын жүректен құттықтаймыз!  
              Әрқашан көктемдей құлпырып, айналаңа жылулық сыйлай бер! ✨
          `;
          
          greeting.classList.remove('hidden');
          greeting.style.animation = 'cardAppear 1s forwards';
          explodeHearts();
      }, 500);
  });

  // 4. Advanced Petals (Сакура)
  function createPetal() {
      const container = document.getElementById("petals-container");
      const petal = document.createElement("div");
      petal.className = "petal";
      
      const size = Math.random() * 10 + 5;
      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      
      petal.style.left = Math.random() * 100 + "vw";
      petal.style.top = "-5vh";
      
      const duration = Math.random() * 5 + 5;
      petal.style.animation = `fall ${duration}s linear forwards`;
      
      container.appendChild(petal);
      setTimeout(() => petal.remove(), duration * 1000);
  }

  setInterval(createPetal, 300);

  // 5. Heart Explosion
  function explodeHearts() {
      const container = document.getElementById("hearts-container");
      for (let i = 0; i < 40; i++) {
          const heart = document.createElement("div");
          heart.innerHTML = "❤️";
          heart.style.position = "absolute";
          heart.style.left = "50%";
          heart.style.top = "50%";
          heart.style.fontSize = Math.random() * 20 + 10 + "px";
          heart.style.pointerEvents = "none";

          const angle = Math.random() * Math.PI * 2;
          const velocity = Math.random() * 200 + 100;
          const destinationX = Math.cos(angle) * velocity;
          const destinationY = Math.sin(angle) * velocity;

          heart.animate([
              { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
              { transform: `translate(calc(-50% + ${destinationX}px), calc(-50% + ${destinationY}px)) scale(1.5)`, opacity: 0 }
          ], {
              duration: 1500,
              easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
          });

          container.appendChild(heart);
          setTimeout(() => heart.remove(), 1500);
      }
  }
});