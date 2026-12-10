<template>
  <div class="w-full">
    <EChartView v-if="samples.length" :option="chartOption" />
    <div v-else class="h-56 flex items-center justify-center text-xs text-slate-400">
      Belum ada data sampling untuk ditampilkan.
    </div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue';
import { CHART_COLORS, createAreaGradient, getModernTooltip } from '@/utils/chartThemes';

const EChartView = defineAsyncComponent(() => import('./EChartView.vue'));

const props = defineProps({
  samples: { type: Array, default: () => [] }
});

const chartOption = computed(() => {
  const samples = [...props.samples].sort((a, b) =>
    String(a.sample_date || '').localeCompare(String(b.sample_date || ''))
  );
  return {
    animationDuration: 500,
    color: [CHART_COLORS.emerald],
    tooltip: getModernTooltip(),
    grid: { top: 26, left: 42, right: 18, bottom: 28, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: samples.map(sample => sample.sample_date || `Minggu ${sample.week || 1}`),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', fontSize: 9, hideOverlap: true }
    },
    yAxis: {
      type: 'value',
      name: 'ABW (g)',
      nameTextStyle: { color: '#64748b', fontSize: 10 },
      axisLabel: { color: '#94a3b8', fontSize: 9 },
      splitLine: { lineStyle: { color: '#f1f5f9' } }
    },
    series: [{
      name: 'Berat Rata-Rata ABW (gram)',
      type: 'line',
      smooth: 0.35,
      showSymbol: true,
      symbol: 'circle',
      symbolSize: 7,
      lineStyle: { width: 3, color: CHART_COLORS.emerald },
      itemStyle: { color: CHART_COLORS.emerald, borderColor: '#fff', borderWidth: 2 },
      areaStyle: { color: createAreaGradient(CHART_COLORS.emerald, 0.35, 0.02) },
      data: samples.map(sample => sample.abw_gram ?? sample.abwGram)
    }]
  };
});
</script>
