// Menu responsivo
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav ul');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Fade-in ao rolar
const fadeEls = document.querySelectorAll('.fade-in');

function checkFadeIn() {
  const triggerBottom = window.innerHeight * 0.85;

  fadeEls.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', checkFadeIn);
checkFadeIn();

// Validação e envio do formulário com feedback
const form = document.getElementById('contato-form');
const resposta = document.getElementById('resposta');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  resposta.textContent = "Enviando...";
  resposta.className = "resposta carregando";

  const data = new FormData(form);

  try {
    const resp = await fetch("https://formspree.io/f/mvgbwklw", {
      method: "POST",
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (resp.ok) {
      resposta.textContent = "✅ Mensagem enviada com sucesso!";
      resposta.className = "resposta sucesso";
      form.reset();
    } else {
      resposta.textContent = "❌ Ocorreu um erro. Tente novamente.";
      resposta.className = "resposta erro";
    }
  } catch (error) {
    resposta.textContent = "⚠️ Falha de conexão. Tente mais tarde.";
    resposta.className = "resposta erro";
  }
});
