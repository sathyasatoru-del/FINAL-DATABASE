import { ref } from 'vue'
import productService from '../services/productService'
import { orderService } from '../services/orderService'
import { userService } from '../services/userService'
import { inventoryService } from '../services/inventoryService'

// --- helpers -----------------------------------------------------------

// Laravel resources sometimes come back as a plain array, sometimes as a
// paginated shape ({ data: [...], total, ... } or { data: { data: [...] } }).
// This normalizes any of those into a flat array + a total count.
function unwrapList(response) {
  const body = response?.data
  if (Array.isArray(body)) {
    return { items: body, total: body.length }
  }
  if (Array.isArray(body?.data)) {
    return { items: body.data, total: body.total ?? body.meta?.total ?? body.data.length }
  }
  if (Array.isArray(body?.data?.data)) {
    return { items: body.data.data, total: body.data.total ?? body.data.data.length }
  }
  return { items: [], total: 0 }
}
 
// Orders may expose the total as `total`, `total_amount`, `amount`, or
// `grand_total` depending on the resource. Fall back to summing line items
// if none of those are present and the order carries an `items` relation.
function orderAmount(order) {
  const direct =
    order.total ?? order.total_amount ?? order.amount ?? order.grand_total ?? null
  if (direct !== null) return Number(direct)
  return lineItemTotal(order)
}
 
function lineItemTotal(order) {
  if (!Array.isArray(order.items)) return 0
  return order.items.reduce((sum, item) => {
    const price = Number(item.price ?? item.product?.price ?? 0)
    const qty = Number(item.quantity ?? 0)
    return sum + price * qty
  }, 0)
}
 
function statusLabel(status) {
  return String(status || 'unknown').replace(/_/g, ' ')
}
 
// Fixed palette so status colors stay consistent between the donut chart
// and its legend. Falls back to slate for any status not in this list —
// swap the keys to match whatever your `orderStatus` constants actually are.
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
 
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
 
// --- composable ----------------------------------------------------------
 
export function useAdminDashboardStats() {
  const loading = ref(true)
  const error = ref(null)
 
  const totalProducts = ref(0)
  const totalOrders = ref(0)
  const totalUsers = ref(0)
  const totalRevenue = ref(0)
  const lowStockCount = ref(0)
 
  const ordersByStatus = ref([]) // [{ status, count, pct, color }]
  const recentOrders = ref([]) // latest 5, newest first
  const lowStockItems = ref([]) // latest 5 low-stock inventory rows
 
  const weeklySales = ref([]) // [{ label, value }] — units sold, last 7 days
  const monthlyRevenue = ref([]) // [{ label, value }] — revenue, last 6 months
  const topSelling = ref([]) // [{ id, name, units, revenue }]
 
  async function load() {
    loading.value = true
    error.value = null
 
    try {
      const [productsRes, ordersRes, usersRes, lowStockRes] = await Promise.all([
        productService.getProducts({ per_page: 1 }), // we only need the total count
        orderService.getOrders(),
        userService.getUsers({ per_page: 1 }),
        inventoryService.getInventories({ low_stock: 1 }),
      ])
 
      totalProducts.value = unwrapList(productsRes).total
      totalUsers.value = unwrapList(usersRes).total
 
      const { items: orders, total: orderTotal } = unwrapList(ordersRes)
      totalOrders.value = orderTotal
      totalRevenue.value = orders.reduce((sum, o) => sum + orderAmount(o), 0)
 
      const sortedOrders = [...orders].sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
      )
      recentOrders.value = sortedOrders.slice(0, 5)
 
      // --- order status donut ---
      const statusCounts = orders.reduce((acc, o) => {
        const key = statusLabel(o.status)
        acc[key] = (acc[key] || 0) + 1
        return acc
      }, {})
      const statusTotal = Math.max(1, orders.length)
      ordersByStatus.value = Object.entries(statusCounts)
        .map(([status, count]) => ({
          status,
          count,
          pct: Math.round((count / statusTotal) * 100),
          color: statusColor(status),
        }))
        .sort((a, b) => b.count - a.count)
 
      // --- weekly sales (units sold per day, current week Mon–Sun) ---
      const now = new Date()
      const dayIndex = (now.getDay() + 6) % 7 // 0 = Monday
      const monday = new Date(now)
      monday.setDate(now.getDate() - dayIndex)
      monday.setHours(0, 0, 0, 0)
 
      const unitsPerDay = Array(7).fill(0)
      orders.forEach((o) => {
        if (!o.created_at || !Array.isArray(o.items)) return
        const created = new Date(o.created_at)
        const diffDays = Math.floor((created - monday) / (1000 * 60 * 60 * 24))
        if (diffDays < 0 || diffDays > 6) return
        const units = o.items.reduce((sum, item) => sum + Number(item.quantity ?? 0), 0)
        unitsPerDay[diffDays] += units
      })
      weeklySales.value = DAY_LABELS.map((label, i) => ({ label, value: unitsPerDay[i] }))
 
      // --- monthly revenue (last 6 calendar months, oldest first) ---
      const monthBuckets = new Map() // 'YYYY-M' -> revenue
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
        monthBuckets.set(`${d.getFullYear()}-${d.getMonth()}`, 0)
      }
      orders.forEach((o) => {
        if (!o.created_at) return
        const d = new Date(o.created_at)
        const key = `${d.getFullYear()}-${d.getMonth()}`
        if (monthBuckets.has(key)) {
          monthBuckets.set(key, monthBuckets.get(key) + orderAmount(o))
        }
      })
      monthlyRevenue.value = Array.from(monthBuckets.entries()).map(([key, value]) => {
        const [, month] = key.split('-')
        return { label: MONTH_LABELS[Number(month)], value }
      })
 
      // --- top selling products (by units, from order line items) ---
      const productTotals = new Map() // product_id -> { name, units, revenue }
      orders.forEach((o) => {
        if (!Array.isArray(o.items)) return
        o.items.forEach((item) => {
          const id = item.product_id ?? item.product?.id
          if (id === undefined) return
          const name = item.product?.name ?? `Product #${id}`
          const qty = Number(item.quantity ?? 0)
          const price = Number(item.price ?? item.product?.price ?? 0)
          const entry = productTotals.get(id) || { id, name, units: 0, revenue: 0 }
          entry.units += qty
          entry.revenue += qty * price
          productTotals.set(id, entry)
        })
      })
      topSelling.value = Array.from(productTotals.values())
        .sort((a, b) => b.units - a.units)
        .slice(0, 5)
 
      const { items: lowStock, total: lowStockTotal } = unwrapList(lowStockRes)
      lowStockCount.value = lowStockTotal
      lowStockItems.value = lowStock.slice(0, 5)
    } catch (err) {
      error.value = err
    } finally {
      loading.value = false
    }
  }
 
  return {
    loading,
    error,
    totalProducts,
    totalOrders,
    totalUsers,
    totalRevenue,
    lowStockCount,
    ordersByStatus,
    recentOrders,
    lowStockItems,
    weeklySales,
    monthlyRevenue,
    topSelling,
    load,
  }
}