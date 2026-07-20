<template>
  <div class="table-responsive">
    <table class="custom-table">
      <thead>
        <tr>
          <th v-for="header in headers" :key="header.key">
            {{ header.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="items.length === 0">
          <td :colspan="headers.length" class="empty-state">
            No data available.
          </td>
        </tr>
        <tr v-else v-for="(item, index) in items" :key="item.id || index">
          <td v-for="header in headers" :key="header.key">
            <!-- Named dynamic slot allowing view files to inject customized column contents -->
            <slot :name="`cell-${header.key}`" :item="item">
              {{ item[header.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  headers: {
    type: Array,
    required: true
    // Structure: [{ key: 'price', label: 'Price' }]
  },
  items: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.table-responsive {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.custom-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.875rem;
}

.custom-table th {
  background-color: #f9fafb;
  padding: 0.75rem 1rem;
  font-weight: 600;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}

.custom-table td {
  padding: 1rem;
  color: #4b5563;
  border-bottom: 1px solid #e5e7eb;
  vertical-align: middle;
}

.custom-table tbody tr:hover {
  background-color: #f9fafb;
}

.empty-state {
  text-align: center;
  padding: 3rem !important;
  color: #9ca3af;
  font-style: italic;
}
</style>