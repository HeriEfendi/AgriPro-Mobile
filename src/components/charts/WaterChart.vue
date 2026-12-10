<template>
  <div class="w-full">
    <EChartView v-if="orderedLogs.length" :option="chartOption" />
    <div v-else class="h-56 flex items-center justify-center text-xs text-slate-400">
      Belum ada data kualitas air untuk ditampilkan.
    </div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue';
import { CHART_COLORS, createAreaGradient, getModernTooltip } from '@/utils/chartThemes';

const EChartView = defineAsyncComponent(() => import('./EChartView.vue'));

const props = defineProps({
  logs: { type: Array, default: () => [] }
});

const orderedLogs = computed(() => [...props.logs].sort((a, b) =>
  new Date(a.timestamp || a.date).getTime() - new Date(b.timestamp || b.date).getTime()
));

const chartOption = computed(() => {
  const logs = orderedLogs.value;
  return {
    animationDuration: 500,
    color: [CHART_COLORS.blue, CHART_COLORS.amber, CHART_COLORS.emerald],
    tooltip: getModernTooltip(),
    legend: {
      top: 4,
      itemWidth: 10,
      itemHeight: 7,
      textStyle: { color: '#64748b', fontSize: 10 }
    },
    grid: { top: 38, left: 38, right: 58, bottom: 24, containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: logs.map(log => {
        const date = new Date(log.timestamp || log.date);
        return Number.isNaN(date.getTime()) ? '—' : `${date.getDate()}/${date.getMonth() + 1}`;
      }),
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', fontSize: 9, hideOverlap: true }
    },
    yAxis: [
      { type: 'value', name: 'pH', min: 0, max: 14, nameTextStyle: { color: CHART_COLORS.blue, fontSize: 9 }, axisLabel: { color: '#94a3b8', fontSize: 9 }, splitLine: { lineStyle: { color: '#f1f5f9' } } },
      { type: 'value', name: '°C', position: 'right', min: 0, max: 50, nameTextStyle: { color: CHART_COLORS.amber, fontSize: 9 }, axisLabel: { color: '#94a3b8', fontSize: 9 }, splitLine: { show: false } },
      { type: 'value', name: 'DO', position: 'right', offset: 34, min: 0, max: 15, nameTextStyle: { color: CHART_COLORS.emerald, fontSize: 9 }, axisLabel: { show: false }, splitLine: { show: false } }
    ],
    series: [
      { name: 'pH Air', type: 'line', yAxisIndex: 0, smooth: 0.35, showSymbol: true, symbolSize: 6, lineStyle: { width: 3 }, itemStyle: { borderColor: '#fff', borderWidth: 2 }, areaStyle: { color: createAreaGradient(CHART_COLORS.blue) }, data: logs.map(log => log.ph) },
      { name: 'Suhu (°C)', type: 'line', yAxisIndex: 1, smooth: 0.35, showSymbol: true, symbolSize: 5, lineStyle: { width: 2 }, itemStyle: { borderColor: '#fff', borderWidth: 2 }, areaStyle: { color: createAreaGradient(CHART_COLORS.amber, 0.12, 0) }, data: logs.map(log => log.temp) },
      { name: 'DO (mg/L)', type: 'line', yAxisIndex: 2, smooth: 0.35, showSymbol: true, symbolSize: 5, lineStyle: { width: 2 }, itemStyle: { borderColor: '#fff', borderWidth: 2 }, areaStyle: { color: createAreaGradient(CHART_COLORS.emerald, 0.12, 0) }, data: logs.map(log => log.do_level) }
    ]
  };
});
</script>
