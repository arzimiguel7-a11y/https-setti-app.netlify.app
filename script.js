const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));

const quoteForm = document.querySelector('#quote-form');
if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(quoteForm);
    const message = [
      'Olá! Vim pelo site GOD-SETTI e gostaria de solicitar um orçamento.',
      '',
      `Nome: ${data.get('nome')}`,
      `Equipamento: ${data.get('equipamento')}`,
      `Serviço: ${data.get('servico')}`,
      `Descrição do problema: ${data.get('problema')}`,
      '',
      'Estou em São José dos Pinhais ou região.'
    ].join('\\n');
    const url = `https://wa.me/5541995124326?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
  });
}
