<script setup lang="ts">
import { ref, computed } from 'vue';
import { MapPin, PawPrint, Layers } from 'lucide-vue-next';
import { num, type Fazenda } from '../data/fazendasData';
import EspecieIcon from './EspecieIcon.vue';

const props = defineProps<{ fazenda: Fazenda }>();

const hover = ref(false);

const especieColor = computed(() =>
  props.fazenda.especie === 'Bovinos'
    ? { bg: 'var(--agro-light)', fg: 'var(--agro-base)' }
    : { bg: 'var(--gci-light)', fg: 'var(--gci-base)' },
);

const labelStyle =
  'display: flex; align-items: center; gap: 6px; font-size: 10px; font-weight: var(--weight-bold); letter-spacing: 0.12em; color: var(--text-muted); text-transform: uppercase; margin-bottom: 4px';
</script>

<template>
  <div
    class="flex flex-col"
    :style="{
      background: 'var(--surface-card)',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: hover ? 'var(--agro-base)' : 'var(--border-default)',
      borderRadius: 'var(--radius-xl)',
      padding: '20px',
      gap: '16px',
      boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-xs)',
      transform: hover ? 'translateY(-4px)' : 'translateY(0)',
      transition:
        'transform var(--duration-base) var(--ease-standard), box-shadow var(--duration-base), border-color var(--duration-base)',
    }"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <!-- Espécie -->
    <div>
      <span
        class="inline-flex items-center"
        :style="{
          gap: '6px',
          fontSize: '10px',
          fontWeight: 'var(--weight-bold)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '4px 8px',
          borderRadius: 'var(--radius-sm)',
          background: especieColor.bg,
          color: especieColor.fg,
        }"
      >
        <EspecieIcon :especie="fazenda.especie" :size="14" />
        {{ fazenda.especie }}
      </span>
    </div>

    <!-- Nome + localização -->
    <div>
      <div
        style="
          font-size: var(--text-md);
          font-weight: var(--weight-bold);
          color: var(--text-strong);
          line-height: 1.3;
          letter-spacing: -0.01em;
        "
      >
        {{ fazenda.nome }}
      </div>
      <div
        class="flex items-center"
        style="gap: 6px; margin-top: 4px; font-size: var(--text-xs); color: var(--text-muted)"
      >
        <MapPin :size="12" /> {{ fazenda.localizacao }}
      </div>
    </div>

    <!-- Animais e lotes -->
    <div
      class="grid"
      style="
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        padding: 12px;
        background: var(--surface-sunken);
        border-radius: var(--radius-lg);
      "
    >
      <div>
        <div :style="labelStyle"><PawPrint :size="12" /> Animais</div>
        <div
          style="
            font-size: var(--text-md);
            font-weight: var(--weight-bold);
            color: var(--text-strong);
            font-variant-numeric: tabular-nums;
          "
        >
          {{ num(fazenda.animais) }}
        </div>
      </div>
      <div>
        <div :style="labelStyle"><Layers :size="12" /> Lotes</div>
        <div
          style="
            font-size: var(--text-md);
            font-weight: var(--weight-bold);
            color: var(--text-strong);
            font-variant-numeric: tabular-nums;
          "
        >
          {{ num(fazenda.lotes) }}
        </div>
      </div>
    </div>

    <!-- Outorgado e responsável -->
    <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 12px">
      <div style="min-width: 0">
        <div :style="labelStyle">Outorgado</div>
        <div style="font-size: var(--text-sm); font-weight: var(--weight-semibold); color: var(--text-default)">
          {{ fazenda.outorgado }}
        </div>
      </div>
      <div style="min-width: 0">
        <div :style="labelStyle">Responsável</div>
        <div style="font-size: var(--text-sm); font-weight: var(--weight-semibold); color: var(--text-default)">
          {{ fazenda.responsavel }}
        </div>
      </div>
    </div>
  </div>
</template>
