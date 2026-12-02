/* ==========================================================================
   PORTFÓLIO DE CÁTIA DIOGO — COMPORTAMENTO EM JAVASCRIPT

   COMO ADICIONAR UM NOVO PROJECTO:
   Logo abaixo encontras uma lista chamada "projectos".
   Cada bloco entre chavetas { ... } representa um cartão de projecto no site.
   Para adicionar um projecto novo, basta copiar um dos blocos, colar dentro da
   lista (separado por vírgula) e alterar o título, ano, descrição, etiquetas,
   imagem, categorias e link do GitHub. O site cria o cartão sozinho!
   ========================================================================== */

const projectos = [
  {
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
    emConstrucao: false
  },
  {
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
    emConstrucao: false
  },
  {
    titulo: 'Mais projectos em breve',
    tipo: 'Em construção',
    ano: '2026',
    descricao:
      'Novos laboratórios práticos de servidores Linux, redes locais e scripts de automação estão a ser preparados e publicados no meu GitHub.',
    etiquetas: ['Linux', 'Redes', 'Scripting'],
    categorias: [],
    imagem: 'assets/img/projecto-breve.svg',
    alt: 'Ilustração de novos projectos de infraestrutura em desenvolvimento',
    link: 'https://github.com/catiadiogo958',
    textoBotao: 'Ver perfil no GitHub',
    emConstrucao: true
  }
];

/* Esperamos que toda a página HTML carregue antes de ligar os scripts */
document.addEventListener('DOMContentLoaded', () => {
  /* Verifica se o utilizador pediu para reduzir animações no sistema operativo */
  const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  configurarMenuMobile();
  configurarCabecalhoEBotaoTopo();
  configurarDestaqueMenuPorSecao();
  configurarAnimacoesDeEntrada(prefereMovimentoReduzido);
  configurarContadores(prefereMovimentoReduzido);
  configurarProjectosEFiltros();
  configurarFormularioContacto();
});

/* ==========================================================================
   1. MENU HAMBÚRGUER NO TELEMÓVEL
   ========================================================================== */
function configurarMenuMobile() {
  const botaoMenu = document.getElementById('botao-menu');
  const menuPrincipal = document.getElementById('menu-principal');
  const linksDoMenu = menuPrincipal ? menuPrincipal.querySelectorAll('a') : [];

  if (!botaoMenu || !menuPrincipal) return;

  function alternarMenu(abrir) {
    const deveAbrir = typeof abrir === 'boolean' ? abrir : !menuPrincipal.classList.contains('aberto');
    menuPrincipal.classList.toggle('aberto', deveAbrir);
    botaoMenu.classList.toggle('aberto', deveAbrir);
    botaoMenu.setAttribute('aria-expanded', String(deveAbrir));
    botaoMenu.setAttribute('aria-label', deveAbrir ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    /* Impede a página de rolar atrás do menu aberto no telemóvel */
    document.body.style.overflow = deveAbrir ? 'hidden' : '';
  }

  botaoMenu.addEventListener('click', () => alternarMenu());

  /* Quando a pessoa clica num link do menu no telemóvel, fechamos o painel */
  linksDoMenu.forEach((link) => {
    link.addEventListener('click', () => {
      if (menuPrincipal.classList.contains('aberto')) {
        alternarMenu(false);
      }
    });
  });

  /* Permite fechar o menu ao carregar na tecla Escape (bom para acessibilidade) */
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menuPrincipal.classList.contains('aberto')) {
      alternarMenu(false);
      botaoMenu.focus();
    }
  });
}

/* ==========================================================================
   2. MENU COM FUNDO AO ROLAR E BOTÃO "VOLTAR AO TOPO"
   ========================================================================== */
function configurarCabecalhoEBotaoTopo() {
  const cabecalho = document.getElementById('cabecalho');
  const botaoTopo = document.getElementById('botao-topo');

  function atualizarAoRolar() {
    const posicaoScroll = window.scrollY;

    if (cabecalho) {
      cabecalho.classList.toggle('com-scroll', posicaoScroll > 30);
    }

    if (botaoTopo) {
      botaoTopo.classList.toggle('visivel', posicaoScroll > 420);
    }
  }

  window.addEventListener('scroll', atualizarAoRolar, { passive: true });
  atualizarAoRolar();

  if (botaoTopo) {
    botaoTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   3. DESTACAR NO MENU A SECÇÃO QUE ESTÁ VISÍVEL NO ECRÃ
   ========================================================================== */
function configurarDestaqueMenuPorSecao() {
  const seccoes = document.querySelectorAll('main section[id]');
  const linksMenu = document.querySelectorAll('.link-menu');

  if (!seccoes.length || !linksMenu.length || !('IntersectionObserver' in window)) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          const idActual = entrada.target.getAttribute('id');
          linksMenu.forEach((link) => {
            const corresponde = link.getAttribute('href') === `#${idActual}`;
            link.classList.toggle('activo', corresponde);
          });
        }
      });
    },
    {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0
    }
  );

  seccoes.forEach((seccao) => observador.observe(seccao));
}

/* ==========================================================================
   4. ANIMAÇÃO SUAVE QUANDO OS ELEMENTOS ENTRAM NO ECRÃ
   ========================================================================== */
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

/* ==========================================================================
   5. CONTADORES ANIMADOS NA SECÇÃO SOBRE MIM
   ========================================================================== */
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

/* ==========================================================================
   6. GERAR PROJECTOS A PARTIR DO ARRAY E FILTRAR POR CATEGORIA
   ========================================================================== */
function configurarProjectosEFiltros() {
  const contentor = document.getElementById('lista-projectos');
  const botoesFiltro = document.querySelectorAll('.botao-filtro');

  if (!contentor) return;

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
      link.href = projecto.link;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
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

/* ==========================================================================
   7. VALIDAÇÃO DO FORMULÁRIO DE CONTACTO E ABERTURA DO EMAIL (MAILTO)
   ========================================================================== */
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
