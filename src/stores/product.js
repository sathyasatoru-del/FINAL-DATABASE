import { defineStore } from 'pinia'
import phoneAir from '../assets/images/phone-air.svg'
import phoneCore from '../assets/images/phone-core.svg'
import phoneFold from '../assets/images/phone-fold.svg'
import phoneMax from '../assets/images/phone-max.svg'

const products = [
  {
    id: 1,
    name: 'Nova X Pro',
    brand: 'Nova',
    category: 'Flagship',
    price: 1099,
    oldPrice: 1199,
    rating: 4.8,
    stock: 12,
    storage: '256 GB',
    color: 'Graphite',
    image: phoneMax,
    featured: true,
    description: 'A premium flagship with a bright display, triple camera system, and all-day battery life.',
  },
  {
    id: 2,
    name: 'Pixel Wave 8',
    brand: 'Pixel Wave',
    category: 'Camera',
    price: 899,
    oldPrice: 949,
    rating: 4.7,
    stock: 18,
    storage: '128 GB',
    color: 'Sky Blue',
    image: phoneAir,
    featured: true,
    description: 'Built for sharp photos, smooth video, and quick everyday performance.',
  },
  {
    id: 3,
    name: 'Flex Duo Fold',
    brand: 'Flex',
    category: 'Foldable',
    price: 1499,
    oldPrice: 1599,
    rating: 4.6,
    stock: 7,
    storage: '512 GB',
    color: 'Titanium',
    image: phoneFold,
    featured: true,
    description: 'A compact foldable phone that opens into a large multitasking display.',
  },
  {
    id: 4,
    name: 'Aster Lite 5G',
    brand: 'Aster',
    category: 'Budget',
    price: 349,
    oldPrice: 399,
    rating: 4.4,
    stock: 31,
    storage: '128 GB',
    color: 'Mint',
    image: phoneCore,
    featured: false,
    description: 'A dependable 5G phone with a clean display, reliable battery, and excellent value.',
  },
  {
    id: 5,
    name: 'Nova Mini',
    brand: 'Nova',
    category: 'Compact',
    price: 699,
    oldPrice: 749,
    rating: 4.5,
    stock: 15,
    storage: '128 GB',
    color: 'Rose',
    image: phoneAir,
    featured: false,
    description: 'A small phone with flagship-grade speed and comfortable one-hand use.',
  },
  {
    id: 6,
    name: 'GameEdge Ultra',
    brand: 'GameEdge',
    category: 'Gaming',
    price: 999,
    oldPrice: 1099,
    rating: 4.7,
    stock: 10,
    storage: '256 GB',
    color: 'Carbon',
    image: phoneMax,
    featured: true,
    description: 'High-refresh display, fast charging, and tuned cooling for long gaming sessions.',
  },
]

export const useProductStore = defineStore('product', {
  state: () => ({
    products,
    searchQuery: '',
    selectedCategory: 'all',
    sortBy: 'featured',
  }),
  getters: {
    categories: (state) => {
      const categoryNames = [...new Set(state.products.map((product) => product.category))]

      return categoryNames.map((name) => ({
        name,
        slug: name.toLowerCase(),
        count: state.products.filter((product) => product.category === name).length,
      }))
    },
    featuredProducts: (state) => state.products.filter((product) => product.featured),
    filteredProducts: (state) => {
      const query = state.searchQuery.trim().toLowerCase()
      let items = state.products.filter((product) => {
        const matchesSearch = [product.name, product.brand, product.category]
          .join(' ')
          .toLowerCase()
          .includes(query)
        const matchesCategory =
          state.selectedCategory === 'all' ||
          product.category.toLowerCase() === state.selectedCategory.toLowerCase()

        return matchesSearch && matchesCategory
      })

      if (state.sortBy === 'price-low') {
        items = items.sort((a, b) => a.price - b.price)
      }

      if (state.sortBy === 'price-high') {
        items = items.sort((a, b) => b.price - a.price)
      }

      if (state.sortBy === 'rating') {
        items = items.sort((a, b) => b.rating - a.rating)
      }

      return items
    },
    getProductById: (state) => (id) => state.products.find((product) => product.id === Number(id)),
  },
  actions: {
    setSearchQuery(query) {
      this.searchQuery = query
    },
    setCategory(category) {
      this.selectedCategory = category || 'all'
    },
    setSort(sortBy) {
      this.sortBy = sortBy || 'featured'
    },
    resetFilters() {
      this.searchQuery = ''
      this.selectedCategory = 'all'
      this.sortBy = 'featured'
    },
  },
})
