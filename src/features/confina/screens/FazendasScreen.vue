<script setup lang="ts">
import { ref, computed } from 'vue';
import { Search, Plus, HeartPulse, Skull, Drumstick, TriangleAlert } from 'lucide-vue-next';
import AdminButton from '@/components/ui/AdminButton.vue';
import Tooltip from '@/components/ui/Tooltip.vue';
import FazendaCard from '../components/FazendaCard.vue';
import EspecieIcon from '../components/EspecieIcon.vue';
import { fazendas, num, type Especie } from '../data/fazendasData';

const q = ref('');
const focus = ref(false);

const filtered = computed(() => {
  const term = q.value.trim().toLowerCase();
  return fazendas.filter((f) => !term || f.nome.toLowerCase().includes(term));
});

type Campo = 'animais' | 'mortos' | 'abatidos' | 'mortosPendentes' | 'abatidosPendentes';

const ESPECIES: Especie[] = ['Bovinos', 'Suínos'];

function total(especie: Especie, campo: Campo) {
  return fazendas.filter((f) => f.especie === especie).reduce((s, f) => s + f[campo], 0);
}

/** Um valor por espécie; `pendentes` só existe em Mortos e Abatidos. */
function valores(campo: 'animais' | 'mortos' | 'abatidos', campoPendentes?: Campo) {
  return ESPECIES.map((especie) => ({
    especie,
    valor: num(total(especie, campo)),
    pendentes: campoPendentes ? total(especie, campoPendentes) : 0,
  }));
}

const kpis = computed(() => [
  {
    label: 'Animais vivos',
    icon: HeartPulse,
    tone: { bg: 'var(--success-light)', fg: 'var(--success-base)' },
    valores: valores('animais'),
  },
  {
    label: 'Animais mortos',
    icon: Skull,
    tone: { bg: 'var(--danger-light)', fg: 'var(--danger-base)' },
    valores: valores('mortos', 'mortosPendentes'),
  },
  {
    label: 'Animais abatidos',
    icon: Drumstick,
    tone: { bg: 'var(--warning-light)', fg: 'var(--warning-base)' },
    valores: valores('abatidos', 'abatidosPendentes'),
  },
]);
</script>

<template>
  <div class="flex flex-col" style="gap: 24px">
    <!-- Barra de pesquisa + ação -->
    <div class="flex items-center" style="gap: 16px">
      <div
        class="relative"
        :style="{
          flex: 1,
          background: 'var(--surface-card)',
          borderRadius: 'var(--radius-xl)',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: focus ? 'var(--gci-base)' : 'var(--border-default)',
          boxShadow: 'var(--shadow-xs)',
          transition: 'border-color var(--duration-base)',
        }"
      >
        <Search
          :size="18"
          style="position: absolute; left: 20px; top: 50%; transform: translateY(-50%); color: var(--neutral-400)"
        />
        <input
          v-model="q"
          @focus="focus = true"
          @blur="focus = false"
          placeholder="Pesquisar por nome da fazenda..."
          style="
            width: 100%;
            height: 56px;
            border: none;
            outline: none;
            background: transparent;
            padding-left: 52px;
            padding-right: 160px;
            font-size: var(--text-base);
            color: var(--text-strong);
            border-radius: var(--radius-xl);
          "
        />
        <button
          style="
            position: absolute;
            right: 8px;
            top: 8px;
            bottom: 8px;
            padding: 0 24px;
            background: var(--action-primary-bg);
            color: var(--action-primary-text);
            border-radius: var(--radius-lg);
            border: none;
            cursor: pointer;
            font-weight: var(--weight-bold);
            font-size: var(--text-xs);
          "
        >
          Pesquisar
        </button>
      </div>
      <AdminButton variant="agro" size="hero" :icon="Plus" icon-badge>Nova Fazenda</AdminButton>
    </div>

    <!-- KPIs -->
    <div class="grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
      <div
        v-for="k in kpis"
        :key="k.label"
        class="flex items-center"
        style="
          gap: 16px;
          background: var(--surface-card);
          border-width: 1px;
          border-style: solid;
          border-color: var(--border-default);
          border-radius: var(--radius-xl);
          padding: 20px;
        "
      >
        <div
          class="flex items-center justify-center"
          :style="{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: k.tone.bg, color: k.tone.fg, flexShrink: 0 }"
        >
          <component :is="k.icon" :size="20" :stroke-width="1.75" />
        </div>
        <div style="flex: 1; min-width: 0">
          <div
            style="font-size: 10px; font-weight: var(--weight-bold); letter-spacing: 0.12em; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px"
          >
            {{ k.label }}
          </div>
          <div class="flex" style="gap: 8px 24px; flex-wrap: wrap">
            <div v-for="v in k.valores" :key="v.especie">
              <div class="flex items-center" style="gap: 6px; font-size: var(--text-xs); color: var(--text-muted)">
                <EspecieIcon :especie="v.especie" :size="16" /> {{ v.especie }}
              </div>
              <div class="flex items-center" style="gap: 0 8px; flex-wrap: wrap">
                <span style="font-size: var(--text-xl); font-weight: var(--weight-bold); color: var(--text-strong); font-variant-numeric: tabular-nums">
                  {{ v.valor }}
                </span>
                <Tooltip v-if="v.pendentes > 0" content="Pendentes">
                  <span
                    class="inline-flex items-center"
                    style="gap: 4px; font-size: var(--text-sm); font-weight: var(--weight-bold); color: var(--status-warning-text); font-variant-numeric: tabular-nums"
                  >
                    <TriangleAlert :size="16" /> {{ num(v.pendentes) }}
                  </span>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Grid de cards -->
    <div class="grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px">
      <FazendaCard v-for="f in filtered" :key="f.id" :fazenda="f" />
    </div>
  </div>
</template>
