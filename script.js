const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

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
    ].join('\n');

    const url = `https://wa.me/5541995124326?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
  });
}

// GALERIA AUTOMÁTICA DO YOUTUBE GOD-SETTI
const CHANNEL_ID = 'UCwYI4JgN9OtV1_S17pcJF0Q';
const videoGrid = document.querySelector('.video-grid');

async function carregarVideos() {
  if (!videoGrid) return;

  videoGrid.innerHTML = '<p>Carregando vídeos do GOD-SETTI...</p>';

  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
    const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`;

    const resposta = await fetch(proxyUrl);
    if (!resposta.ok) throw new Error('Erro ao carregar vídeos');

    const xml = new DOMParser().parseFromString(
      await resposta.text(),
      'text/xml'
    );

    const videos = [...xml.querySelectorAll('entry')].slice(0, 15);

    if (!videos.length) throw new Error('Nenhum vídeo encontrado');

    videoGrid.innerHTML = videos.map(video => {
      const titulo = video.querySelector('title')?.textContent || 'Vídeo GOD-SETTI';
      const link = video.querySelector('link')?.getAttribute('href');
      const id = video.querySelector('videoId')?.textContent;

      if (!link || !id) return '';

      const imagem = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

      return `
        <a class="video-card" href="${link}" target="_blank" rel="noopener">
          <div class="video-art" style="height:auto;aspect-ratio:16/9">
            <img src="${imagem}" alt="${titulo.replace(/"/g, '&quot;')}" 
              style="width:100%;height:100%;object-fit:cover">
            <span class="video-play">▶</span>
          </div>
          <div style="padding:15px">
            <strong>${titulo.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</strong>
            <p style="color:#16a8ff;font-size:11px;margin-top:10px">
              ASSISTIR NO YOUTUBE ↗
            </p>
          </div>
        </a>
      `;
    }).join('');

  } catch (erro) {
    videoGrid.innerHTML = `
      <p>Não foi possível carregar os vídeos agora.
      <a href="https://youtube.com/@god-setti" target="_blank">
      Acesse o canal GOD-SETTI no YouTube.</a></p>
    `;
    console.error(erro);
  }
}

carregarVideos();