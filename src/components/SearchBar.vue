<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: 'Search products',
  },
})

const emit = defineEmits(['update:modelValue', 'search'])
</script>

<template>
  <form
    class="flex w-full flex-col gap-3 rounded-lg border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row"
    @submit.prevent="emit('search')"
  >
    <input
      :value="modelValue"
      :placeholder="placeholder"
      type="search"
      class="min-h-11 flex-1 rounded-lg border border-transparent bg-slate-50 px-4 text-sm outline-none transition focus:border-[#1d5a99] focus:bg-white dark:bg-slate-950 dark:focus:bg-slate-950"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <button
      type="submit"
      class="rounded-lg bg-[#123e72] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1d5a99]"
    >
      Search
    </button>
  </form>
</template>
