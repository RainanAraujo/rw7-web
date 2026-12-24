/**
 * Conteúdo do site RW7.
 * Tudo marcado com `MOCK` é placeholder — troque quando tiver o material final.
 *
 * Vídeos: coloque os .mp4 em /public/media e preencha o campo `src`
 * (ex.: src: '/media/hero.mp4'). Sem `src`, o site mostra um placeholder animado. Ao trocar um vídeo, suba o ?v=N para furar o cache.
 */

export type Footage = {
  /** vídeo horizontal (16:9) em /public/media — vazio = placeholder */
  src?: string
  /** opcional: mesma versão horizontal em AV1 (bem menor); o navegador que não suporta usa `src` */
  srcAv1?: string
  /** opcional: versão vertical (9:16) para celular em pé */
  srcMobile?: string
  /** imagem mostrada enquanto o vídeo carrega (e se o autoplay for bloqueado) */
  poster?: string
  posterMobile?: string
  /**
   * ponto do quadro que deve ficar visível quando o vídeo é recortado
   * (CSS object-position). Ex.: '30% 50%' mantém o lado esquerdo no celular.
   */
  focus?: string
  /** nome do arquivo esperado (aparece no placeholder) */
  label: string
}

export const nav = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'solucoes', label: 'Soluções' },
  { id: 'diretor', label: 'Rwanyto Oscar' },
  { id: 'trabalhos', label: 'Trabalhos' },
  { id: 'cinema', label: 'Cinema' },
  { id: 'clientes', label: 'Clientes' },
  { id: 'contato', label: 'Contato' },
]

export const hero = {
  // no celular em pé usa o corte vertical (9:16)
  footage: {
    src: '/media/hero.mp4?v=3',
    srcAv1: '/media/hero.av1.mp4?v=3',
    poster: '/media/hero.jpg?v=2',
    srcMobile: '/media/hero-mobile.mp4?v=3',
    posterMobile: '/media/hero-mobile.jpg?v=2',
    label: 'hero',
  } as Footage,
  title: ['Será que', 'dá pra', 'fazer?'],
  sub: 'Por aqui, a resposta costuma começar com uma ideia.',
}

export const about = {
  lead:
    'A RW7 é uma produtora audiovisual que gosta de desafios. Principalmente daqueles que chegam acompanhados de um “será que dá pra fazer?”.',
  paragraphs: [
    'Não somos muito de ficar esperando um roteiro pronto. Preferimos sentar junto, entender o problema, trocar ideias e encontrar caminhos. Às vezes, a solução está numa grande produção. Às vezes, numa ideia simples que ninguém tinha pensado.',
    'Também não acreditamos que criatividade e planejamento sejam coisas opostas. Uma boa ideia precisa funcionar fora do papel. E é aí que entram a experiência, a técnica e uma equipe que sabe transformar possibilidades em realidade.',
    'Mudam os clientes, os formatos, as tecnologias e os desafios. Nossa maneira de trabalhar continua a mesma: pensar junto, criar com liberdade e assumir a responsabilidade de fazer acontecer.',
  ],
  pillars: ['Pensar junto', 'Criar com liberdade', 'Fazer acontecer'],
  team: '/media/equipe.jpg',
}

export const services = [
  {
    title: 'Filmes institucionais',
    text: 'A história da sua empresa contada do jeito que as pessoas sentem.',
    footage: { src: '/media/institucional.mp4?v=2', poster: '/media/institucional.jpg?v=2', label: 'institucional' } as Footage,
  },
  {
    title: 'Videoclipes',
    text: 'Da ideia ao corte final, com a música no centro de tudo.',
    footage: { src: '/media/videoclipes.mp4?v=2', poster: '/media/videoclipes.jpg?v=2', label: 'videoclipes' } as Footage,
  },
  {
    title: 'Grandes eventos',
    text: 'Bastidores de festivais, multidões e aftermovies desde antes de terem esse nome.',
    footage: { src: '/media/grandes-eventos.mp4?v=2', poster: '/media/grandes-eventos.jpg?v=2', label: 'grandes-eventos' } as Footage,
  },
  {
    title: 'Cobertura de shows',
    text: 'Palco, público e bastidor registrados com a energia de quem estava lá.',
    footage: { src: '/media/cobertura-shows.mp4?v=2', poster: '/media/cobertura-shows.jpg?v=2', label: 'cobertura-shows' } as Footage,
  },
  {
    title: 'Política',
    text: 'Estratégia, roteiro e produção para campanhas que precisam chegar longe.',
    footage: { src: '/media/politica.mp4?v=2', poster: '/media/politica.jpg?v=2', label: 'politica' } as Footage,
  },
  {
    title: 'Conteúdo para todas as telas',
    text: 'Do telão ao vertical no celular. Cada formato com sua linguagem.',
    footage: { src: '/media/todas-as-telas.mp4?v=2', poster: '/media/todas-as-telas.jpg?v=2', label: 'todas-as-telas' } as Footage,
  },
]

export const statement = {
  footage: { label: 'bastidores_equipe.mp4' } as Footage, // MOCK
  lines: [
    'Tem produção que pede uma equipe inteira.',
    'Outras precisam de um celular na mão e uma ideia na cabeça.',
  ],
  quote: 'Glauber Rocha que nos perdoe, mas os tempos mudaram.',
  punch: 'A criatividade, não.',
}

export const director = {
  name: 'Rwanyto Oscar',
  nickname: 'O Cineasta do Povo',
  logo: '/brand/logo-rwanyto-oscar.png',
  portrait: { src: '/media/fotos/rwanyto-oscar.jpg', label: 'rwanyto-oscar' },
  intro:
    'Nasceu em Pedreiras, no interior do Maranhão, filho de artistas circenses. Talvez venha daí essa mania de achar que tudo pode virar espetáculo. Ou, pelo menos, um bom vídeo.',
  outro:
    'Gosta de dirigir, de inventar soluções e de fazer acontecer. Não é muito de esperar o cenário perfeito, o equipamento perfeito ou a ideia chegar pronta. Gosta de histórias que as pessoas entendem, sentem e, principalmente, nas quais conseguem se reconhecer.',
  timeline: [
    {
      mark: 'Pedreiras · MA',
      title: 'Filho do circo',
      text: 'Cresceu entre picadeiros e lonas. O espetáculo veio de berço.',
    },
    {
      mark: 'TV local',
      title: 'Aprendeu fazendo',
      text: 'Descobriu cedo que uma boa ideia podia resolver muita coisa.',
    },
    {
      mark: '2007',
      title: 'Nasce a RW7 Filmes',
      text: 'Com um carimbo, um computador e uma câmera que veio depois.',
    },
    {
      mark: 'TV nacional',
      title: 'Do interior ao Jô',
      text: 'Comerciais, curtas e videoclipes que chegaram à televisão nacional — um deles, ao Programa do Jô.',
    },
    {
      mark: 'Fortaleza',
      title: 'A música abriu caminho',
      text: 'O trabalho com o Forró Sacode, de Tony Guerra, levou a novos palcos e a um mercado cheio de possibilidades.',
    },
    {
      mark: '15 anos',
      title: 'Fortal',
      text: 'Aftermovies quando quase ninguém chamava assim. Palcos, multidões e muitas noites sem dormir.',
    },
    {
      mark: 'Brasil & mundo',
      title: 'Marcas, artistas, campanhas',
      text: 'Rodou o Brasil e projetos fora do país. A solução quase sempre começa do mesmo jeito: com uma boa ideia.',
    },
  ],
}

export type Work = {
  id: string
  /** ID do YouTube (abre no player do site) */
  youtube?: string
  /** link externo, para vídeos fora do YouTube (abre em nova aba) */
  href?: string
  /** capa, quando não é YouTube */
  thumb?: string
  /** amplia a capa para cortar tarjas pretas que fazem parte do próprio vídeo (ex.: 1.34) */
  zoom?: number
  title: string
  client: string
  category: string
}

export const workCategories = ['Todos', 'Institucional', 'TV', 'Clipe', 'Shows', 'Backstage']

export const works: Work[] = [
  { id: 'piaui-1', youtube: 'E2Ga1U3a89A', title: 'Tai Piauí', client: 'Governo do Piauí', category: 'Institucional' },
  { id: 'balada-perde', youtube: 'rYtrrIemCog', title: 'A Balada Perde', client: 'Jerry Smith feat. Solange Almeida', category: 'Clipe' },
  {
    id: 'domingao',
    href: 'https://globoplay.globo.com/v/12774722/',
    thumb: '/media/globo-domingao.jpg',
    title: 'Domingão com Huck',
    client: 'TV Globo · Globoplay',
    category: 'TV',
  },
  { id: 'babacu', youtube: '58KTBOF7zA4', title: 'Babaçu Love', client: 'Backstage', category: 'Backstage' },
  { id: 'globo-1', youtube: 'x823XEosbgU', title: 'Verdes Mares — 01', client: 'Globo / Verdes Mares', category: 'TV' }, // MOCK título
  { id: 'clipe-1', youtube: 'A3sPqBc5jxc', zoom: 1.34, title: 'Clipe musical', client: 'Videoclipe', category: 'Clipe' }, // MOCK título
  { id: 'piaui-2', youtube: 'Ke2f5tapVZM', title: 'Tai Piauí — 02', client: 'Governo do Piauí', category: 'Institucional' },
  { id: 'globo-2', youtube: '65TgapGlD3w', title: 'Verdes Mares — 02', client: 'Globo / Verdes Mares', category: 'TV' }, // MOCK título
  { id: 'shows-1', youtube: 'QCZIqumwAxE', title: 'Cobertura de shows', client: 'Ao vivo', category: 'Shows' }, // MOCK título
  { id: 'globo-3', youtube: 'GlAZm8bGFV8', title: 'Verdes Mares — 03', client: 'Globo / Verdes Mares', category: 'TV' }, // MOCK título
  { id: 'globo-4', youtube: 'Ci4xz3RFY_k', zoom: 1.5, title: 'Verdes Mares — 04', client: 'Globo / Verdes Mares', category: 'TV' }, // MOCK título
]

export const recognition = {
  title: 'Reconhecimento nacional',
  text: 'Ao longo da nossa trajetória, produções da RW7 ganharam espaço em programas como Jô Soares, Altas Horas, Programa Silvio Santos, Domingão, É de Casa e Encontro.',
  punch: 'Daquelas ideias que começaram pequenas e foram parar na televisão de milhões de brasileiros.',
  shows: ['Jô Soares', 'Altas Horas', 'Programa Silvio Santos', 'Domingão', 'É de Casa', 'Encontro'],
  // fotos de bastidores e aparições na TV (verticais) em /public/media/fotos
  stills: [
    { src: '/media/fotos/globo.jpg', label: 'Rwanyto Oscar nos Estúdios Globo' },
    { src: '/media/fotos/mtv.jpg', label: 'Rwanyto Oscar na MTV' },
    { src: '/media/fotos/encontro-bastidores.jpg', label: 'Bastidores de gravação na TV' },
    { src: '/media/fotos/mais-voce-ana-maria.jpg', label: 'Bastidores de programa de TV' },
    { src: '/media/fotos/bastidores-camarim.jpg', label: 'Bastidores de show' },
    { src: '/media/fotos/encontro-patricia-poeta.jpg', label: 'Nos estúdios de TV' },
  ],

}

export type Film = {
  id: string
  title: string
  meta: string
  synopsis: string[]
  /** pôster vertical (2:3); sem src, usa a thumb do YouTube */
  poster: { src?: string; label: string }
  youtube?: string
  links: { label: string; href: string }[]
  credits?: [string, string][]
}

export const films: Film[] = [
  {
    id: 'quentinha',
    title: 'Quentinha',
    meta: 'Curta-metragem · Ficção',
    synopsis: [
      'Um casal começa a vender quentinhas para complementar a renda. Quando o dinheiro não é suficiente, os dois passam a procurar maneiras secretas de ganhar um pouco mais.',
      'Uma história sobre relacionamentos, dificuldades financeiras e segredos.',
    ],
    poster: { src: '/media/quentinha-poster.jpg', label: 'quentinha' },
    youtube: undefined as string | undefined,
    links: [
      { label: 'Assistir no Claro tv+', href: 'https://www.clarotvmais.com.br/filme/quentinha/3575394' },
      { label: 'Assistir no Siará+', href: 'https://siaramais.cultura.ce.gov.br/filme/?name=quentinha' },
    ],
    credits: undefined as [string, string][] | undefined,
  },
  {
    id: 'ela-me-rio',
    title: 'Ela Me Rio',
    meta: 'Curta-metragem · Ficção · 2025',
    synopsis: [
      'Filho de pescador e vendedor de peixes na feira local, Joabio vê sua rotina mudar quando se apaixona à primeira vista por Nati, uma estudante de escola particular. O que parecia ser o começo de uma história de amor ganha novos contornos quando seu amigo Romário revela que a garota é filha do influente deputado Bacuri.',
      'Entre encontros, desencontros e diferenças sociais, Ela Me Rio mistura humor e sensibilidade para contar uma história sobre as descobertas da juventude e a coragem de viver o primeiro amor.',
      'Produzido pelos estudantes do CETI Djalma Nunes, em Floriano, no Piauí, o curta é resultado da primeira edição do projeto Cinema na Escola – SEDUC, lançado em 2024. Uma obra que revela novos talentos e celebra o cinema como instrumento de expressão, criatividade e transformação na educação pública.',
    ],
    poster: { label: 'ela_me_rio' },
    youtube: 'o2gTk3muvts' as string | undefined,
    links: [] as { label: string; href: string }[],
    credits: [
      ['Direção', 'Kayky Sampaio'],
      ['Produção executiva', 'Rwanyto Oscar'],
      ['Elenco', 'Jeovane Keyte, Ana Avelino, Kayky Sampaio e Hyhago Gomes'],
      ['Duração', '11min32s'],
      ['Gênero', 'Comédia romântica adolescente'],
      ['Classificação', 'Livre'],
      ['Realização', 'SEDUC – Piauí'],
    ] as [string, string][] | undefined,
  },
  {
    id: 'a-gosto-de-deus',
    title: 'A Gosto de Deus',
    meta: 'Curta-metragem · Ficção',
    synopsis: [
      'No sertão do Maranhão, onde a terra exige tanto de quem vive dela, um casal de agricultores divide os dias entre o trabalho na roça, as dificuldades da vida e os pequenos gestos de afeto.',
      'Com a descoberta de uma gravidez inesperada, chegam esperanças, incertezas e acontecimentos que desafiam aquilo em que acreditam.',
      'Um filme em que o sertão é mais do que cenário. É testemunha silenciosa dos encontros entre a vida, a morte e aquilo que só a fé tenta explicar.',
    ],
    poster: { label: 'a_gosto_de_deus_poster.jpg' },
    youtube: 'M34vmDvDgyg' as string | undefined,
    links: [] as { label: string; href: string }[],
    credits: undefined as [string, string][] | undefined,
  },
]

export const clients = {
  title: 'Boas ideias também nascem de boas parcerias.',
  text: 'Ao longo da nossa trajetória, tivemos a oportunidade de criar para marcas, empresas e projetos de diferentes segmentos. Cada parceria trouxe um novo desafio. E cada desafio, uma nova história para contar.',
  // logos coloridas em /public/media/clientes (PNG transparente ou SVG)
  list: [
    { name: 'Beach Park', logo: '/media/clientes/beach-park.png' },
    { name: 'Fortal', logo: '/media/clientes/fortal.png' },
    { name: 'BSPAR', logo: '/media/clientes/bspar.png' },
    { name: 'DMV Imóveis', logo: '/media/clientes/dmv.png' },
    { name: 'Skol', logo: '' }, // MOCK: o arquivo da Skol veio corrompido (era uma página HTML)
    { name: 'TV Clube', logo: '/media/clientes/tv-clube.png' },
    { name: 'Sistema Verdes Mares', logo: '/media/clientes/verdes-mares.png' },
    { name: 'Governo do Ceará', logo: '/media/clientes/gov-ceara.png' },
    { name: 'Governo do Piauí', logo: '/media/clientes/gov-piaui.svg' },
    { name: 'Siriguella', logo: '/media/clientes/siriguella.png' },
  ],
}

/** Países onde a RW7 já filmou. `flag` = arquivo em /public/media/bandeiras */
export const countries = [
  { name: 'Estados Unidos', flag: 'us' },
  { name: 'França', flag: 'fr' },
  { name: 'Portugal', flag: 'pt' },
  { name: 'Suíça', flag: 'ch' },
  { name: 'Alemanha', flag: 'de' },
  { name: 'Peru', flag: 'pe' },
  { name: 'Paraguai', flag: 'py' },
]

export const contact = {
  pre: 'No fim das contas, não queremos ser apenas a produtora que você chama para fazer um vídeo.',
  headline: 'Queremos ser a produtora que você chama quando precisa encontrar uma solução.',
  phone: '+55 (85) 8996-0007',
  whatsapp: 'https://wa.me/558589960007',
  address: ['R. Monsenhor Catão, 1155 · Lj 19', 'Aldeota, Fortaleza · CE'],
  maps: 'https://share.google/oZyn1zxJnrnI1yG8F',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/rw7filmes/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Rw7filmes/videos' },
  ],
}
