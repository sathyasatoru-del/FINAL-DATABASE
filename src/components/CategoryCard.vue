<script setup>
defineProps({
  category: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink
    :to="{ name: 'products', query: { category: category.slug } }"
    class="group rounded-lg border border-slate-200 bg-white p-5 transition hover:border-[#7dd3fc] hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#1d5a99]"
  >
    <div class="flex items-center justify-between gap-4">
      <div>
        <p class="text-lg font-bold">{{ category.name }}</p>
        <p class="text-sm text-slate-500 dark:text-slate-400">{{ category.count }} models</p>
      </div>
      <span class="grid h-10 w-10 place-items-center rounded-lg bg-[#123e72]/10 text-[#123e72] transition group-hover:bg-[#123e72] group-hover:text-white dark:bg-[#1d5a99]/20 dark:text-[#7dd3fc]">
        &rarr;
      </span>
    </div>
  </RouterLink>
</template>
