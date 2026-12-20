async function carregarPublicacoes() {
  const secao = document.getElementById('pergaminhos');
  const painel = secao?.querySelector('.card');
  if (!painel) return;

  function elemento(tag, texto) {
    const el = document.createElement(tag);
    el.textContent = texto;
    return el;
  }

  try {
    const resposta = await fetch('./publicacoes/index.json', {
      cache: 'no-cache'
    });

    if (!resposta.ok) {
      throw new Error('Catálogo indisponível');
    }

    const dados = await resposta.json();

    if (!Array.isArray(dados.edicoes)) {
      throw new Error('Catálogo inválido');
    }

    painel.replaceChildren();

    if (!dados.edicoes.length) {
      painel.append(
        elemento('h3', 'Acervo em preparação'),
        elemento('p', 'Aguardando a primeira edição científica autorizada.')
      );
      return;
    }

    const edicoes = [...dados.edicoes].sort(
      (a, b) => String(b.data).localeCompare(String(a.data))
    );

    for (const edicao of edicoes) {
      const artigo = document.createElement('article');
      artigo.className = 'card';

      artigo.append(
        elemento('h3', edicao.titulo || 'Pergaminho Digital'),
        elemento('p', edicao.data || ''),
        elemento('p', edicao.resumo || '')
      );

      if (typeof edicao.arquivo === 'string') {
        const url = new URL(edicao.arquivo, location.href);
        const pasta = new URL('./publicacoes/', location.href);

        if (url.origin === pasta.origin &&
            url.pathname.startsWith(pasta.pathname)) {
          const link = elemento('a', 'Ler edição completa');
          link.href = url.href;
          link.className = 'btn';
          artigo.append(link);
        }
      }

      painel.append(artigo);
    }
  } catch (erro) {
    painel.replaceChildren(
      elemento('h3', 'Acervo temporariamente indisponível'),
      elemento('p', 'Não foi possível consultar as publicações.')
    );
    console.warn('ORACULUM:', erro);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', carregarPublicacoes);
} else {
  carregarPublicacoes();
}
