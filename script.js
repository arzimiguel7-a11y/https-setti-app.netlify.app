const CHANNEL_ID = 'UCwYI4JgN9OtV1_S17pcJF0Q';
const videoGrid = document.querySelector('.video-grid');

async function carregarVideos() {
  if (!videoGrid) return;

  videoGrid.innerHTML = '<p>Carregando vídeos...</p>';

  try {
    const feedUrl =
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

    const apiUrl =
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;

    const resposta = await fetch(apiUrl);

    if (!resposta.ok) throw new Error('Falha na conexão');

    const dados = await resposta.json();

    if (dados.status !== 'ok' || !dados.items?.length) {
      throw new Error('Nenhum vídeo encontrado');
    }

    videoGrid.innerHTML = '';

    dados.items.slice(0, 15).forEach(video => {
      const link = video.link;
      const titulo = video.title || 'Vídeo GOD-SETTI';

      const id = new URL(link).searchParams.get('v') ||
        link.match(/(?:shorts\/|embed\/)([^?&/]+)/)?.[1];

      if (!id) return;

      const card = document.createElement('a');
      card.className = 'video-card';
      card.href = link;
      card.target = '_blank';
      card.rel = 'noopener';

      const imagem = document.createElement('img');
      imagem.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
      imagem.alt = titulo;
      imagem.style.cssText =
        'width:100%;aspect-ratio:16/9;object-fit:cover';

      const conteudo = document.createElement('div');
      conteudo.style.padding = '15px';

      const nome = document.createElement('strong');
      nome.textContent = titulo;

      const assistir = document.createElement('p');
      assistir.textContent = 'ASSISTIR NO YOUTUBE ↗';
      assistir.style.cssText =
        'color:#16a8ff;font-size:11px;margin-top:10px';

      conteudo.append(nome, assistir);
      card.append(imagem, conteudo);
      videoGrid.appendChild(card);
    });

    if (!videoGrid.children.length) {
      throw new Error('Não foi possível identificar os vídeos');
    }

  } catch (erro) {
    console.error('Erro YouTube:', erro);

    videoGrid.innerHTML =
      '<p>Não foi possível carregar os vídeos. ' +
      '<a href="https://youtube.com/@god-setti" target="_blank">' +
      'Visite o canal GOD-SETTI.</a></p>';
  }
}

carregarVideos();
