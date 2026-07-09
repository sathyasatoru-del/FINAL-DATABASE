<template>
  <section>
    <h1 class="mb-6 text-2xl font-semibold">{{ isEdit ? 'Edit product' : 'New product' }}</h1>
    <form class="flex max-w-lg flex-col gap-4" @submit.prevent>
      <input v-model="form.name" placeholder="Name" class="rounded border border-slate-300 px-3 py-2" />
      <input v-model.number="form.price" type="number" placeholder="Price" class="rounded border border-slate-300 px-3 py-2" />
      <ImageUploader />
      <button type="submit" class="rounded bg-slate-900 px-3 py-2 text-white">Save</button>
    </form>
  </section>
</template>

<script setup>
import { computed, reactive } from 'vue'
import ImageUploader from '../../../components/admin/ImageUploader.vue'

const props = defineProps({
  id: { type: [String, Number], default: null },
})

const isEdit = computed(() => Boolean(props.id))
const form = reactive({
  name: '',
  price: 0,
})
</script>
