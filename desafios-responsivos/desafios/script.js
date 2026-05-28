/* ─────────────────────────────────────────
   DESAFIO 1 — Hambúrguer / Menu Mobile
───────────────────────────────────────── */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu   = document.getElementById('mobileMenu');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburgerBtn.classList.toggle('open', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', isOpen);
});

// Fecha o menu ao clicar em qualquer link do menu mobile
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', false);
  });
});

/* ─────────────────────────────────────────
   DESAFIO 3 — Validação e envio do formulário
───────────────────────────────────────── */
document.getElementById('btnEnviar').addEventListener('click', () => {
  const nome     = document.getElementById('nome').value.trim();
  const email    = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const assunto  = document.getElementById('assunto').value.trim();
  const curso    = document.getElementById('curso').value.trim();

  // Validação básica
  if (!nome || !email) {
    alert('Por favor, preencha pelo menos Nome e E-mail.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Por favor, insira um e-mail válido.');
    return;
  }

  alert(
    `Formulário enviado com sucesso!\n\n` +
    `Nome: ${nome}\n` +
    `E-mail: ${email}\n` +
    `Telefone: ${telefone || '—'}\n` +
    `Assunto: ${assunto  || '—'}\n` +
    `Curso: ${curso    || '—'}`
  );

  // Limpa todos os campos após envio
  ['nome', 'email', 'telefone', 'assunto', 'curso'].forEach(id => {
    document.getElementById(id).value = '';
  });
});
