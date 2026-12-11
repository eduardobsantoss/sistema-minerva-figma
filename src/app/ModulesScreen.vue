<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Sidebar from '@/components/layout/Sidebar.vue';
import Topbar from '@/components/layout/Topbar.vue';
import DashboardView from './DashboardView.vue';
import Placeholder from './Placeholder.vue';
import { FidcScreen, FidcSimuladorScreen, FidcRelatoriosScreen } from '@/features/fidc';
import { CraScreen, CraSimuladorScreen, CraRelatoriosScreen } from '@/features/cra';
import { SemiestruturadasScreen } from '@/features/semiestruturadas';
import { FazendasScreen } from '@/features/confina';
import {
  CobrancaScreen,
  TitulosHubScreen,
  NotificacoesCessaoHubScreen,
  CobrancaDashboardScreen,
  ResultadoNotificacoesScreen,
  CobrancaRelatoriosScreen,
  HistoricoNotificacoesScreen,
  CobrancaPreventivaScreen,
} from '@/features/cobranca';
import {
  SolicitacaoScreen,
  FundoPadraoScreen,
  RelatorioPedidosScreen,
  TaxasVeiculosScreen,
  ValidacoesConfigScreen,
  DesembolsoClienteScreen,
} from '@/features/solicitacao-operacao';
// import { PassivoScreen } from '@/features/passivo';
import { PassivoNovoScreen } from '@/features/passivo-novo';
import { AtivosScreen, AtivosRelatoriosScreen } from '@/features/ativos';
import { ConfiguracoesScreen } from '@/features/configuracoes';

import {
  RatingsScreen,
  AgrupamentosScreen,
  GruposScreen,
  RelatoriosScreen,
  RiscoDashboardScreen,
} from '@/features/risco';
import { SerasaScreen } from '@/features/serasa';
import { MonitoramentoScreen, MonitoramentoEstoqueScreen } from '@/features/monitoramento';
import { GruposCadastroScreen } from '@/features/grupos-empresariais';
import {
  SentinelaVisaoGeralScreen,
  SentinelaCreditoScreen,
  SentinelaCedenteScreen,
  SentinelaSacadoScreen,
  SentinelaRelatoriosScreen,
  // SentinelaContraparteScreen,
  // SentinelaLoteScreen,
} from '@/features/sentinela';
import { GerencialScreen, PosDesembolsoScreen, ParametrizacaoScreen, GerencialRelatoriosScreen } from '@/features/gerencial';

type View =
  | 'dashboard'
  | 'admin'
  | 'admin-grupos'
  | 'admin-participantes'
  | 'admin-pracas'
  | 'admin-avisos'
  | 'admin-nps'
  | 'solicitacoes'
  | 'solicitacoes-fundo-padrao'
  | 'solicitacoes-relatorios'
  | 'solicitacoes-taxas-veiculos'
  | 'solicitacoes-validacoes'
  | 'solicitacoes-desembolso-cliente'
  | 'ativos'
  | 'ativos-relatorios'
  | 'fidcs'
  | 'fidcs-simulador'
  | 'fidcs-relatorios'
  | 'cras'
  | 'cras-simulador'
  | 'cras-relatorios'
  | 'semiestruturadas'
  | 'cobranca'
  | 'cobranca-titulos'
  | 'cobranca-notif-cessao'
  | 'cobranca-dashboard'
  | 'cobranca-notif'
  | 'cobranca-resultado-notif'
  | 'cobranca-historico-notif'
  | 'cobranca-preventiva'
  | 'cobranca-rel'
  | 'risco-dashboard'
  | 'risco-grupos'
  | 'risco-ratings'
  | 'risco-taxa-operacao'
  | 'risco-agrupamentos'
  | 'risco-rel'
  | 'risco-serasa'
  | 'sentinela-carteira'
  | 'grupos-cadastro'
  | 'monitoramento'
  | 'monitoramento-estoque'
  | 'sentinela'
  | 'sentinela-credito'
  | 'sentinela-cedente'
  | 'sentinela-sacado'
  | 'sentinela-relatorios'
  | 'sentinela-contraparte'
  | 'sentinela-lote'
  | 'gerencial'
  | 'gerencial-pos'
  | 'gerencial-veiculos'
  | 'gerencial-relatorios'
  | 'passivo'
  | 'passivo-novo'
  | 'confina'
  | 'confina-cotacoes'
  | 'confina-relatorios'
  | 'colab'
  | 'rel'
  | 'conf';

const titleMap: Record<View, string> = {
  dashboard: 'Bem-vindo(a) ao Minerva Gestão',
  admin: 'Usuários',
  'admin-grupos': 'Grupos',
  'admin-participantes': 'Participantes',
  'admin-pracas': 'Praças Bancárias',
  'admin-avisos': 'Avisos',
  'admin-nps': 'NPS',
  solicitacoes: 'Solicitação de Operação',
  'solicitacoes-fundo-padrao': 'Fundo Padrão',
  'solicitacoes-relatorios': 'Relatórios de Solicitações',
  'solicitacoes-taxas-veiculos': 'Taxas dos Veículos',
  'solicitacoes-validacoes': 'Validações',
  'solicitacoes-desembolso-cliente': 'Desembolso do Cliente',
  ativos: 'Ativos',
  'ativos-relatorios': 'Relatórios',
  fidcs: "Gestão de FIDC's",
  'fidcs-simulador': 'Simulador',
  'fidcs-relatorios': 'Relatórios',
  cras: "Gestão de CRA's",
  'cras-simulador': 'Simulador',
  'cras-relatorios': 'Relatórios',
  semiestruturadas: 'Gestão de Semiestruturadas',
  cobranca: 'Cobrança',
  'cobranca-titulos': 'Títulos',
  'cobranca-notif-cessao': 'Notificações de Cessão',
  'cobranca-dashboard': 'Dashboard de Cobrança',
  'cobranca-notif': 'Notificação de Régua de Cobrança',
  'cobranca-resultado-notif': 'Resultado de Notificações',
  'cobranca-historico-notif': 'Histórico de Notificações',
  'cobranca-preventiva': 'Cobrança Preventiva',
  'cobranca-rel': 'Relatórios de Cobrança',
  'risco-dashboard': 'Risco',
  'risco-grupos': 'Grupos Empresariais',
  'risco-ratings': 'Cadastro de Rating',
  'risco-taxa-operacao': 'Taxa de Operação',
  'risco-agrupamentos': 'Agrupamentos de Limite',
  'risco-rel': 'Relatórios de Risco',
  'risco-serasa': 'Consultas',
  'sentinela-carteira': 'Aquisição de Carteira',
  'grupos-cadastro': 'Grupos Empresariais',
  monitoramento: 'Monitoramento Pós Desembolso',
  'monitoramento-estoque': 'Monitoramento de Estoque',
  sentinela: 'Sentinela',
  'sentinela-credito': 'Monitoramento de Crédito',
  'sentinela-cedente': 'Cedente',
  'sentinela-sacado': 'Sacado',
  'sentinela-relatorios': 'Relatórios',
  'sentinela-contraparte': 'Cedente/Sacado',
  'sentinela-lote': 'Consulta em lote',
  gerencial: 'Gerencial',
  'gerencial-pos': 'Monitoramento pós desembolso',
  'gerencial-veiculos': 'Parametrização de veículos',
  'gerencial-relatorios': 'Relatórios',
  passivo: 'Passivo',
  'passivo-novo': 'Passivo',
  confina: 'Fazendas',
  'confina-cotacoes': 'Cotações',
  'confina-relatorios': 'Relatórios',
  colab: 'Colaboradores',
  rel: 'Relatórios',
  conf: 'Configurações',
};

const VALID_VIEWS = new Set<View>([
  'dashboard', 'admin', 'admin-grupos', 'admin-participantes', 'admin-pracas', 'admin-avisos', 'admin-nps',
  'solicitacoes', 'solicitacoes-fundo-padrao', 'solicitacoes-relatorios', 'solicitacoes-taxas-veiculos', 'solicitacoes-validacoes', 'solicitacoes-desembolso-cliente',
  'ativos', 'ativos-relatorios',
  'fidcs', 'fidcs-simulador', 'fidcs-relatorios',
  'cras', 'cras-simulador', 'cras-relatorios',
  'semiestruturadas',
  'cobranca', 'cobranca-titulos', 'cobranca-notif-cessao', 'cobranca-dashboard', 'cobranca-notif', 'cobranca-resultado-notif', 'cobranca-historico-notif', 'cobranca-preventiva', 'cobranca-rel',
  'risco-dashboard', 'risco-grupos', 'risco-ratings', 'risco-taxa-operacao', 'risco-agrupamentos', 'risco-serasa', 'risco-rel',
  'grupos-cadastro',
  'monitoramento', 'monitoramento-estoque',
  'sentinela', 'sentinela-credito', 'sentinela-cedente', 'sentinela-sacado', 'sentinela-carteira', 'sentinela-relatorios', 'sentinela-contraparte', 'sentinela-lote',
  'gerencial', 'gerencial-pos', 'gerencial-veiculos', 'gerencial-relatorios',
  'passivo', 'passivo-novo', 'confina', 'confina-cotacoes', 'confina-relatorios', 'colab', 'rel', 'conf',
]);

function normalizeView(key: string | null): View {
  if (key === 'passivo-novo') return 'passivo';
  if (key === 'carteira') return 'sentinela-carteira';
  return VALID_VIEWS.has(key as View) ? (key as View) : 'dashboard';
}

function getViewFromUrl(): View {
  return normalizeView(new URLSearchParams(window.location.search).get('view'));
}

const LAPTOP_BREAKPOINT = 1366;

const view = ref<View>(getViewFromUrl());
const titulosTab = ref<'titulos' | 'aptos'>('titulos');
const titulosHubKey = ref(0);
const collapsed = ref(window.innerWidth <= LAPTOP_BREAKPOINT);
const openMenu = ref<string | null>((() => {
  const v = new URLSearchParams(window.location.search).get('view') ?? '';
  if (v.startsWith('admin')) return 'admin';
  if (v.startsWith('cobranca')) return 'cobranca';
  if (v.startsWith('risco')) return 'risco';
  if (v.startsWith('solicitacoes')) return 'solicitacoes';
  if (v.startsWith('cras')) return 'cras';
  if (v.startsWith('confina')) return 'confina';
  if (v.startsWith('fidcs')) return 'fidcs';
  if (v.startsWith('semiestruturadas')) return 'semiestruturadas';
  if (v.startsWith('ativos')) return 'ativos';
  if (v.startsWith('sentinela')) return 'sentinela';
  if (v.startsWith('monitoramento')) return 'monitoramento';
  if (v.startsWith('gerencial')) return 'gerencial';
  return null;
})());
const userToggledSidebar = ref(false);

function handlePopstate() {
  view.value = normalizeView(new URLSearchParams(window.location.search).get('view'));
}

function handleResize() {
  if (userToggledSidebar.value) return;
  collapsed.value = window.innerWidth <= LAPTOP_BREAKPOINT;
}

onMounted(() => {
  window.addEventListener('popstate', handlePopstate);
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('popstate', handlePopstate);
  window.removeEventListener('resize', handleResize);
});

function handleNavigate(key: string) {
  if (key === 'cobranca-titulos' && view.value !== 'cobranca-titulos') {
    titulosTab.value = 'titulos';
    titulosHubKey.value += 1;
  }
  view.value = normalizeView(key);
}

function onToggleMenu(key: string) {
  openMenu.value = openMenu.value === key ? null : key;
}

function handleToggleSidebar() {
  userToggledSidebar.value = true;
  collapsed.value = !collapsed.value;
}

function handleModuleClick(title: string) {
  if (title === 'Admin') {
    view.value = 'admin';
    openMenu.value = 'admin';
  } else if (title === 'Solicitação de Operação') {
    view.value = 'solicitacoes';
    openMenu.value = 'solicitacoes';
  } else if (title === 'Ativos') {
    view.value = 'ativos';
    openMenu.value = 'ativos';
  } else if (title === "FIDC's") {
    view.value = 'fidcs';
    openMenu.value = 'fidcs';
  } else if (title === "CRA's") {
    view.value = 'cras';
    openMenu.value = 'cras';
  } else if (title === 'Semiestruturadas') {
    view.value = 'semiestruturadas';
    openMenu.value = 'semiestruturadas';
  } else if (title === 'Cobrança') {
    view.value = 'cobranca-dashboard';
    openMenu.value = 'cobranca';
  } else if (title === 'Risco') {
    view.value = 'risco-dashboard';
    openMenu.value = 'risco';
  } else if (title === 'Grupos Empresariais') {
    view.value = 'grupos-cadastro';
  } else if (title === 'Passivo') {
    view.value = 'passivo';
  } else if (title === 'Sentinela') {
    view.value = 'sentinela';
    openMenu.value = 'sentinela';
  } else if (title === 'Confina') {
    view.value = 'confina';
    openMenu.value = 'confina';
  } else if (title === 'Gerencial') {
    view.value = 'gerencial';
    openMenu.value = 'gerencial';
  }
}
</script>

<template>
  <div
    class="flex w-full"
    style="height: 100vh; overflow: hidden; background: var(--surface-page)"
  >
    <Sidebar
      :active="view"
      :collapsed="collapsed"
      :open-menu="openMenu"
      @navigate="handleNavigate"
      @toggle="handleToggleSidebar"
      @toggle-menu="onToggleMenu"
    />

    <div class="flex flex-col" style="flex: 1; min-width: 0; min-height: 0">
      <Topbar :title="titleMap[view]" />

      <main class="overflow-auto" style="flex: 1; padding: var(--main-padding)">
        <div style="max-width: 1456px; margin: 0 auto">
          <DashboardView v-if="view === 'dashboard'" @module-click="handleModuleClick" />
          <SolicitacaoScreen v-else-if="view === 'solicitacoes'" />
          <FundoPadraoScreen v-else-if="view === 'solicitacoes-fundo-padrao'" />
          <RelatorioPedidosScreen v-else-if="view === 'solicitacoes-relatorios'" />
          <TaxasVeiculosScreen v-else-if="view === 'solicitacoes-taxas-veiculos'" />
          <ValidacoesConfigScreen v-else-if="view === 'solicitacoes-validacoes'" />
          <DesembolsoClienteScreen v-else-if="view === 'solicitacoes-desembolso-cliente'" />
          <AtivosScreen v-else-if="view === 'ativos'" />
          <AtivosRelatoriosScreen v-else-if="view === 'ativos-relatorios'" />
          <FidcScreen v-else-if="view === 'fidcs'" />
          <FidcSimuladorScreen v-else-if="view === 'fidcs-simulador'" />
          <FidcRelatoriosScreen v-else-if="view === 'fidcs-relatorios'" />
          <CraScreen v-else-if="view === 'cras'" />
          <CraSimuladorScreen v-else-if="view === 'cras-simulador'" />
          <CraRelatoriosScreen v-else-if="view === 'cras-relatorios'" />
          <SemiestruturadasScreen v-else-if="view === 'semiestruturadas'" />
          <TitulosHubScreen
            v-else-if="view === 'cobranca-titulos'"
            :key="titulosHubKey"
            :initial-tab="titulosTab"
          />
          <NotificacoesCessaoHubScreen v-else-if="view === 'cobranca-notif-cessao'" />
          <CobrancaDashboardScreen
            v-else-if="view === 'cobranca-dashboard'"
            @navigate="handleNavigate"
          />
          <CobrancaScreen v-else-if="view === 'cobranca-notif'" />
          <ResultadoNotificacoesScreen v-else-if="view === 'cobranca-resultado-notif'" />
          <HistoricoNotificacoesScreen v-else-if="view === 'cobranca-historico-notif'" />
          <CobrancaPreventivaScreen v-else-if="view === 'cobranca-preventiva'" />
          <CobrancaRelatoriosScreen v-else-if="view === 'cobranca-rel'" />
          <RatingsScreen v-else-if="view === 'risco-ratings'" />
          <AgrupamentosScreen v-else-if="view === 'risco-agrupamentos'" />
          <GruposScreen v-else-if="view === 'risco-grupos'" @navigate="handleNavigate" />
          <GruposCadastroScreen v-else-if="view === 'grupos-cadastro'" />
          <RelatoriosScreen v-else-if="view === 'risco-rel'" />
          <RiscoDashboardScreen v-else-if="view === 'risco-dashboard'" @navigate="handleNavigate" />
          <SerasaScreen v-else-if="view === 'risco-serasa'" eyebrow="Risco" title="Consultas" />
          <SerasaScreen v-else-if="view === 'sentinela-carteira'" eyebrow="Sentinela" title="Aquisição de Carteira" permite-lote />
          <MonitoramentoScreen v-else-if="view === 'monitoramento'" />
          <MonitoramentoEstoqueScreen v-else-if="view === 'monitoramento-estoque'" />
          <SentinelaVisaoGeralScreen v-else-if="view === 'sentinela'" @navigate="handleNavigate" />
          <SentinelaCreditoScreen v-else-if="view === 'sentinela-credito'" @navigate="handleNavigate" />
          <SentinelaCedenteScreen v-else-if="view === 'sentinela-cedente'" @navigate="handleNavigate" />
          <SentinelaSacadoScreen v-else-if="view === 'sentinela-sacado'" @navigate="handleNavigate" />
          <SentinelaRelatoriosScreen v-else-if="view === 'sentinela-relatorios'" />
          <!-- Cedente/Sacado unificado comentado: separado em Cedente e Sacado.
          <SentinelaContraparteScreen v-else-if="view === 'sentinela-contraparte'" @navigate="handleNavigate" />
          -->
          <!-- Consulta em lote comentada: a subida de lista ficou em Risco > Consultas.
          <SentinelaLoteScreen v-else-if="view === 'sentinela-lote'" @navigate="handleNavigate" />
          -->
          <GerencialScreen v-else-if="view === 'gerencial'" />
          <PosDesembolsoScreen v-else-if="view === 'gerencial-pos'" />
          <ParametrizacaoScreen v-else-if="view === 'gerencial-veiculos'" />
          <GerencialRelatoriosScreen v-else-if="view === 'gerencial-relatorios'" />
          <PassivoNovoScreen v-else-if="view === 'passivo'" />
          <!-- Passivo (antigo) — mantido para reaproveitar componentes
          <PassivoScreen v-else-if="view === 'passivo-antigo'" />
          -->
          <FazendasScreen v-else-if="view === 'confina'" />
          <ConfiguracoesScreen v-else-if="view === 'conf'" />
          <Placeholder v-else :name="titleMap[view]" />
        </div>
      </main>
    </div>
  </div>
</template>
