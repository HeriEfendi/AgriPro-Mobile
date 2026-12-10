<template>
  <VChart class="h-56 w-full" :option="option" autoresize />
</template>

<script setup>
import { VChart } from '@/plugins/echarts';

defineProps({
  option: { type: Object, required: true }
});
</script>
