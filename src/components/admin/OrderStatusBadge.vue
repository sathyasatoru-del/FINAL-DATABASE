<template>
  <span 
    :class="statusStyles[normalizeStatus] || statusStyles.pending"
    class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border transition-colors duration-150"
  >
    <!-- Dot indicator -->
    <span class="mr-1.5 h-1.5 w-1.5 rounded-full bg-current"></span>
    {{ label }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
    default: 'pending'
  }
})

const normalizeStatus = computed(() => props.status.toLowerCase().trim())

// Structural label conversions
const label = computed(() => {
  const labels = {
    pending: 'Pending',
    processing: 'Processing',
    completed: 'Completed',
    cancelled: 'Cancelled',
    refunded: 'Refunded'
  }
  return labels[normalizeStatus.value] || props.status
})

// Color matrix mappings matching standard transactional lifecycles
const statusStyles = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200/60',
  processing: 'bg-blue-50 text-blue-700 border-blue-200/60',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200/60',
  refunded: 'bg-gray-50 text-gray-600 border-gray-200'
}
</script>