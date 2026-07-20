<template>
  <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size">
    <circle
      v-if="!segments.length"
      :cx="size / 2"
      :cy="size / 2"
      :r="radius"
      fill="none"
      stroke="#eef0f5"
      :stroke-width="strokeWidth"
    />
    <circle
      v-for="(seg, i) in segments"
      :key="i"
      :cx="size / 2"
      :cy="size / 2"
      :r="radius"
      fill="none"
      :stroke="seg.color"
      :stroke-width="strokeWidth"
      :stroke-dasharray="`${seg.length} ${circumference - seg.length}`"
      :stroke-dashoffset="seg.offset"
      stroke-linecap="butt"
      :transform="`rotate(-90 ${size / 2} ${size / 2})`"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true }, // [{ value, color }]
  size: { type: Number, default: 160 },
  strokeWidth: { type: Number, default: 26 },
})

const radius = computed(() => props.size / 2 - props.strokeWidth / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)

const segments = computed(() => {
  const total = props.data.reduce((sum, d) => sum + d.value, 0)
  if (!total) return []
  let cumulative = 0
  return props.data.map((d) => {
    const length = (d.value / total) * circumference.value
    const offset = -cumulative
    cumulative += length
    return { length, offset, color: d.color }
  })
})
</script>