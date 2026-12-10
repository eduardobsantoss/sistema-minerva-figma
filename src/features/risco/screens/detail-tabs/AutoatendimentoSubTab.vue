<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { Zap, MoreVertical, Percent } from 'lucide-vue-next';
import {
  type ParametrizacaoAutoatendimento,
  type VeiculoOperacao,
} from '../../data/riscoData';
import { rememberVeiculosMeta } from '../../data/vinculosStore';
import { FieldLabel, EmptyState, PctInput, ToggleRow } from './shared';
import TablePagination from '@/components/ui/TablePagination.vue';
import { useTablePagination } from '@/composables/useTablePagination';
import AdminButton from '@/components/ui/AdminButton.vue';
import AdminModal from '@/components/ui/AdminModal.vue';
import { useToast } from '@/composables/useToast';

interface Props {
  data: ParametrizacaoAutoatendimento;
  grupoId: string;
}

interface SavedScalars {
  limiteOperacoesAutomaticas: number;
  taxaFee: number;
  taxaRisco: number;
  operaComSeguroPrestamista: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits<{ save: [data: ParametrizacaoAutoatendimento] }>();
const toast = useToast();

function scalarsOf(data: ParametrizacaoAutoatendimento): SavedScalars {
  return {
    limiteOperacoesAutomaticas: data.limiteOperacoesAutomaticas,
    taxaFee: data.taxaFee,
    taxaRisco: data.taxaRisco,
    operaComSeguroPrestamista: Boolean(data.operaComSeguroPrestamista),
  };
}

const form = reactive<ParametrizacaoAutoatendimento>({
  ...scalarsOf(props.data),
  veiculosOperacao: props.data.veiculosOperacao.map((v) => ({ ...v })),
});

const saved = reactive<SavedScalars>(scalarsOf(props.data));

const feeDirty = computed(
  () => form.taxaFee !== saved.taxaFee || form.operaComSeguroPrestamista !== saved.operaComSeguroPrestamista,
);

const riscoDirty = computed(
  () => form.taxaRisco !== saved.taxaRisco || form.limiteOperacoesAutomaticas !== saved.limiteOperacoesAutomaticas,
);

function syncFromProps(data: ParametrizacaoAutoatendimento, replaceAll: boolean) {
  const next = scalarsOf(data);
  const feeClean = replaceAll || (form.taxaFee === saved.taxaFee && form.operaComSeguroPrestamista === saved.operaComSeguroPrestamista);
  const riscoClean = replaceAll || (form.taxaRisco === saved.taxaRisco && form.limiteOperacoesAutomaticas === saved.limiteOperacoesAutomaticas);
  if (feeClean) {
    form.taxaFee = next.taxaFee;
    form.operaComSeguroPrestamista = next.operaComSeguroPrestamista;
    saved.taxaFee = next.taxaFee;
    saved.operaComSeguroPrestamista = next.operaComSeguroPrestamista;
  }
  if (riscoClean) {
    form.taxaRisco = next.taxaRisco;
    form.limiteOperacoesAutomaticas = next.limiteOperacoesAutomaticas;
    saved.taxaRisco = next.taxaRisco;
    saved.limiteOperacoesAutomaticas = next.limiteOperacoesAutomaticas;
  }
  form.veiculosOperacao = data.veiculosOperacao.map((v) => ({ ...v }));
}

watch(() => props.data, (data) => syncFromProps(data, false), { deep: true });
watch(() => props.grupoId, () => syncFromProps(props.data, true));

const TABLE_GRID = '1fr 1.4fr 110px 44px';

const { page, pageSize, total, pageItems, setPage, setPageSize } = useTablePagination(
  () => form.veiculosOperacao,
  { defaultPageSize: 5 },
);

const menuOpenId = ref<string | null>(null);
const editandoTaxa = ref<VeiculoOperacao | null>(null);
const taxaDraft = ref('');

function formatPct(value: number): string {
  return `${value.toFixed(2).replace('.', ',')}%`;
}

function parsePct(value: string): number {
  return Number(value.replace('%', '').replace(',', '.')) || 0;
}

function handleMoneyInput(e: Event) {
  const target = e.target as HTMLInputElement;
  form.limiteOperacoesAutomaticas = Number(target.value.replace(/[^\d,.-]/g, '').replace(',', '.')) || 0;
}

function commit(partial: Partial<SavedScalars>, message?: string) {
  Object.assign(saved, partial);
  rememberVeiculosMeta(props.grupoId, form.veiculosOperacao);
  emit('save', {
    limiteOperacoesAutomaticas: saved.limiteOperacoesAutomaticas,
    taxaFee: saved.taxaFee,
    taxaRisco: saved.taxaRisco,
    operaComSeguroPrestamista: saved.operaComSeguroPrestamista,
    veiculosOperacao: form.veiculosOperacao.map((v) => ({ ...v })),
  });
  if (message) toast.success(message);
}

function saveFee() {
  if (!feeDirty.value) return;
  commit(
    { taxaFee: form.taxaFee, operaComSeguroPrestamista: form.operaComSeguroPrestamista },
    'Taxa fee e seguro prestamista salvos.',
  );
}

function saveRisco() {
  if (!riscoDirty.value) return;
  commit(
    { taxaRisco: form.taxaRisco, limiteOperacoesAutomaticas: form.limiteOperacoesAutomaticas },
    'Taxa de risco e limite salvos.',
  );
}

function setPreferencial(id: string) {
  form.veiculosOperacao = form.veiculosOperacao.map((v) => ({
    ...v,
    preferencial: v.id === id ? !v.preferencial : false,
  }));
  commit({});
}

function openAlterarTaxa(v: VeiculoOperacao) {
  menuOpenId.value = null;
  editandoTaxa.value = v;
  taxaDraft.value = formatPct(v.taxaCessaoPadrao);
}

function confirmarTaxa() {
  if (!editandoTaxa.value) return;
  const id = editandoTaxa.value.id;
  const taxa = parsePct(taxaDraft.value);
  form.veiculosOperacao = form.veiculosOperacao.map((v) =>
    v.id === id ? { ...v, taxaCessaoPadrao: taxa } : v,
  );
  editandoTaxa.value = null;
  commit({}, 'Taxa de cessão atualizada.');
}

function handleClickOutside(e: MouseEvent) {
  const el = e.target as HTMLElement | null;
  if (el?.closest?.('[data-veiculo-menu]')) return;
  menuOpenId.value = null;
}

onMounted(() => document.addEventListener('mousedown', handleClickOutside));
onUnmounted(() => document.removeEventListener('mousedown', handleClickOutside));

const emptyHint = computed(() =>
  'Vincule veículos ao grupo pela ação “Vincular a um veículo” para listá-los aqui.',
);
</script>

<template>
  <div class="auto-panel">
    <div class="param-block">
      <div class="param-row">
        <PctInput label="Taxa fee padrão" :value="form.taxaFee" @change="form.taxaFee = $event" />
        <ToggleRow
          compact
          label="Opera com seguro prestamista"
          :on="form.operaComSeguroPrestamista"
          @toggle="form.operaComSeguroPrestamista = !form.operaComSeguroPrestamista"
        />
        <AdminButton
          class="param-save"
          :disabled="!feeDirty"
          aria-label="Salvar taxa fee e seguro prestamista"
          @click="saveFee"
        >
          Salvar
        </AdminButton>
      </div>

      <div class="param-row">
        <PctInput label="Taxa de risco padrão" :value="form.taxaRisco" @change="form.taxaRisco = $event" />
        <div>
          <FieldLabel>Limite p/ operações automáticas</FieldLabel>
          <input
            type="text"
            :value="form.limiteOperacoesAutomaticas.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })"
            class="money-input"
            @input="handleMoneyInput"
          />
        </div>
        <AdminButton
          class="param-save"
          :disabled="!riscoDirty"
          aria-label="Salvar taxa de risco e limite"
          @click="saveRisco"
        >
          Salvar
        </AdminButton>
      </div>
    </div>

    <div class="vehicles">
      <div class="vehicles-title">Veículos de Operação Preferencial</div>
      <EmptyState
        v-if="form.veiculosOperacao.length === 0"
        :icon="Zap"
        title="Nenhum veículo vinculado"
        :hint="emptyHint"
      />
      <div v-else class="vehicles-table">
        <div
          class="grid items-center autoatendimento-table-row autoatendimento-table-header"
          :style="{ gridTemplateColumns: TABLE_GRID }"
        >
          <div class="col-num">Taxa cessão</div>
          <div class="col-veiculo">Veículo</div>
          <div class="col-preferencial">Preferencial</div>
          <div />
        </div>
        <div
          v-for="v in pageItems"
          :key="v.id"
          class="grid items-center autoatendimento-table-row"
          :style="{ gridTemplateColumns: TABLE_GRID }"
        >
          <div class="col-num">{{ formatPct(v.taxaCessaoPadrao) }}</div>
          <div class="col-veiculo">{{ v.veiculo }}</div>
          <div class="col-preferencial">
            <button
              type="button"
              role="switch"
              :aria-checked="v.preferencial"
              :aria-label="`Marcar ${v.veiculo} como preferencial`"
              class="preferencial-toggle"
              :class="{ 'preferencial-toggle--on': v.preferencial }"
              @click="setPreferencial(v.id)"
            >
              <span class="preferencial-toggle__knob" />
            </button>
          </div>
          <div class="flex justify-end" style="position: relative" data-veiculo-menu>
            <button
              aria-label="Ações do veículo"
              class="flex items-center justify-center veiculo-menu-btn"
              @click.stop="menuOpenId = menuOpenId === v.id ? null : v.id"
            >
              <MoreVertical :size="15" />
            </button>
            <div v-if="menuOpenId === v.id" class="veiculo-menu">
              <button type="button" class="flex items-center veiculo-action-item" @click="openAlterarTaxa(v)">
                <Percent :size="15" style="color: var(--text-muted)" />
                Alterar Taxa de Cessão
              </button>
            </div>
          </div>
        </div>
        <TablePagination
          sunken
          compact
          :total="total"
          :page="page"
          :page-size="pageSize"
          :page-size-options="[5, 10, 25]"
          @update:page="setPage"
          @update:page-size="setPageSize"
        />
      </div>
    </div>
  </div>

  <AdminModal v-if="editandoTaxa" :width="440" eyebrow="Risco" title="Alterar Taxa de Cessão" :subtitle="editandoTaxa.veiculo" @close="editandoTaxa = null">
    <div>
      <FieldLabel>Taxa de cessão padrão</FieldLabel>
      <input
        v-model="taxaDraft"
        placeholder="0,00%"
        class="money-input"
      />
    </div>

    <template #footer>
      <AdminButton variant="secondary" size="large" @click="editandoTaxa = null">Cancelar</AdminButton>
      <AdminButton variant="primary" size="large" @click="confirmarTaxa">Confirmar</AdminButton>
    </template>
  </AdminModal>
</template>

<style scoped>
.auto-panel {
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  background: var(--surface-card);
  padding: 22px;
}

.param-block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.param-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) auto;
  column-gap: 16px;
  align-items: end;
}

.param-save {
  margin-bottom: 0;
}

.money-input {
  width: 100%;
  height: 40px;
  padding: 0 14px;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  outline: none;
  font-size: var(--text-sm);
  color: var(--text-strong);
  font-variant-numeric: tabular-nums;
}

.vehicles {
  margin-top: 20px;
  border-top: 1px solid var(--border-default);
  padding-top: 16px;
}

.vehicles-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
  color: var(--text-strong);
  margin-bottom: 12px;
}

.vehicles-table {
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: visible;
}

.autoatendimento-table-row {
  width: 100%;
  column-gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--border-default);
  font-size: var(--text-sm);
}

.autoatendimento-table-header {
  border-top: none;
  background: var(--surface-sunken);
  font-size: 10px;
  font-weight: var(--weight-bold);
  letter-spacing: 0.08em;
  color: var(--text-muted);
  text-transform: uppercase;
}

.col-num {
  text-align: left;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.col-veiculo {
  font-weight: var(--weight-semibold);
  color: var(--text-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.autoatendimento-table-header .col-veiculo {
  font-weight: var(--weight-bold);
  color: var(--text-muted);
}

.col-preferencial {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  white-space: nowrap;
}

.preferencial-toggle {
  position: relative;
  width: 34px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 9999px;
  background: var(--border-strong);
  cursor: pointer;
  transition: background var(--duration-base);
  flex-shrink: 0;
}

.preferencial-toggle--on {
  background: var(--success-base);
}

.preferencial-toggle__knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  background: var(--surface-card);
  transition: left var(--duration-base);
  box-shadow: var(--shadow-xs);
}

.preferencial-toggle--on .preferencial-toggle__knob {
  left: 16px;
}

.veiculo-menu-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  background: var(--surface-card);
  cursor: pointer;
  color: var(--text-muted);
}

.veiculo-menu {
  position: absolute;
  top: 32px;
  right: 0;
  z-index: var(--z-popover);
  min-width: 200px;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: 6px;
  display: flex;
  flex-direction: column;
}

.veiculo-action-item {
  gap: 10px;
  padding: 10px 12px;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-md);
  text-align: left;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-default);
  width: 100%;
}

.veiculo-action-item:hover {
  background: var(--surface-sunken);
}
</style>
