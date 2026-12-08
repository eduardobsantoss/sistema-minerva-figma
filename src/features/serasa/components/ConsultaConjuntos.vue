<script setup lang="ts">
import { computed } from 'vue';
import ToggleRow from '@/components/ui/ToggleRow.vue';
import AdminButton from '@/components/ui/AdminButton.vue';
import { CONJUNTO_IDS, GRUPOS_CONJUNTO } from '../data/consultaConjuntos';

const props = defineProps<{ modelValue: string[] }>();
const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>();

const todosMarcados = computed(() => CONJUNTO_IDS.every((id) => props.modelValue.includes(id)));

function marcado(id: string) {
  return props.modelValue.includes(id);
}

function marcadosNoGrupo(ids: string[]) {
  return ids.filter((id) => props.modelValue.includes(id)).length;
}

function alternar(id: string) {
  const next = marcado(id)
    ? props.modelValue.filter((item) => item !== id)
    : [...props.modelValue, id];
  emit('update:modelValue', next);
}

function alternarTodos() {
  emit('update:modelValue', todosMarcados.value ? [] : [...CONJUNTO_IDS]);
}
</script>

<template>
  <div class="flex flex-col" style="gap: 10px">
    <div class="flex items-center justify-between" style="gap: 12px">
      <span style="font-size: 10px; font-weight: var(--weight-bold); letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-muted)">
        Conjuntos
      </span>
      <AdminButton variant="ghost" size="compact" type="button" @click="alternarTodos">
        {{ todosMarcados ? 'Limpar seleção' : 'Selecionar todos' }}
      </AdminButton>
    </div>

    <div class="conjuntos-grid">
      <section
        v-for="grupo in GRUPOS_CONJUNTO"
        :key="grupo.key"
        class="conjunto"
        :class="grupo.span === 4 ? 'span-4' : 'span-2'"
      >
        <div class="conjunto-head">
          <span class="conjunto-title">{{ grupo.label }}</span>
          <span class="conjunto-count">{{ marcadosNoGrupo(grupo.itens.map((item) => item.id)) }} de {{ grupo.itens.length }}</span>
        </div>
        <div
          class="conjunto-itens"
          :style="{ gridTemplateColumns: grupo.columns === 2 ? '1fr 1fr' : '1fr' }"
        >
          <ToggleRow
            v-for="item in grupo.itens"
            :key="item.id"
            :label="item.label"
            :on="marcado(item.id)"
            @toggle="alternar(item.id)"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.conjuntos-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
  align-items: stretch;
}

.span-2 { grid-column: span 2; }
.span-4 { grid-column: span 4; }

.conjunto {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--surface-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  overflow: hidden;
}

.conjunto-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  background: var(--surface-sunken);
  border-bottom: 1px solid var(--border-default);
}

.conjunto-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
  color: var(--text-strong);
}

.conjunto-count {
  font-size: var(--text-xs);
  font-weight: var(--weight-bold);
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.conjunto-itens {
  display: grid;
  gap: 8px;
  padding: 12px;
}

@media (max-width: 960px) {
  .conjuntos-grid {
    grid-template-columns: 1fr 1fr;
  }

  .span-2,
  .span-4 {
    grid-column: span 1;
  }
}
</style>
