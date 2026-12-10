
const projectos = [
  {
    id: 'servidor-apache',
    titulo: 'Servidor Web Apache com Dois Sites',
    tipo: 'Projecto pessoal',
    ano: '2025',
    descricao:
      'Configuração de um servidor Apache com dois virtual hosts no Ubuntu Server, com gestão de permissões, logs e configuração de rede.',
    etiquetas: ['Ubuntu Server', 'Apache', 'Virtual Hosts', 'Redes'],
    categorias: ['linux', 'redes'],
    imagem: 'assets/img/projecto-apache.svg',
    alt: 'Diagrama ilustrativo de um servidor Ubuntu com Apache e dois Virtual Hosts',
    link: 'https://github.com/catiadiogo958',
    textoBotao: 'Ver projecto',
    emConstrucao: false,
    detalhesTecnicos: 'Implementação completa de Virtual Hosting baseado em nomes no Apache2 sobre Ubuntu Server. Inclui a criação de estrutura de diretórios em /var/www, configuração de ficheiros de site em /etc/apache2/sites-available/, ativação com a2ensite, desativação do site padrão, configuração de permissões seguras para os utilizadores do sistema, gestão de logs de acesso e erro (access.log e error.log), e validação de resolução de nomes locais via /etc/hosts.'
  },
  {
    id: 'gestao-minimercado',
    titulo: 'Gestão de Mini Mercado em Shell Script',
    tipo: 'Projecto académico',
    ano: '2026',
    descricao:
      'Sistema de gestão com controlo de acesso por perfis, feito em Bash puro.',
    etiquetas: ['Bash', 'Linux', 'Shell Script'],
    categorias: ['linux', 'scripting'],
    imagem: 'assets/img/projecto-minimercado.svg',
    alt: 'Ilustração de um terminal Linux a executar o script de gestão de mini mercado',
    link: 'https://github.com/catiadiogo958',
    textoBotao: 'Ver projecto',
    emConstrucao: false,
    detalhesTecnicos: 'Desenvolvido integralmente em Bash Scripting para ambientes Linux. O sistema possui autenticação de utilizadores baseada em perfis (Administrador e Operador), menus interativos baseados em select/case, leitura e escrita em ficheiros de texto estruturados (CSV local) para inventário de produtos e histórico de vendas, verificação de stock mínimo, e tratamento robusto de erros e interrupções na linha de comandos.'
  }
];

/* Esperamos que toda a página HTML carregue antes de ligar os scripts */
document.addEventListener('DOMContentLoaded', () => {
  /* Verifica se o utilizador pediu para reduzir animações no sistema operativo */
  const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initNavbar();
  configurarAnimacoesDeEntrada(prefereMovimentoReduzido);
  configurarContadores(prefereMovimentoReduzido);
  configurarProjectosEFiltros();
  configurarDetalhesProjecto();
  configurarFormularioContacto();
});

/* 1. NAVBAR INTELIGENTE, BOTÃO MENU FLUTUANTE E PAINEL */
function initNavbar() {
  const body = document.body;
  const cabecalho = document.getElementById('cabecalho');
  const botaoTopo = document.getElementById('botao-topo');
  const floatingMenuBtn = document.getElementById('floatingMenuBtn');
  const menuPanel = document.getElementById('menuPanel');
  const navbarLinks = document.querySelectorAll('.link-menu');
  const panelLinks = document.querySelectorAll('.menu-link');
  const allNavLinks = document.querySelectorAll('.link-menu, .menu-link');
  const sections = document.querySelectorAll('main section[id]');

  const LIMITE_SCROLL = 60; // a partir daqui (px) a navbar e a logo desaparecem

  function menuAberto() {
    return menuPanel ? menuPanel.classList.contains('aberto') : false;
  }

  function abrirMenu() {
    if (!menuPanel || !floatingMenuBtn) return;
    menuPanel.classList.add('aberto');
    floatingMenuBtn.classList.add('ativa');
    floatingMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function fecharMenu() {
    if (!menuPanel || !floatingMenuBtn) return;
    menuPanel.classList.remove('aberto');
    floatingMenuBtn.classList.remove('ativa');
    floatingMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function alternarMenu() {
    if (menuAberto()) fecharMenu();
    else abrirMenu();
  }

  if (floatingMenuBtn) {
    floatingMenuBtn.addEventListener('click', alternarMenu);
  }

  // Fecha com a tecla Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuAberto()) fecharMenu();
  });

  // Fecha ao clicar fora do painel
  document.addEventListener('click', (e) => {
    if (!menuAberto() || !menuPanel || !floatingMenuBtn) return;
    if (menuPanel.contains(e.target) || floatingMenuBtn.contains(e.target)) return;
    fecharMenu();
  });

  // Navbar + logo: desaparecem ao descer e voltam ao chegar ao topo
  function esconderNav() {
    body.classList.add('nav-escondida');
  }

  function mostrarNav() {
    body.classList.remove('nav-escondida');
    fecharMenu();
  }

  function aoFazerScroll() {
    const y = window.scrollY;
    const escondida = body.classList.contains('nav-escondida');

    if (cabecalho) {
      cabecalho.classList.toggle('com-scroll', y > 30);
    }

    if (botaoTopo) {
      botaoTopo.classList.toggle('visivel', y > 420);
    }

    if (y <= 2) {
      // Chegou ao topo da página: a navbar e a logo voltam a aparecer
      if (escondida) mostrarNav();
    } else if (y > LIMITE_SCROLL && !escondida) {
      // Desceu a página: a navbar e a logo desaparecem, fica só o botão Menu
      esconderNav();
    }

    // Marca a secção atual no painel e na navbar
    let secaoAtual = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 100) secaoAtual = sec.getAttribute('id');
    });

    navbarLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        link.classList.toggle('activo', href.replace('#', '') === secaoAtual);
      }
    });

    panelLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        link.classList.toggle('active', href.replace('#', '') === secaoAtual);
      }
    });
  }

  window.addEventListener('scroll', aoFazerScroll, { passive: true });
  aoFazerScroll(); // verifica logo ao carregar (caso a página abra já com scroll)

  // Clique nos links: fecha o menu e faz scroll suave até à secção
  allNavLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (menuAberto()) fecharMenu();

      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
      }
    });
  });

  if (botaoTopo) {
    botaoTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* 4. ANIMAÇÃO SUAVE QUANDO OS ELEMENTOS ENTRAM NO ECRÃ */
function configurarAnimacoesDeEntrada(semAnimacao) {
  const elementos = document.querySelectorAll('.animar-scroll');
  if (!elementos.length) return;

  /* Se o utilizador preferir menos movimento ou o navegador não suportar observador, mostra logo tudo */
  if (semAnimacao || !('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visivel'));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          obs.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elementos.forEach((el) => observador.observe(el));
}

/*  5. CONTADORES ANIMADOS NA SECÇÃO SOBRE MIM */
function configurarContadores(semAnimacao) {
  const numeros = document.querySelectorAll('.estatistica-numero');
  const seccaoSobre = document.getElementById('sobre');

  if (!numeros.length || !seccaoSobre) return;

  let jaAnimou = false;

  function animarContagem() {
    if (jaAnimou) return;
    jaAnimou = true;

    numeros.forEach((elemento) => {
      const valorFinal = parseInt(elemento.getAttribute('data-alvo'), 10) || 0;

      if (semAnimacao) {
        elemento.textContent = String(valorFinal);
        return;
      }

      const duracaoMs = 900;
      const inicio = performance.now();
      elemento.textContent = '0';

      function passo(agora) {
        const progresso = Math.min((agora - inicio) / duracaoMs, 1);
        const valorActual = Math.round(progresso * valorFinal);
        elemento.textContent = String(valorActual);

        if (progresso < 1) {
          requestAnimationFrame(passo);
        }
      }

      requestAnimationFrame(passo);
    });
  }

  if (semAnimacao || !('IntersectionObserver' in window)) {
    animarContagem();
    return;
  }

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          animarContagem();
          obs.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  observador.observe(seccaoSobre);
}

/* 6. GERAR PROJECTOS A PARTIR DO ARRAY E FILTRAR POR CATEGORIA */
function configurarProjectosEFiltros() {
  const contentor = document.getElementById('lista-projectos');
  const botoesFiltro = document.querySelectorAll('.botao-filtro');
  const botaoMenuFiltros = document.getElementById('botao-menu-filtros');
  const opcoesFiltro = document.getElementById('opcoes-filtro');
  const controlosFiltro = document.querySelector('.filtros-projectos');

  if (!contentor) return;

  function reporFiltros() {
    const tinhaFiltroActivo = Array.from(botoesFiltro).some((b) => b.classList.contains('activo'));
    if (!tinhaFiltroActivo) return;

    botoesFiltro.forEach((b) => b.classList.remove('activo'));
    desenharProjectos('todos');
  }

  function fecharMenuFiltros() {
    botaoMenuFiltros.setAttribute('aria-expanded', 'false');
    opcoesFiltro.setAttribute('aria-hidden', 'true');
    controlosFiltro.classList.remove('aberto');
    reporFiltros();
  }

  if (botaoMenuFiltros && opcoesFiltro && controlosFiltro) {
    botaoMenuFiltros.addEventListener('click', () => {
      const deveAbrir = botaoMenuFiltros.getAttribute('aria-expanded') !== 'true';
      if (deveAbrir) {
        botaoMenuFiltros.setAttribute('aria-expanded', 'true');
        opcoesFiltro.setAttribute('aria-hidden', 'false');
        controlosFiltro.classList.add('aberto');
      } else {
        fecharMenuFiltros();
      }
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && botaoMenuFiltros.getAttribute('aria-expanded') === 'true') {
        fecharMenuFiltros();
        botaoMenuFiltros.focus();
      }
    });
  }

  function desenharProjectos(categoriaSelecionada) {
    contentor.innerHTML = '';

    const listaFiltrada = projectos.filter((item) => {
      if (categoriaSelecionada === 'todos') return true;
      return item.categorias.includes(categoriaSelecionada);
    });

    listaFiltrada.forEach((projecto) => {
      const cartao = document.createElement('article');
      cartao.className = 'cartao cartao-claro cartao-projecto animar-scroll visivel';
      if (projecto.emConstrucao) {
        cartao.classList.add('em-construcao');
      }

      /* Caixa da imagem do projecto */
      const caixaImagem = document.createElement('div');
      caixaImagem.className = 'projecto-imagem-caixa';

      const img = document.createElement('img');
      img.src = projecto.imagem;
      img.alt = projecto.alt;
      img.className = 'projecto-imagem';
      img.loading = 'lazy';
      caixaImagem.appendChild(img);

      /* Corpo de texto do cartão */
      const corpo = document.createElement('div');
      corpo.className = 'projecto-corpo';

      const meta = document.createElement('p');
      meta.className = 'projecto-meta';
      meta.textContent = `${projecto.tipo} · ${projecto.ano}`;

      const titulo = document.createElement('h3');
      titulo.className = 'projecto-titulo';
      titulo.textContent = projecto.titulo;

      const descricao = document.createElement('p');
      descricao.className = 'projecto-descricao';
      descricao.textContent = projecto.descricao;

      const listaEtiquetas = document.createElement('ul');
      listaEtiquetas.className = 'projecto-etiquetas';
      projecto.etiquetas.forEach((textoEtiqueta) => {
        const li = document.createElement('li');
        li.className = 'chip';
        li.textContent = textoEtiqueta;
        listaEtiquetas.appendChild(li);
      });

      const rodape = document.createElement('div');
      rodape.className = 'projecto-rodape';

      const link = document.createElement('a');
      link.href = `project/projecto.html?id=${projecto.id}`;
      link.className = projecto.emConstrucao ? 'botao botao-contorno' : 'botao botao-preenchido';
      link.textContent = projecto.textoBotao;
      rodape.appendChild(link);

      corpo.appendChild(meta);
      corpo.appendChild(titulo);
      corpo.appendChild(descricao);
      corpo.appendChild(listaEtiquetas);
      corpo.appendChild(rodape);

      cartao.appendChild(caixaImagem);
      cartao.appendChild(corpo);
      contentor.appendChild(cartao);
    });
  }

  /* Desenha todos os projectos logo ao abrir a página */
  desenharProjectos('todos');

  /* Liga cada botão de filtro ao clique */
  botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
      botoesFiltro.forEach((b) => b.classList.remove('activo'));
      botao.classList.add('activo');

      const categoria = botao.getAttribute('data-categoria') || 'todos';
      desenharProjectos(categoria);
    });
  });
}

/*  7. VALIDAÇÃO DO FORMULÁRIO DE CONTACTO E ABERTURA DO EMAIL (MAILTO) */
function configurarFormularioContacto() {
  const formulario = document.getElementById('formulario-contacto');
  if (!formulario) return;

  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');

  const erroNome = document.getElementById('erro-nome');
  const erroEmail = document.getElementById('erro-email');
  const erroMensagem = document.getElementById('erro-mensagem');
  const estadoFormulario = document.getElementById('estado-formulario');

  const emailDestino = 'catiadiogo958@gmail.com';

  function limparErros() {
    [campoNome, campoEmail, campoMensagem].forEach((campo) => {
      campo.classList.remove('campo-invalido');
    });
    erroNome.textContent = '';
    erroEmail.textContent = '';
    erroMensagem.textContent = '';
    estadoFormulario.textContent = '';
    estadoFormulario.className = 'estado-formulario';
  }

  function emailValido(textoEmail) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(textoEmail);
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    limparErros();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const mensagem = campoMensagem.value.trim();

    let temErros = false;

    if (nome.length < 2) {
      campoNome.classList.add('campo-invalido');
      erroNome.textContent = 'Por favor, escreve o teu nome.';
      temErros = true;
    }

    if (!emailValido(email)) {
      campoEmail.classList.add('campo-invalido');
      erroEmail.textContent = 'Por favor, indica um endereço de email válido.';
      temErros = true;
    }

    if (mensagem.length < 10) {
      campoMensagem.classList.add('campo-invalido');
      erroMensagem.textContent = 'Por favor, escreve uma mensagem com pelo menos 10 caracteres.';
      temErros = true;
    }

    if (temErros) {
      estadoFormulario.textContent = 'Verifica os campos assinalados antes de enviar.';
      estadoFormulario.classList.add('erro');
      return;
    }

    /* Monta o assunto e o corpo do email para abrir no programa de correio do utilizador */
    const assunto = encodeURIComponent(`Contacto via Portfólio — ${nome}`);
    const corpo = encodeURIComponent(
      `Olá Cátia,\n\nNome: ${nome}\nEmail: ${email}\n\nMensagem:\n${mensagem}`
    );

    estadoFormulario.textContent =
      'Mensagem validada com sucesso! A abrir a tua aplicação de email...';
    estadoFormulario.classList.add('sucesso');

    window.location.href = `mailto:${emailDestino}?subject=${assunto}&body=${corpo}`;
    formulario.reset();
  });
}

/* 8. CONFIGURAR PÁGINA DE DETALHES DO PROJECTO */
function configurarDetalhesProjecto() {
  const tituloPagina = document.getElementById('titulo-pagina');
  const detalheTipoAno = document.getElementById('detalhe-tipo-ano');
  const detalheTitulo = document.getElementById('detalhe-titulo');
  const detalheImagem = document.getElementById('detalhe-imagem');
  const detalheDescricao = document.getElementById('detalhe-descricao');
  const detalheEtiquetas = document.getElementById('detalhe-etiquetas');
  const detalheLinkGithub = document.getElementById('detalhe-link-github');
  const detalheTecnico = document.getElementById('detalhe-tecnico');

  if (!detalheTitulo) return;

  const parametros = new URLSearchParams(window.location.search);
  const idProjecto = parametros.get('id');

  const projecto = projectos.find((p) => p.id === idProjecto) || projectos[0];

  if (tituloPagina) tituloPagina.textContent = `${projecto.titulo} — Cátia Diogo`;
  if (detalheTipoAno) detalheTipoAno.textContent = `${projecto.tipo.toUpperCase()} · ${projecto.ano}`;
  if (detalheTitulo) detalheTitulo.textContent = projecto.titulo;
  if (detalheImagem) {
    detalheImagem.src = projecto.imagem;
    detalheImagem.alt = projecto.alt;
  }
  if (detalheDescricao) detalheDescricao.textContent = projecto.descricao;
  if (detalheLinkGithub && projecto.link) {
    detalheLinkGithub.href = projecto.link;
  }
  if (detalheTecnico && projecto.detalhesTecnicos) {
    detalheTecnico.textContent = projecto.detalhesTecnicos;
  }

  if (detalheEtiquetas) {
    detalheEtiquetas.innerHTML = '';
    projecto.etiquetas.forEach((etiqueta) => {
      const li = document.createElement('li');
      li.className = 'chip';
      li.textContent = etiqueta;
      detalheEtiquetas.appendChild(li);
    });
  }
}
