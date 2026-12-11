export type Especie = 'Bovinos' | 'Suínos';

export interface Fazenda {
  id: string;
  nome: string;
  localizacao: string;
  especie: Especie;
  /** Animais vivos hoje na fazenda. */
  animais: number;
  mortos: number;
  abatidos: number;
  /** Mortos e abatidos ainda pendentes (sem confirmação). */
  mortosPendentes: number;
  abatidosPendentes: number;
  lotes: number;
  outorgado: string;
  responsavel: string;
}

export const fazendas: Fazenda[] = [
  {
    id: 'faz-1',
    nome: 'Fazenda Boi Forte',
    localizacao: 'Campo Grande, MS',
    especie: 'Bovinos',
    animais: 1820,
    mortos: 14,
    abatidos: 640,
    mortosPendentes: 3,
    abatidosPendentes: 40,
    lotes: 6,
    outorgado: 'Confinamento Boi Forte Ltda',
    responsavel: 'Carlos Menezes',
  },
  {
    id: 'faz-2',
    nome: 'Fazenda Santa Helena',
    localizacao: 'Rondonópolis, MT',
    especie: 'Bovinos',
    animais: 2450,
    mortos: 22,
    abatidos: 910,
    mortosPendentes: 5,
    abatidosPendentes: 0,
    lotes: 9,
    outorgado: 'Agropecuária Santa Helena S.A.',
    responsavel: 'Marina Albuquerque',
  },
  {
    id: 'faz-3',
    nome: 'Granja Vale Verde',
    localizacao: 'Rio Verde, GO',
    especie: 'Suínos',
    animais: 5300,
    mortos: 85,
    abatidos: 2100,
    mortosPendentes: 12,
    abatidosPendentes: 150,
    lotes: 12,
    outorgado: 'Suinocultura Vale Verde Ltda',
    responsavel: 'Rafael Tonini',
  },
  {
    id: 'faz-4',
    nome: 'Fazenda Alto Vale',
    localizacao: 'Dourados, MS',
    especie: 'Bovinos',
    animais: 1260,
    mortos: 9,
    abatidos: 480,
    mortosPendentes: 0,
    abatidosPendentes: 25,
    lotes: 4,
    outorgado: 'Confinamento Alto Vale Ltda',
    responsavel: 'Patrícia Duarte',
  },
  {
    id: 'faz-5',
    nome: 'Granja Três Irmãos',
    localizacao: 'Concórdia, SC',
    especie: 'Suínos',
    animais: 4150,
    mortos: 61,
    abatidos: 1750,
    mortosPendentes: 9,
    abatidosPendentes: 0,
    lotes: 10,
    outorgado: 'Três Irmãos Agroindustrial Ltda',
    responsavel: 'Fernando Zanella',
  },
  {
    id: 'faz-6',
    nome: 'Fazenda Ceres Pecuária',
    localizacao: 'Barretos, SP',
    especie: 'Bovinos',
    animais: 3080,
    mortos: 31,
    abatidos: 1230,
    mortosPendentes: 4,
    abatidosPendentes: 60,
    lotes: 11,
    outorgado: 'Ceres Confina Ltda',
    responsavel: 'Juliana Prado',
  },
];

export function num(n: number): string {
  return new Intl.NumberFormat('pt-BR').format(n);
}
