/* ═══════════════════════════════════════════════════════════════
   PAINEL DO SITE — é AQUI que você edita tudo, sem mexer no resto!
   Regras simples:
   • Mexa só no que fica entre aspas "..." ou nos números.
   • Não apague as vírgulas , nem as chaves { } e colchetes [ ].
   • As imagens ficam na pasta "img". Ex.: "img/projetos/minha-build-1.jpg"
   • Salvou? Faça o commit no GitHub e em ~1 minuto o site atualiza.
   ═══════════════════════════════════════════════════════════════ */


/* ╔═══════════════ 1. TEXTOS DO SITE ═══════════════╗
   Use \n para pular de linha (só no título do início). */
const SITE = {
  tituloAba:      "MNXZAY — Minecraft Builder",   // texto que aparece na aba do navegador
  nome:           "MNXZAY",                       // nome no topo e no rodapé
  subtitulo:      "Minecraft Builder",            // abaixo do nome, no rodapé
  fotoPrincipal:  "img/denji.jpg",                // foto grande do início (troque o arquivo ou o caminho)

  tituloInicio:   "Construindo mundos.",
  textoInicio:    "Sou Mnxzay, Minecraft Builder. Transformo ideias em construções únicas dentro do Minecraft.",
  botaoProjetos:  "Ver projetos",
  botaoDiscord:   "Meu Discord",

  projetosTitulo: "Projetos selecionados.",
  projetosTexto:  "Algumas das construções que representam meu trabalho.",
  servidoresTexto:"Servidores e projetos",        // legenda em cima dos logos

  destaquesTitulo:"Em destaque.",
  destaquesTexto: "Meu projeto favorito e minha última comissão.",

  sobreTitulo:    "Um pouco sobre meu trabalho.",
  sobreTexto:     "Sou Mnxzay, Minecraft Builder, apaixonado por transformar ideias em construções e ambientes dentro do Minecraft. Meu objetivo é criar cenários que tenham identidade visual, personalidade e atenção aos detalhes.",

  contatoTitulo:  "Vamos construir algo?",
  contatoTexto:   "Tem uma ideia ou projeto em mente? Entre em contato comigo.",
  contatoBotao:   "MEU DISCORD",

  rodape:         "© 2026 Mnxzay. Todos os direitos reservados."
};

/* Seu Discord (aparece na janelinha e é o que o botão copia) */
const DISCORD = "@atumalakdaa";


/* ╔═══════════════ 2. CORES ═══════════════╗
   Use códigos de cor em hexadecimal (ex.: #3b82f6). Dica: pesquise "color picker".
   Só duas cores: o resto do tema (cartões, bordas, brilhos) se ajusta sozinho. */
const TEMA = {
  destaque: "#EFCB8B",   // cor principal: botões ao passar o mouse, barra, detalhes
  fundo:    "#14100A"    // cor de fundo do site (use um tom bem escuro)
};

/* ╔═══════════════ 3. META (barra no topo) ═══════════════╗
   atual    = quanto você já ganhou (só o número, em R$)
   objetivo = quanto quer juntar (em R$)
   nome     = texto depois do valor final */
const META = {
  atual: 184,
  objetivo: 600,
  nome: "Melhorar o PC"
};


/* ╔═══════════════ 4. SERVIDORES (logos) ═══════════════╗
   Para ADICIONAR um servidor: copie uma linha inteira, cole embaixo (com vírgula no fim
   da linha de cima) e troque o nome e o caminho da imagem.
   • nome:      o nome do servidor (use o MESMO nome na lista de projetos, no campo "servidor")
   • imagem:    caminho da logo, ex.: "img/servidores/meu-servidor.png"
   • pixelado:  true se a logo for pixel art pequena (fica nítida), senão false
   • quadrado:  true para deixar os cantos da logo arredondados, senão false */
const SERVIDORES = [
  {"nome": "Space Craft", "imagem": "img/servidores/space-craft.png", "pixelado": true,  "quadrado": false},
  {"nome": "Wey SMP",     "imagem": "img/servidores/wey-smp.png",     "pixelado": false, "quadrado": false},
  {"nome": "KinnoMC",     "imagem": "img/servidores/kinnomc.png",     "pixelado": false, "quadrado": false}
];


/* ╔═══════════════ 5. CATEGORIAS dos projetos (botões de filtro) ═══════════════╗ */
const CATEGORIAS = ["Arenas", "Terraforming", "Comissões"];


/* ╔═══════════════ 6. DESTAQUES ═══════════════╗
   projeto = o NOME EXATO de um projeto da lista abaixo
   foto    = qual foto do projeto mostrar (1 = capa, 2 = segunda...)
   nota    = texto curto no lugar da descrição (pode deixar "") */
const DESTAQUES = {
  favorito:  {"projeto": "Ruínas Místicas", "nota": "", "foto": 4},
  comissao:  {"projeto": "Space Craft Decoração", "nota": "", "foto": 1}
};


/* ╔═══════════════ 7. PROJETOS ═══════════════╗
   Para ADICIONAR um projeto: copie um bloco inteiro de { até }, cole embaixo
   (com vírgula entre os blocos) e preencha.
   • categoria: uma das categorias da seção 5
   • servidor:  nome de um servidor da seção 4 (ou "" se for projeto pessoal, sem símbolo)
   • imagens:   a PRIMEIRA é a capa; as outras aparecem na galeria ao abrir o projeto */
const PROJETOS = [
  {
    nome: "Confronto Real",
    categoria: "Arenas",
    servidor: "Space Craft",
    descricao: "Arena em estilo desértico com arquibancadas amplas e templo ao fundo.",
    imagens: [
      "img/projetos/confronto-real-1.jpg",
      "img/projetos/confronto-real-2.jpg",
      "img/projetos/confronto-real-3.jpg",
      "img/projetos/confronto-real-4.jpg",
      "img/projetos/confronto-real-5.jpg"
    ]
  },
  {
    nome: "Reino Aquático",
    categoria: "Arenas",
    servidor: "Space Craft",
    descricao: "Arena em oásis com piscina central, arcos e ilhas flutuantes.",
    imagens: [
      "img/projetos/reino-aquatico-1.jpg",
      "img/projetos/reino-aquatico-2.jpg",
      "img/projetos/reino-aquatico-3.jpg",
      "img/projetos/reino-aquatico-4.jpg",
      "img/projetos/reino-aquatico-5.jpg"
    ]
  },
  {
    nome: "Ruínas Místicas",
    categoria: "Arenas",
    servidor: "Space Craft",
    descricao: "Arena em terreno aberto com plataforma central e formações rochosas.",
    imagens: [
      "img/projetos/ruinas-misticas-1.jpg",
      "img/projetos/ruinas-misticas-2.jpg",
      "img/projetos/ruinas-misticas-3.jpg",
      "img/projetos/ruinas-misticas-4.jpg",
      "img/projetos/ruinas-misticas-5.jpg"
    ]
  },
  {
    nome: "Torre",
    categoria: "Terraforming",
    servidor: "",
    descricao: "Torre cercada por colinas, lago, árvores e postes de luz, mostrada em diferentes horários do dia.",
    imagens: [
      "img/projetos/torre-1.jpg",
      "img/projetos/torre-2.jpg",
      "img/projetos/torre-3.jpg"
    ]
  },
  {
    nome: "Wey Smp",
    categoria: "Comissões",
    servidor: "Wey SMP",
    descricao: "Spawn de servidor SMP com casas medievais, árvores gigantes, lampiões e logo flutuante entre as nuvens.",
    imagens: [
      "img/projetos/wey-smp-1.jpg"
    ]
  },
  {
    nome: "Space Craft Decoração",
    categoria: "Comissões",
    servidor: "Space Craft",
    descricao: "Spawn da Space Craft decorado no tema Natalino.",
    imagens: [
      "img/projetos/spacenatal.png"
    ]
  }
];
