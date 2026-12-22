// Todos os textos e links do site ficam aqui.
const base = import.meta.env.BASE_URL;

export const intro =
  'Crio sistemas para a web, Windows e Android, quase sempre a partir de um problema que eu mesmo tenho.';

export const formacao = 'Estudo Engenharia da Computação. Em 2027 estarei no 9º de 10 semestres.';

export const frentes = ['Sistemas para a web', 'Programas para Windows', 'Aplicativos para Android'];

export const metarh = {
  resumo:
    'Gestão de pessoas da contratação ao desligamento. Comecei porque o RH de uma empresa pequena costuma viver espalhado: a vaga numa planilha, os documentos no e-mail, o ponto em papel, as férias combinadas no WhatsApp.',
  acesso:
    'Cada pessoa vê só o que o cargo dela permite, e quem garante isso é o banco de dados, não um botão escondido na tela.',
  feito: 'TypeScript, React 19, TanStack Start, Tailwind CSS e Supabase',
  demo: 'https://metarh.vercel.app/demo',
  repo: 'https://github.com/Zhanixx/metarh-vitrine',
  celular: `${base}telas/metarh-celular.webp`,
  telas: [
    { image: `${base}telas/metarh-inicio.webp`, nome: 'Início', texto: 'Pendências, indicadores da empresa e evolução do quadro.' },
    { image: `${base}telas/metarh-gestao-ponto.webp`, nome: 'Gestão do ponto', texto: 'O mês da equipe, com pedidos de ajuste e espelho para assinar.' },
    { image: `${base}telas/metarh-assinaturas.webp`, nome: 'Assinaturas', texto: 'Cada assinatura registra data, hora, IP e o hash do arquivo.' },
    { image: `${base}telas/metarh-portal.webp`, nome: 'Portal do colaborador', texto: 'Documentos, exames, treinamentos e avisos de cada pessoa.' },
    { image: `${base}telas/metarh-relatorios.webp`, nome: 'Relatórios', texto: 'Quadro, turnover, absenteísmo e custo por setor.' },
    { image: `${base}telas/metarh-desligamento.webp`, nome: 'Desligamento', texto: 'Aprovação da diretoria, checklist de saída e prévia da rescisão.' }
  ]
};

export const zhxflow = {
  resumo:
    'Otimizador para Windows 10 e 11. Diagnostica o PC, aplica só os ajustes que você aprovar e compara medições reais de antes e depois.',
  estado: 'Está em pré-lançamento e funciona por convite: é preciso uma key para ativar.',
  feito: 'C#, .NET 10, JavaScript e WebView2',
  baixar: 'https://github.com/Zhanixx/zhxflow/releases',
  repo: 'https://github.com/Zhanixx/zhxflow',
  tela: `${base}telas/zhxflow.webp`
};

// Participação no código dos repositórios, medida em dezembro de 2026.
export const linguagens = [
  { nome: 'TypeScript', parte: 64.1 },
  { nome: 'C#', parte: 14.8 },
  { nome: 'SQL', parte: 6.2 },
  { nome: 'JavaScript', parte: 5.4 },
  { nome: 'Python', parte: 3.8 },
  { nome: 'CSS', parte: 3.0 },
  { nome: 'Kotlin', parte: 1.5 },
  { nome: 'HTML', parte: 1.0 }
];

export const tecnologias = [
  'React', 'Next.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL', '.NET', 'Android', 'Three.js', 'Vercel'
];

export const contatos = [
  { text: 'LinkedIn', link: 'https://www.linkedin.com/in/gustavo-fernandes-357b1227b/', marquee: 'Gustavo Fernandes' },
  { text: 'GitHub', link: 'https://github.com/Zhanixx', marquee: '@Zhanixx' },
  { text: 'Testar o MetaRH', link: metarh.demo, marquee: 'Demonstração sem cadastro' },
  { text: 'Baixar o ZHX Flow', link: zhxflow.baixar, marquee: 'Windows 10 e 11' }
];
