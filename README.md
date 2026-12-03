# Portfólio Pessoal — Cátia Diogo

## 1. Sobre a pessoa e o objectivo do site

- **Nome:** Cátia Diogo
- **Título profissional:** Administração de Sistemas Linux e Infraestruturas
- **Quem é:** estudante de Engenharia Informática na Universidade Católica de Angola (UCAN), Técnica Média de Informática, com experiência prática em suporte técnico, virtualização, configuração de servidores e redes.
- **Localização:** Luanda, Angola
- **Objectivo do portfólio:** apresentar o perfil, as competências e os projectos para conseguir oportunidades de estágio e emprego na área de administração de sistemas e infraestruturas.
- **Tom:** profissional, elegante, confiante e próximo. Frases curtas e claras.

---

## 2. Estilo visual

O estilo é elegante e sofisticado: tons de bordô, creme e rosé/cobre, com tipografia serifada fina nos títulos e linhas finas cor de cobre a separar as secções.

### Paleta de cores (usa variáveis CSS em `:root`)

| Variável | Cor | Uso |
|---|---|---|
| `--creme` | `#F7E9E0` | Fundo das secções claras |
| `--blush` | `#E6C3B0` | Detalhes suaves, bordas leves |
| `--cobre` | `#C48A6C` | Destaques, linhas finas, ícones, botões, hover |
| `--vinho` | `#5C1A26` | Cartões sobre fundo escuro, hover |
| `--bordo` | `#3E1119` | Fundo das secções escuras |
| `--texto-escuro` | `#4A1A22` | Texto sobre fundo claro |
| `--texto-claro` | `#F7E9E0` | Texto sobre fundo escuro |

### Tipografia (carrega do Google Fonts)

- **Títulos grandes:** `Cormorant Garamond` (peso 300 a 600), em letras grandes, finas e com espaçamento entre letras generoso.
- **Texto corrido e menus:** `Montserrat` (peso 300 a 500).
- **Detalhe de assinatura (usar só no hero, para o nome em estilo manuscrito):** `Great Vibes`.
- Põe sempre fontes de reserva (`serif` e `sans-serif`) caso a internet falhe.

### Detalhes de design

- Alternar secções **claras (creme)** e **escuras (bordô)**, como na referência.
- Linhas finas (1px) cor cobre a separar títulos e secções, com um pequeno ornamento (um losango ou estrela) no centro de alguns separadores.
- Títulos de secção em MAIÚSCULAS, com espaçamento largo entre letras, centrados, com linhas finas dos dois lados.
- Fotografia (ou espaço da foto) dentro de uma **moldura em arco** com borda cor cobre.
- Cartões com cantos suavemente arredondados, borda fina cor cobre e sombra leve. No hover, o cartão sobe um pouco e a borda ganha brilho.
- Botões: um preenchido (cobre, texto bordô) e um só com contorno (cobre). Transição suave no hover.
- Ícones: usa **SVG inline** simples e finos (sem depender de bibliotecas externas), na cor cobre.

---

## 3. Estrutura da página

Página única (one-page) com scroll suave entre secções. A ordem é esta:

### 3.1 Menu (fixo no topo)
- Logótipo à esquerda: as iniciais **CD** num estilo elegante (serifado, cor cobre).
- Links: **Início, Sobre, Competências, Serviços, Projectos, Experiência, Contacto**.
- Botão à direita: **Descarregar CV** (liga para `assets/cv/CV_Catia_Diogo.pdf`).
- Fundo creme com ligeira transparência e desfoque ao fazer scroll; sombra suave.
- No telemóvel: menu "hambúrguer" que abre um painel lateral ou em ecrã inteiro.
- O link da secção que está visível fica destacado (usa `IntersectionObserver`).

### 3.2 Início (Hero)
- Fundo creme. Palavra enorme **PORTFÓLIO** em Cormorant Garamond, fina, como elemento decorativo no topo (pode ficar atrás da foto).
- Pequeno texto no topo: "PORTFÓLIO PROFISSIONAL".
- Linha de cargo em maiúsculas espaçadas: **ADMINISTRAÇÃO DE SISTEMAS LINUX E INFRAESTRUTURAS**.
- Frase de apresentação com uma linha vertical cobre à esquerda: *"Configuro servidores, redes e ambientes virtualizados com foco em estabilidade, segurança e boas práticas."*
- Nome **Cátia Diogo** em fonte manuscrita (Great Vibes), cor cobre.
- Texto pequeno: "BASEADA EM LUANDA, ANGOLA".
- Dois botões: **Ver projectos** (leva a Projectos) e **Falar comigo** (leva a Contacto).
- Ícones de redes sociais (GitHub e LinkedIn) em círculos finos cor cobre.
- À direita: foto numa moldura em arco bordô com contorno cobre. Se ainda não houver foto, usa um espaço reservado elegante e deixa um comentário no código a dizer onde trocar (`assets/img/foto-catia.jpg`).
- Animação suave de entrada (fade e subida leve) ao carregar.

### 3.3 Sobre mim (fundo escuro)
- Título: **SOBRE MIM**.
- Texto: *"Sou estudante de Engenharia Informática na Universidade Católica de Angola e Técnica Média de Informática. Tenho experiência prática em manutenção de equipamentos, instalação e configuração de sistemas operativos Linux e Windows, virtualização, redes e suporte técnico. Estou a construir uma carreira sólida em administração de sistemas e infraestruturas, com certificações em curso."*
- Cartões pequenos com factos rápidos: **Localização:** Luanda, Angola · **Formação:** Engenharia Informática, UCAN · **Foco:** Linux e Infraestruturas · **Estado:** Estágio em curso.
- Botão **Descarregar CV**.
- Estatísticas simples com contador animado quando a secção aparece (JS): *Certificações em curso: 3* · *Sistemas operativos: 3* · *Projectos práticos: 2*.

### 3.4 Competências (fundo creme)
- Título: **COMPETÊNCIAS**.
- **Não uses barras de percentagem.** Usa cartões por área, cada um com um ícone, um título e uma lista de etiquetas (chips) cor cobre. Só marca "Básico" nos itens que realmente são básicos (Windows Server e Docker); os restantes ficam sem nível.
- Áreas e conteúdo:

| Área | Itens |
|---|---|
| **Sistemas operativos** | Ubuntu Linux (principal), Debian, Windows Server (básico), instalação e manutenção de Windows e Linux, formatação e preparação de computadores |
| **Virtualização** | VMware ESXi (Tipo 1), VirtualBox, criação e configuração de máquinas virtuais |
| **Servidores e serviços** | Apache, Nginx, SSH, DNS, DHCP, FTP, systemd, cron, journald |
| **Redes** | TCP/IP, DHCP, DNS, VLANs, routers e switches, redes LAN, endereçamento IP, cablagem, Netplan, nmcli, diagnóstico de conectividade |
| **Segurança** | Firewall (ufw e nftables), SSH por chave, fail2ban, gestão de permissões |
| **Linha de comando e scripting** | Bash scripting, pipes e redirecionamentos, vim, gestão de processos, LVM, particionamento, fstab |
| **Hardware e suporte** | Montagem e desmontagem, diagnóstico e reparação, manutenção preventiva e correctiva, suporte aos utilizadores, relatórios de manutenção |
| **Ferramentas** | Git, GitHub, Docker (básico), software de produtividade |

- Por baixo, uma faixa **Certificações em curso** com 3 selos elegantes (um laurel ou círculo fino cor cobre): **LPIC-1**, **AWS Cloud Practitioner**, **CompTIA Network+**. Cada selo deve dizer "Em curso".

### 3.5 Serviços (fundo escuro)
- Título: **O QUE EU FAÇO**.
- 4 cartões com ícone, título e descrição curta:
  1. **Administração de servidores Linux:** instalação, configuração e manutenção de servidores Ubuntu e Debian.
  2. **Redes e infraestruturas:** configuração de redes LAN, endereçamento IP, DHCP, DNS e equipamentos de rede.
  3. **Virtualização:** criação e gestão de ambientes virtualizados com VMware ESXi e VirtualBox.
  4. **Suporte técnico e hardware:** diagnóstico, manutenção preventiva e correctiva, e apoio aos utilizadores.

### 3.6 Projectos (fundo creme)
- Título: **PROJECTOS EM DESTAQUE**.
- 2 cartões. Cada cartão tem: imagem ou ilustração (espaço reservado elegante), título, ano, descrição curta, etiquetas de tecnologias e um botão "Ver projecto" que liga ao GitHub.
  1. **Servidor Web Apache com Dois Sites** (Projecto pessoal, 2025): configuração de um servidor Apache com dois virtual hosts no Ubuntu Server, com gestão de permissões, logs e configuração de rede. Etiquetas: `Ubuntu Server`, `Apache`, `Virtual Hosts`, `Redes`.
  2. **Gestão de Mini Mercado em Shell Script** (Projecto académico, 2026): sistema de gestão com controlo de acesso por perfis, feito em Bash puro. Etiquetas: `Bash`, `Linux`, `Shell Script`.
- Botão **Menu** que revela os filtros de categoria (**Linux, Redes, Scripting**), que funcionam com JavaScript. Os cartões aparecem todos inicialmente.
- Cada cartão deve estar definido num **array de objectos no `main.js`**, e o HTML dos cartões é gerado a partir dele. Assim, para adicionar um projecto novo, basta acrescentar um item ao array. Explica isto num comentário simples no topo do ficheiro.

### 3.7 Experiência e formação (fundo escuro)
- Título: **EXPERIÊNCIA E FORMAÇÃO**.
- Linha do tempo vertical com uma linha fina cobre e pontos redondos. Duas colunas no computador (Experiência | Formação) e uma coluna no telemóvel.
- **Experiência:**
  - **Estágio em Sistemas e Infraestrutura** · Instituto de Telecomunicações · Julho 2026 – Actual · Luanda. Instalação e configuração de servidores Linux e Windows, gestão de ambientes VMware ESXi e VirtualBox, configuração de redes locais, SSH e serviços de sistema, diagnóstico e resolução de problemas de conectividade, monitorização e manutenção da infraestrutura.
  - **Técnica de manutenção de equipamentos informáticos** · Victor Miguel · Out 2024 – Jan 2025 · Luanda. Manutenção preventiva e correctiva, diagnóstico de avarias, reparação e substituição de componentes, instalação e testes, relatórios de manutenção.
- **Formação:**
  - **Licenciatura em Engenharia Informática** · Universidade Católica de Angola (UCAN) · Set 2025 – Actual.
  - **Técnica de Informática** · Instituto de Telecomunicações · 2021 – 2025.
- No fim: *"Carta de recomendação do estágio disponível mediante solicitação."*

### 3.8 Contacto (fundo bordô, com a frase de chamada)
- Título: **VAMOS TRABALHAR JUNTOS** (ou "VAMOS CRIAR ALGO EXTRAORDINÁRIO").
- À esquerda, dados com ícones: **Email:** catiadiogo958@gmail.com · **GitHub:** github.com/catiadiogo958 · **LinkedIn:** linkedin.com/in/cátiadiogo · **Local:** Luanda, Angola.
- **Não coloques** número de telefone, número de bilhete de identidade nem data de nascimento no site.
- À direita, formulário com **Nome, Email, Mensagem** e botão **Enviar mensagem**. Como o site não tem servidor, ao enviar o JavaScript valida os campos e abre o programa de email do utilizador com a mensagem já preenchida (`mailto:`). Mostra mensagens de erro claras e uma mensagem de sucesso.
- Uma frase em destaque no estilo da referência, entre aspas grandes cor cobre: *"Infraestrutura bem feita é aquela que ninguém nota, porque simplesmente funciona."*
- Moldura em arco com uma segunda foto (ou espaço reservado) e a frase manuscrita "Vamos conversar" sobre ela.

### 3.9 Rodapé
- Faixa fina com a frase em maiúsculas espaçadas: **LINUX · REDES · INFRAESTRUTURA**.
- Direitos: "© 2026 Cátia Diogo. Todos os direitos reservados."
- Links rápidos e ícones de GitHub e LinkedIn.
- Botão flutuante "voltar ao topo" que aparece depois de fazer scroll.

---

## 4. Comportamento (JavaScript)

Tudo em `js/main.js`:

1. Menu hambúrguer a abrir e fechar no telemóvel.
2. Scroll suave e destaque do link da secção visível.
3. Menu que ganha fundo e sombra ao fazer scroll.
4. Animação de entrada nos elementos quando aparecem no ecrã (`IntersectionObserver`, com classe `.visivel`).
5. Contadores animados na secção Sobre.
6. Projectos gerados a partir de um array e filtro por categoria.
7. Validação do formulário e abertura do `mailto:`.
8. Botão "voltar ao topo".
9. Respeitar `prefers-reduced-motion`: se a pessoa tiver animações reduzidas no sistema, desliga as animações.

---

## 5. Requisitos técnicos

- Estrutura de pastas exacta:

```
Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── img/
    │   └── (imagens dos projectos)
    └── cv/
        └── CV_Catia_Diogo.pdf
```

- HTML5 semântico: `header`, `nav`, `main`, `section`, `footer`, com `id` em cada secção.
- `lang="pt"`, `meta viewport` e `meta description` preenchidas, `title` com o nome e o cargo.
- **Responsivo (mobile first):** a ver bem em telemóvel (360px), tablet (768px) e computador (1280px ou mais). Usa CSS Grid e Flexbox. Nunca pode haver scroll horizontal.
- Acessibilidade: texto alternativo nas imagens, contraste suficiente (texto creme sobre bordô e texto bordô sobre creme), foco visível ao navegar com o teclado, `aria-label` nos botões só com ícone.
- Desempenho: imagens com `loading="lazy"`, sem bibliotecas pesadas.
- Código limpo, indentado e organizado por secções no CSS, com comentários a separar cada bloco.

