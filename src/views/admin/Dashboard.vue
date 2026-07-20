<template>
  <div class="min-h-screen bg-slate-50">
    <AdminTopbar :crumbs="['Dashboard', 'Dashboard']" :user-name="userName" />

    <div class="flex flex-col gap-5 p-8">
      <p
        v-if="error"
        class="m-0 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13.5px] text-rose-800"
      >
        Couldn't load dashboard data. Check your connection and try again.
      </p>

      <!-- row 1: weekly sales + order status -->
      <section class="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div class="mb-5 flex items-start justify-between">
            <div>
              <h2 class="m-0 text-base font-semibold text-slate-900">Weekly Sales</h2>
              <p class="mt-1 text-[13px] text-slate-400">Units sold — {{ weekRangeLabel }}</p>
            </div>
            <span class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              This Week
            </span>
          </div>
          <div v-if="loading" class="flex h-56 items-center justify-center text-sm text-slate-400">
            Loading…
          </div>
          <LineChart v-else :data="weeklySales" color="#3b82f6" />
        </div>

        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div class="mb-5">
            <h2 class="m-0 text-base font-semibold text-slate-900">Order Status</h2>
            <p class="mt-1 text-[13px] text-slate-400">{{ totalOrders.toLocaleString() }} total orders</p>
          </div>
          <div v-if="loading" class="flex h-40 items-center justify-center text-sm text-slate-400">
            Loading…
          </div>
          <template v-else-if="ordersByStatus.length">
            <div class="flex justify-center py-2">
              <DonutChart :data="ordersByStatus.map((s) => ({ value: s.count, color: s.color }))" />
            </div>
            <ul class="mt-4 flex flex-col gap-2.5">
              <li v-for="s in ordersByStatus" :key="s.status" class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-2 capitalize text-slate-600">
                  <span class="h-2 w-2 rounded-full" :style="{ backgroundColor: s.color }" />
                  {{ s.status }}
                </span>
                <span class="font-semibold text-slate-900">{{ s.pct }}%</span>
              </li>
            </ul>
          </template>
          <p v-else class="py-8 text-center text-sm text-slate-400">No orders yet.</p>
        </div>
      </section>

      <!-- row 2: monthly revenue + top selling -->
      <section class="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div class="mb-5 flex items-start justify-between">
            <div>
              <h2 class="m-0 text-base font-semibold text-slate-900">Monthly Revenue</h2>
              <p class="mt-1 text-[13px] text-slate-400">Last 6 months</p>
            </div>
            <span
              v-if="revenueChangeLabel"
              class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600"
            >
              {{ revenueChangeLabel }}
            </span>
          </div>
          <div v-if="loading" class="flex h-56 items-center justify-center text-sm text-slate-400">
            Loading…
          </div>
          <BarChart v-else :data="monthlyRevenue" color="#c7d2fe" :tick-formatter="formatCompactCurrency" />
        </div>

        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div class="mb-5">
            <h2 class="m-0 text-base font-semibold text-slate-900">Top Selling</h2>
            <p class="mt-1 text-[13px] text-slate-400">By units this month</p>
          </div>
          <div v-if="loading" class="flex h-40 items-center justify-center text-sm text-slate-400">
            Loading…
          </div>
          <ul v-else-if="topSelling.length" class="flex flex-col gap-4">
            <li v-for="(p, i) in topSelling" :key="p.id" class="flex items-center gap-3">
              <span class="w-4 text-sm font-semibold text-slate-400">{{ i + 1 }}</span>
              <div class="min-w-0 flex-1">
                <p class="m-0 truncate text-sm font-semibold text-slate-800">{{ p.name }}</p>
                <p class="m-0 text-xs text-slate-400">{{ p.units }} units · {{ formatCurrency(p.revenue) }}</p>
              </div>
            </li>
          </ul>
          <p v-else class="py-8 text-center text-sm text-slate-400">No sales recorded yet.</p>
        </div>
      </section>

      <!-- row 3: low stock + recent orders -->
      <section class="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1.6fr]">
        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 class="m-0 mb-4 text-base font-semibold text-slate-900">Low Stock</h2>
          <div v-if="loading" class="py-3 text-sm text-slate-400">Loading…</div>
          <div v-else-if="!lowStockItems.length" class="py-3 text-sm text-slate-400">
            Everything is above its restock threshold.
          </div>
          <ul v-else class="flex flex-col gap-2.5">
            <li v-for="item in lowStockItems" :key="item.id" class="flex justify-between text-sm text-slate-600">
              <span>{{ item.product?.name || `#${item.id}` }}</span>
              <span class="font-semibold text-rose-600">{{ item.stock }} left</span>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 class="m-0 mb-4 text-base font-semibold text-slate-900">Recent Orders</h2>
          <div v-if="loading" class="py-3 text-sm text-slate-400">Loading…</div>
          <div v-else-if="!recentOrders.length" class="py-3 text-sm text-slate-400">No orders yet.</div>
          <table v-else class="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th class="border-b border-slate-100 pb-2.5 text-left text-xs font-medium uppercase tracking-wide text-slate-400">Order</th>
                <th class="border-b border-slate-100 pb-2.5 text-left text-xs font-medium uppercase tracking-wide text-slate-400">Customer</th>
                <th class="border-b border-slate-100 pb-2.5 text-left text-xs font-medium uppercase tracking-wide text-slate-400">Status</th>
                <th class="border-b border-slate-100 pb-2.5 text-right text-xs font-medium uppercase tracking-wide text-slate-400">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id">
                <td class="border-b border-slate-50 py-2.5 text-slate-700">#{{ order.id }}</td>
                <td class="border-b border-slate-50 py-2.5 text-slate-700">{{ order.user?.name || '—' }}</td>
                <td class="border-b border-slate-50 py-2.5">
                  <span
                    class="inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize"
                    :style="{ backgroundColor: statusColor(order.status) + '1a', color: statusColor(order.status) }"
                  >
                    {{ order.status }}
                  </span>
                </td>
                <td class="border-b border-slate-50 py-2.5 text-right text-slate-700">
                  {{ formatCurrency(orderTotal(order)) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import LineChart from '../../components/admin/LineChart.vue'
import DonutChart from '../../components/admin/DonutChart.vue'
import BarChart from '../../components/admin/BarChart.vue'
import { useAdminDashboardStats } from '../../composables/useAdminDashboard.js'

const props = defineProps({
  // Wire this to your adminAuth store once it exists, e.g. :user-name="adminAuth.user?.name"
  userName: { type: String, default: 'Admin' },
})

const {
  loading,
  error,
  totalOrders,
  ordersByStatus,
  recentOrders,
  lowStockItems,
  weeklySales,
  monthlyRevenue,
  topSelling,
  load,
} = useAdminDashboardStats()

const STATUS_COLORS = {
  delivered: '#10b981',
  completed: '#10b981',
  shipped: '#3b82f6',
  processing: '#f59e0b',
  pending: '#8b5cf6',
  cancelled: '#ef4444',
  failed: '#ef4444',
}
function statusColor(status) {
  return STATUS_COLORS[String(status || '').toLowerCase()] || '#94a3b8'
}

function formatCurrency(value) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(
    Number(value) || 0
  )
}

function formatCompactCurrency(value) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

function orderTotal(order) {
  return order.total ?? order.total_amount ?? order.amount ?? order.grand_total ?? 0
}

// Same Monday-start-of-week math as the composable, just for the date label.
const weekRangeLabel = computed(() => {
  const now = new Date()
  const dayIndex = (now.getDay() + 6) % 7
  const monday = new Date(now)
  monday.setDate(now.getDate() - dayIndex)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const opts = { month: 'short', day: 'numeric' }
  const sameMonth = monday.getMonth() === sunday.getMonth()
  const start = monday.toLocaleDateString(undefined, sameMonth ? { month: 'short', day: 'numeric' } : opts)
  const end = sunday.toLocaleDateString(undefined, opts)
  return `${start}–${sameMonth ? sunday.getDate() : end}, ${sunday.getFullYear()}`
})

// No historical revenue snapshot to diff against yet, so this only shows
// once we actually have two comparable months of data — no fabricated %.
const revenueChangeLabel = computed(() => {
  const values = monthlyRevenue.value.map((m) => m.value)
  if (values.length < 2) return null
  const last = values[values.length - 1]
  const prev = values[values.length - 2]
  if (!prev) return null
  const pct = Math.round(((last - prev) / prev) * 100)
  const sign = pct > 0 ? '+' : ''
  return `${sign}${pct}% MoM`
})

onMounted(load)
</script>