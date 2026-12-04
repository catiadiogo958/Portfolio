    const projectos = [
      {
        id: 'servidor-apache',
        titulo: 'Servidor Web Apache com Dois Sites',
        tipo: 'Projecto pessoal',
        ano: '2025',
        enderecoJanela: 'apache2 · /etc/apache2/sites-available',
        subtitulo: 'Alojamento simultâneo de múltiplos domínios em Ubuntu Server com isolamento de diretórios, permissões e registo de logs.',
        descricao:
          'Configuração de um servidor Apache com dois virtual hosts no Ubuntu Server, com gestão de permissões, logs dedicados e configuração de rede para alojamento simultâneo de múltiplos domínios.',
        etiquetas: ['Ubuntu Server', 'Apache', 'Virtual Hosts', 'Redes', 'Linux'],
        imagem: '../assets/img/projecto-apache.svg',
        alt: 'Diagrama ilustrativo de um servidor Ubuntu com Apache e dois Virtual Hosts',
        link: 'https://github.com/catiadiogo958',
        detalhesTecnicos:
          'Implementação completa de Virtual Hosting baseado em nomes no Apache2 sobre Ubuntu Server. Inclui a criação de estrutura de diretórios em /var/www, configuração de ficheiros de site em /etc/apache2/sites-available/, ativação com a2ensite, desativação do site padrão, definição de permissões seguras para os utilizadores do sistema, gestão de logs de acesso e erro (access.log e error.log), e validação de resolução de nomes locais via /etc/hosts.',
        destaques: [
          'Configuração de dois Virtual Hosts independentes (site1 e site2) no Apache2',
          'Isolamento de diretórios raiz em /var/www com permissões adequadas',
          'Logs individuais de acesso e erro por domínio para diagnóstico rápido',
          'Testes de resolução local de nomes via /etc/hosts e validação com apache2ctl'
        ]
      },
      {
        id: 'gestao-minimercado',
        titulo: 'Gestão de Mini Mercado em Shell Script',
        tipo: 'Projecto académico',
        ano: '2026',
        enderecoJanela: 'bash · ./mini_mercado.sh',
        subtitulo: 'Aplicação de terminal em Bash puro com autenticação por perfis, controlo de inventário e registo de vendas em CSV.',
        descricao:
          'Sistema de gestão robusto desenvolvido em Bash puro para terminais Linux, contemplando controlo de acesso por perfis, inventário automatizado e registo de transações.',
        etiquetas: ['Bash', 'Linux', 'Shell Script', 'Automação'],
        imagem: '../assets/img/projecto-minimercado.svg',
        alt: 'Ilustração de um terminal Linux a executar o script de gestão de mini mercado',
        link: 'https://github.com/catiadiogo958',
        detalhesTecnicos:
          'Desenvolvido integralmente em Bash Scripting para ambientes Linux. O sistema possui autenticação de utilizadores baseada em perfis (Administrador e Operador), menus interativos baseados em select/case, leitura e escrita em ficheiros de texto estruturados (CSV local) para inventário de produtos e histórico de vendas, verificação de stock mínimo, e tratamento robusto de erros e interrupções na linha de comandos.',
        destaques: [
          'Autenticação diferenciada por perfis (Administrador e Operador)',
          'Gestão de inventário, reposição e alertas de stock mínimo',
          'Persistência de produtos e vendas em ficheiros CSV estruturados',
          'Menus interativos em terminal com validação de entradas e tratamento de erros'
        ]
      }
    ];

    document.addEventListener('DOMContentLoaded', () => {
      const parametros = new URLSearchParams(window.location.search);
      const idProjecto = parametros.get('id');

      const indiceAtual = projectos.findIndex((p) => p.id === idProjecto);
      const indiceSeguro = indiceAtual >= 0 ? indiceAtual : 0;
      const projecto = projectos[indiceSeguro];
      const proximoProjecto = projectos[(indiceSeguro + 1) % projectos.length];

      document.getElementById('titulo-pagina').textContent = `${projecto.titulo} — Cátia Diogo`;
      document.getElementById('detalhe-tipo').textContent = projecto.tipo;
      document.getElementById('detalhe-ano').textContent = projecto.ano;
      document.getElementById('detalhe-titulo').textContent = projecto.titulo;
      document.getElementById('detalhe-subtitulo').textContent = projecto.subtitulo;
      document.getElementById('detalhe-janela-endereco').textContent = projecto.enderecoJanela;

      const imgEl = document.getElementById('detalhe-imagem');
      imgEl.src = projecto.imagem;
      imgEl.alt = projecto.alt;

      document.getElementById('detalhe-descricao').textContent = projecto.descricao;
      document.getElementById('detalhe-link-github').href = projecto.link;
      document.getElementById('detalhe-tecnico').textContent = projecto.detalhesTecnicos;

      const listaEtiquetas = document.getElementById('detalhe-etiquetas');
      listaEtiquetas.innerHTML = '';
      projecto.etiquetas.forEach((etiqueta) => {
        const li = document.createElement('li');
        li.className = 'chip';
        li.textContent = etiqueta;
        listaEtiquetas.appendChild(li);
      });

      const listaDestaques = document.getElementById('detalhe-destaques');
      listaDestaques.innerHTML = '';
      projecto.destaques.forEach((ponto) => {
        const li = document.createElement('li');
        const check = document.createElement('span');
        check.className = 'destaque-check';
        check.setAttribute('aria-hidden', 'true');
        check.textContent = '✓';

        const texto = document.createElement('span');
        texto.textContent = ponto;

        li.appendChild(check);
        li.appendChild(texto);
        listaDestaques.appendChild(li);
      });

      const proximoLink = document.getElementById('detalhe-proximo-link');
      const proximoTexto = document.getElementById('detalhe-proximo-texto');
      if (proximoLink && proximoTexto) {
        proximoLink.href = `projecto.html?id=${proximoProjecto.id}`;
        proximoTexto.textContent = `Próximo: ${proximoProjecto.titulo}`;
      }
    });