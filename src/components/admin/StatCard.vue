<template>
  <div
    class="relative flex flex-col gap-2.5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm before:absolute before:inset-y-0 before:left-0 before:w-[3px]"
    :class="accentBar"
  >
    <div class="flex items-start justify-between gap-2">
      <span class="text-[12.5px] font-semibold uppercase tracking-wide text-slate-500">
        {{ label }}
      </span>

      <span
        v-if="signal !== null"
        class="flex h-5 items-end gap-[2px]"
        :title="signalTitle"
      >
        <span
          v-for="bar in 4"
          :key="bar"
          class="w-1 rounded-sm bg-slate-200"
          :class="bar <= signal ? signalColor : ''"
          :style="{ height: `${bar * 4 + 4}px` }"
        />
      </span>
    </div>

    <div class="flex min-h-[34px] items-center font-[Sora,Inter,system-ui,sans-serif] text-[28px] font-semibold leading-tight text-slate-900">
      <span v-if="loading" class="inline-block h-[22px] w-[72px] animate-pulse rounded-md bg-slate-100" />
      <span v-else>{{ value }}</span>
    </div>

    <p v-if="sublabel" class="m-0 text-[12.5px] text-slate-400">{{ sublabel }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], default: '' },
  sublabel: { type: String, default: '' },
  loading: { type: Boolean, default: false },
  accent: {
    type: String,
    default: 'blue', // blue | green | amber | coral
  },
  // Optional % change vs. the previous period. Drives the signal-bar glyph:
  // magnitude picks how many of the 4 bars light up, sign picks the color.
  change: { type: Number, default: null },
})

const accentBar = computed(() => {
  const map = {
    blue: 'before:bg-indigo-600',
    green: 'before:bg-emerald-600',
    amber: 'before:bg-amber-600',
    coral: 'before:bg-rose-600',
  }
  return map[props.accent] || map.blue
})

const signal = computed(() => {
  if (props.change === null) return null
  const magnitude = Math.min(100, Math.abs(props.change))
  if (magnitude === 0) return 1
  if (magnitude < 10) return 2
  if (magnitude < 25) return 3
  return 4
})

const signalColor = computed(() => {
  if (props.change === null || props.change === 0) return 'bg-slate-400'
  return props.change > 0 ? 'bg-emerald-600' : 'bg-rose-600'
})

const signalTitle = computed(() => {
  if (props.change === null) return ''
  const sign = props.change > 0 ? '+' : ''
  return `${sign}${props.change}% vs last period`
})
</script>