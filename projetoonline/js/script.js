import textosIngles from "./texto.ingles.js";
import textosPortugues from "./texto.portugues.js";

const botaoCurriculo = document.querySelector('.botao-curriculo');
const botaoLinguagem = document.querySelector('.botao-linguagem');
const containerProjetos = document.querySelector('.container-card-projetos');


// TODOS OS ELEMENTOS QUE IRÃO MUDAR DE IDIOMA
const tituloBanner = document.getElementById('titulo-banner');
const descricaoBanner = document.getElementById('descricao-banner');
const botaoProjetoBanner = document.getElementById('botao-projeto-banner');
const botaoTecnologiasBanner = document.getElementById('botao-tecnologias-banner');
const tituloTecnologias = document.getElementById('titulo-tecnologias');
const tituloBaterPapo = document.getElementById('titulo-bater-papo');
const descricaoBaterPapo = document.getElementById('descricao-bater-papo');
const botaoBaterPapo = document.getElementById('botao-bater-papo');
const tituloProjetos = document.getElementById('titulo-projetos');
const subtituloProjetos = document.getElementById('subtitulo-projetos');
const tituloFooter = document.getElementById('titulo-footer');
const subtituloFooter = document.getElementById('subtitulo-footer');
// -------------------------------------------

function trocarLinguagem(linguagem) {
  const dados = linguagem == 'portugues' ? textosPortugues : textosIngles;

  botaoCurriculo.textContent = dados.header.botoes.curriculo;
  tituloBanner.textContent = dados.banner.titulo;
  descricaoBanner.textContent = dados.banner.descricao;
  botaoProjetoBanner.textContent = dados.banner.botoes.projetos;
  botaoTecnologiasBanner.textContent = dados.banner.botoes.tecnologias;
  tituloTecnologias.textContent = dados.tecnologias.titulo;
  tituloBaterPapo.textContent = dados.contato.titulo;
  descricaoBaterPapo.textContent = dados.contato.descricao;
  botaoBaterPapo.textContent = dados.contato.botao;
  tituloProjetos.textContent = dados.projetos.titulo;
  subtituloProjetos.textContent = dados.projetos.subtitulo;
  tituloFooter.textContent = dados.footer.desenvolvedor;
  subtituloFooter.textContent = dados.footer.agradecimento;

  containerProjetos.innerHTML = '';

  dados.projetos.lista.forEach((projeto) => {
    const div = document.createElement('div');
    div.classList.add('card-projeto');
    div.innerHTML = `
      <h6 class="title is-5">${projeto.nome}</h6>
      <p>Tecnologias: <span class="span-linguagens">${projeto.tecnologias}</span></p>
      <p class="mt-5 mb-5">${projeto.descricao}</p>
      <div class="is-flex">
        <a href="${typeof projeto.botoes.repositorio === 'object' ? projeto.botoes.repositorio.link : '#'}" target="_blank" class="button mr-4">${typeof projeto.botoes.repositorio === 'object' ? projeto.botoes.repositorio.texto : projeto.botoes.repositorio}</a>
        <a href="${typeof projeto.botoes.aplicacao === 'object' ? projeto.botoes.aplicacao.link : '#'}" target="_blank" class="button mr-4">${typeof projeto.botoes.aplicacao === 'object' ? projeto.botoes.aplicacao.texto : projeto.botoes.aplicacao}</a>
        
      </div>
    `;

    containerProjetos.appendChild(div);
  });
}

botaoCurriculo.addEventListener('click', function() {
  const link = document.createElement('a');
  link.href = './assets/Ana-Beatriz-da-Silva.pdf';
  link.download = 'Ana-Beatriz-da-Silva.pdf';
  link.click();
});

botaoProjetoBanner.addEventListener('click', function() {
  const containerProjetos = document.getElementById('container-projetos-section');
  containerProjetos.scrollIntoView({ behavior: 'smooth' });
});

botaoTecnologiasBanner.addEventListener('click', function() {
  const containerTecnologias = document.getElementById('container-tecnologias-section');
  containerTecnologias.scrollIntoView({ behavior: 'smooth' });
});

const botaoInicio = document.querySelector('.botao-inicio');
botaoInicio.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

botaoLinguagem.addEventListener('click', function() {
  console.log('entrou');
  
  const bandeiraLinguagem = document.getElementById('bandeira-linguagem');
  const srcAtual = bandeiraLinguagem.getAttribute('src');
  const linguagem = srcAtual.includes('brasil') ? 'portugues' : 'ingles';

  // Trocar a imagem e idioma
  if (srcAtual.includes('brasil')) {
    bandeiraLinguagem.setAttribute('src', './U.S.A.png');
    trocarLinguagem(linguagem);
  } else {
    bandeiraLinguagem.setAttribute('src', './brasil.png');
    trocarLinguagem(linguagem);
  }
});

trocarLinguagem('portugues');