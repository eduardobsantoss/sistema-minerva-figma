<script setup lang="ts">
import { PhCow, PhPiggyBank } from '@phosphor-icons/vue';
import type { Especie } from '../data/fazendasData';

/** Boi e porquinho: o Lucide não tem boi, então os dois vêm do Phosphor para manter o mesmo traço. */
defineProps<{ especie: Especie; size?: 12 | 14 | 16 | 18 | 20 | 24 }>();
</script>

<template>
  <PhCow v-if="especie === 'Bovinos'" :size="size ?? 16" weight="regular" />
  <PhPiggyBank v-else :size="size ?? 16" weight="regular" />
</template>
