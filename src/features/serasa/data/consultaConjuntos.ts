export interface ItemConjunto {
  id: string;
  label: string;
}

export interface GrupoConjunto {
  key: string;
  label: string;
  span: 2 | 4;
  columns: 1 | 2;
  itens: ItemConjunto[];
}

export const GRUPOS_CONJUNTO: GrupoConjunto[] = [
  {
    key: 'cadastro',
    label: 'Cadastro',
    span: 2,
    columns: 1,
    itens: [
      { id: 'basic-info', label: 'Dados cadastrais' },
      { id: 'sintegra', label: 'Sintegra' },
    ],
  },
  {
    key: 'credito',
    label: 'Crédito',
    span: 2,
    columns: 1,
    itens: [
      { id: 'agro-score', label: 'Score Agro' },
      { id: 'credit', label: 'Restrições de crédito' },
    ],
  },
  {
    key: 'judicial',
    label: 'Judicial',
    span: 2,
    columns: 1,
    itens: [
      { id: 'process', label: 'Processos judiciais' },
      { id: 'judicial-recovery', label: 'Recuperação judicial' },
      { id: 'cnj-mandados-prisao', label: 'Mandados de prisão' },
    ],
  },
  {
    key: 'listas',
    label: 'Listas restritivas',
    span: 2,
    columns: 1,
    itens: [
      { id: 'slave-labor', label: 'Trabalho escravo' },
      { id: 'pep', label: 'PEP' },
    ],
  },
  {
    key: 'ibama',
    label: 'IBAMA',
    span: 4,
    columns: 2,
    itens: [
      { id: 'ibama-certificado-regularidade', label: 'Regularidade' },
      { id: 'ibama-certidao-negativa-debitos', label: 'Débitos' },
      { id: 'ibama-certidao-negativa-embargos', label: 'Embargos' },
      { id: 'ibama-autuacoes-ambientais', label: 'Autuações' },
    ],
  },
];

export const CONJUNTO_IDS = GRUPOS_CONJUNTO.flatMap((grupo) => grupo.itens.map((item) => item.id));
