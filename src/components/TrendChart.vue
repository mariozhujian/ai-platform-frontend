<script setup lang="ts">
import * as echarts from "echarts";
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    values: number[];
    color?: string;
    name?: string;
  }>(),
  {
    color: "#136f63",
    name: "趋势"
  }
);

const chartRef = ref<HTMLDivElement>();
let chart: echarts.ECharts | undefined;

function renderChart() {
  if (!chartRef.value) return;
  chart ??= echarts.init(chartRef.value);
  chart.setOption({
    color: [props.color],
    grid: { top: 24, right: 16, bottom: 28, left: 38 },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: props.values.map((_, index) => `${index + 1}`)
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "#e6ebf2" } }
    },
    series: [
      {
        name: props.name,
        type: "line",
        smooth: true,
        symbolSize: 8,
        areaStyle: { opacity: 0.12 },
        data: props.values
      }
    ]
  });
}

function resizeChart() {
  chart?.resize();
}

onMounted(() => {
  renderChart();
  window.addEventListener("resize", resizeChart);
});

watch(() => props.values, renderChart, { deep: true });

onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeChart);
  chart?.dispose();
});
</script>

<template>
  <div ref="chartRef" class="trend-chart" />
</template>
