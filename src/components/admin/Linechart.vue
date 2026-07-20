<template>
  <div>
    <svg :viewBox="`0 0 ${width} ${height}`" class="w-full" :style="{ height: svgHeight + 'px' }">
      <!-- gridlines -->
      <line
        v-for="tick in ticks"
        :key="tick.value"
        :x1="padding.left"
        :x2="width - padding.right"
        :y1="tick.y"
        :y2="tick.y"
        stroke="#eef0f5"
        stroke-width="1"
      />

      <!-- area fill -->
      <defs>
        <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="color" stop-opacity="0.18" />
          <stop offset="100%" :stop-color="color" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path :d="areaPath" :fill="`url(#${gradientId})`" stroke="none" />

      <!-- line -->
      <path :d="linePath" fill="none" :stroke="color" stroke-width="2.5" stroke-linecap="round" />

      <!-- points -->
      <circle
        v-for="(p, i) in points"
        :key="i"
        :cx="p.x"
        :cy="p.y"
        r="3.5"
        fill="white"
        :stroke="color"
        stroke-width="2"
      />

      <!-- y-axis labels -->
      <text
        v-for="tick in ticks"
        :key="`label-${tick.value}`"
        :x="padding.left - 10"
        :y="tick.y + 4"
        text-anchor="end"
        font-size="11"
        fill="#94a3b8"
      >
        {{ tick.value }}
      </text>
    </svg>

    <div class="mt-1 flex justify-between px-1">
      <span v-for="(d, i) in data" :key="i" class="text-[11px] text-slate-400">{{ d.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true }, // [{ label, value }]
  color: { type: String, default: '#3b82f6' },
  svgHeight: { type: Number, default: 220 },
})

const width = 640
const height = 240
const padding = { top: 16, right: 12, bottom: 8, left: 34 }

const gradientId = `line-gradient-${Math.random().toString(36).slice(2, 9)}`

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
  return Array.from({ length: count + 1 }, (_, i) => {
    const value = Math.round((maxValue.value / count) * (count - i))
    const y = padding.top + ((height - padding.top - padding.bottom) / count) * i
    return { value, y }
  })
})

const points = computed(() => {
  const n = props.data.length
  const innerW = width - padding.left - padding.right
  const innerH = height - padding.top - padding.bottom
  return props.data.map((d, i) => {
    const x = padding.left + (n === 1 ? innerW / 2 : (innerW / (n - 1)) * i)
    const y = padding.top + innerH - (d.value / maxValue.value) * innerH
    return { x, y }
  })
})

// Catmull-Rom -> cubic Bezier, for a smooth curve through every point.
function smoothPath(pts) {
  if (pts.length < 2) return pts.length === 1 ? `M ${pts[0].x},${pts[0].y}` : ''
  let d = `M ${pts[0].x},${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`
  }
  return d
}

const linePath = computed(() => smoothPath(points.value))

const areaPath = computed(() => {
  if (!points.value.length) return ''
  const baseline = height - padding.bottom
  const first = points.value[0]
  const last = points.value[points.value.length - 1]
  return `${smoothPath(points.value)} L ${last.x},${baseline} L ${first.x},${baseline} Z`
})
</script>