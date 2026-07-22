import { defineStore } from 'pinia'
import { productService } from '../services/productService'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    currentProduct: null, // set by fetchProduct(id) — used for the detail page
    categories: [],
    loading: false,
    error: null,

    currentPage: 1,
    lastPage: 1,

    searchQuery: '',
    selectedCategory: 'all',
    sortBy: 'name', // 'name' | 'price-low' | 'price-high'
    // NOTE: 'featured' and 'rating' sorts removed — the backend has no
    // `featured` or `rating` columns, so there's nothing to sort/filter by.
  }),

  getters: {
    // Built from whatever categories appear on the currently loaded products,
    // not a separate call — call fetchCategories() instead if you want the
    // full category list regardless of what's loaded.
    categoryOptions: (state) => {
      const names = [...new Set(state.products.map((p) => p.category?.name).filter(Boolean))]
      return names.map((name) => ({
        name,
        slug: name.toLowerCase(),
        count: state.products.filter((p) => p.category?.name === name).length,
      }))
    },

    filteredProducts: (state) => {
      const query = state.searchQuery.trim().toLowerCase()

      let items = state.products.filter((product) => {
        const matchesSearch = [product.name, product.category?.name]
          .join(' ')
          .toLowerCase()
          .includes(query)

        const matchesCategory =
          state.selectedCategory === 'all' ||
          product.category?.name?.toLowerCase() === state.selectedCategory.toLowerCase()

        return matchesSearch && matchesCategory
      })

      if (state.sortBy === 'price-low') {
        items = [...items].sort((a, b) => a.price - b.price)
      }
      if (state.sortBy === 'price-high') {
        items = [...items].sort((a, b) => b.price - a.price)
      }

      return items
    },
  },

  actions: {
    async fetchProducts(params = {}) {
      this.loading = true
      this.error = null
      try {
        const { data } = await productService.getProducts({
          per_page: 15,
          page: this.currentPage,
          status: 'active', // storefront only shows active products
          ...params,
        })
        const paginator = data.data ?? data
        this.products = paginator.data ?? paginator
        this.lastPage = paginator.last_page ?? 1
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to load products'
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      try {
        const { data } = await productService.getCategories({ active_only: 1 })
        this.categories = data.data ?? data
      } catch (err) {
        // non-fatal
      }
    },

    // Always hits the API directly rather than searching the locally loaded
    // page — the product being viewed may not be on whatever page is cached.
    async fetchProduct(id) {
      this.loading = true
      this.error = null
      this.currentProduct = null
      try {
        const { data } = await productService.getProduct(id)
        this.currentProduct = data.data ?? data
      } catch (err) {
        this.error = err.response?.data?.error || 'Product not found'
      } finally {
        this.loading = false
      }
    },

    setSearchQuery(query) {
      this.searchQuery = query
    },
    setCategory(category) {
      this.selectedCategory = category || 'all'
    },
    setSort(sortBy) {
      this.sortBy = sortBy || 'name'
    },
    resetFilters() {
      this.searchQuery = ''
      this.selectedCategory = 'all'
      this.sortBy = 'name'
    },
  },
})