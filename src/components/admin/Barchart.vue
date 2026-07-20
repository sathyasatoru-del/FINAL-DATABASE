<template>
  <div>
    <div class="relative flex h-56 items-stretch gap-3 pl-10">
      <!-- gridlines + y-axis labels -->
      <div class="pointer-events-none absolute inset-y-0 left-10 right-0">
        <div
          v-for="tick in ticks"
          :key="tick.value"
          class="absolute left-0 right-0 border-t border-slate-100"
          :style="{ top: tick.top + '%' }"
        >
          <span class="absolute -left-10 -top-2 w-8 text-right text-[11px] text-slate-400">
            {{ formatTick(tick.value) }}
          </span>
        </div>
      </div>

      <!-- bars -->
      <div
        v-for="(d, i) in data"
        :key="i"
        class="relative z-10 flex flex-1 items-end justify-center"
      >
        <div
          class="w-8 rounded-t-md transition-[height]"
          :style="{ height: barHeight(d.value) + '%', backgroundColor: color }"
          :title="`${d.label}: ${formatTick(d.value)}`"
        />
      </div>
    </div>

    <div class="mt-2 flex gap-3 pl-10">
      <span v-for="(d, i) in data" :key="i" class="flex-1 text-center text-[11px] text-slate-400">
        {{ d.label }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true }, // [{ label, value }]
  color: { type: String, default: '#c7d2fe' },
  tickFormatter: { type: Function, default: null },
})

function niceMax(value) {
  if (value <= 0) return 10
  const magnitude = 10 ** Math.floor(Math.log10(value))
  const normalized = value / magnitude
  const step = normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
  return step * magnitude
}

const maxValue = computed(() => niceMax(Math.max(...props.data.map((d) => d.value), 1)))

const ticks = computed(() => {
  const count = 4
  return Array.from({ length: count + 1 }, (_, i) => ({
    value: Math.round((maxValue.value / count) * (count - i)),
    top: (100 / count) * i,
  }))
})

function barHeight(value) {
  return Math.max(2, Math.round((value / maxValue.value) * 100))
}

function formatTick(value) {
  if (props.tickFormatter) return props.tickFormatter(value)
  return value
}
</script>