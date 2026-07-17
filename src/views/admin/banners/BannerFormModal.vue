<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        class="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-4 z-50"
        @click.self="$emit('close')"
      >
        <Transition name="pop" appear>
          <div
            class="bg-white rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto"
          >
            <div
              class="flex items-center justify-between px-6 py-4 border-b border-[#E4E7EE] sticky top-0 bg-white rounded-t-2xl"
            >
              <h3 class="font-semibold text-[#12131A] text-lg">
                {{ isEdit ? "Edit banner" : "Add banner" }}
              </h3>
              <button
                class="w-8 h-8 flex items-center justify-center rounded-lg text-[#6B7280] hover:bg-slate-100 transition-colors"
                @click="$emit('close')"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form class="p-6 space-y-4" @submit.prevent="submit">
              <div>
                <label class="text-[13px] font-medium text-[#374151]"
                  >Title</label
                >
                <input
                  v-model="form.title"
                  required
                  class="mt-1.5 w-full border border-[#E4E7EE] rounded-lg px-3.5 py-2 text-[15px] outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  placeholder="e.g. Summer Sale"
                />
              </div>

              <div>
                <label class="text-[13px] font-medium text-[#374151]"
                  >Description</label
                >
                <input
                  v-model="form.description"
                  class="mt-1.5 w-full border border-[#E4E7EE] rounded-lg px-3.5 py-2 text-[15px] outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  placeholder="e.g. Up to 30% OFF on smartphones"
                />
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="text-[13px] font-medium text-[#374151]"
                    >Start</label
                  >
                  <input
                    v-model="form.start"
                    class="mt-1.5 w-full border border-[#E4E7EE] rounded-lg px-3.5 py-2 text-[15px] outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                    placeholder="Jul 1"
                  />
                </div>
                <div>
                  <label class="text-[13px] font-medium text-[#374151]"
                    >End</label
                  >
                  <input
                    v-model="form.end"
                    class="mt-1.5 w-full border border-[#E4E7EE] rounded-lg px-3.5 py-2 text-[15px] outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                    placeholder="Jul 31"
                  />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="text-[13px] font-medium text-[#374151]"
                    >Status</label
                  >
                  <select
                    v-model="form.status"
                    class="mt-1.5 w-full border border-[#E4E7EE] rounded-lg px-3.5 py-2 text-[15px] outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  >
                    <option
                      v-for="s in ['Live', 'Paused', 'Draft', 'Expired']"
                      :key="s"
                    >
                      {{ s }}
                    </option>
                  </select>
                </div>
                <div>
                  <label class="text-[13px] font-medium text-[#374151]"
                    >Priority</label
                  >
                  <select
                    v-model="form.priority"
                    class="mt-1.5 w-full border border-[#E4E7EE] rounded-lg px-3.5 py-2 text-[15px] outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  >
                    <option v-for="p in ['High', 'Medium', 'Low']" :key="p">
                      {{ p }}
                    </option>
                  </select>
                </div>
              </div>

              <div v-if="form.image">
                <label class="text-[13px] font-medium text-[#374151]"
                  >Banner image</label
                >
                <div
                  class="relative mt-2 w-full h-28 rounded-lg overflow-hidden ring-1 ring-black/5"
                >
                  <img
                    :src="form.image"
                    alt=""
                    class="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    class="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-md bg-black/50 hover:bg-black/65 text-white transition-colors"
                    @click="form.image = null"
                    title="Remove image, use a color instead"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div v-else>
                <label class="text-[13px] font-medium text-[#374151]"
                  >Banner color</label
                >
                <div class="flex gap-2.5 mt-2">
                  <button
                    v-for="preset in colorPresets"
                    :key="preset"
                    type="button"
                    class="w-9 h-9 rounded-full ring-offset-2 transition-all"
                    :class="
                      form.color === preset
                        ? 'ring-2 ring-indigo-500 scale-110'
                        : 'ring-1 ring-black/10 hover:scale-105'
                    "
                    :style="{ background: preset }"
                    @click="form.color = preset"
                  />
                </div>
              </div>

              <div class="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  class="px-4 py-2 rounded-lg text-[#374151] font-medium hover:bg-slate-100 transition-colors"
                  @click="$emit('close')"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors"
                >
                  {{ isEdit ? "Save changes" : "Add banner" }}
                </button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { reactive, computed, onMounted, onUnmounted } from "vue";

const props = defineProps({
  banner: { type: Object, default: null },
  initialImage: { type: String, default: null },
});
const emit = defineEmits(["save", "close"]);

const isEdit = computed(() => !!props.banner);

const colorPresets = [
  "linear-gradient(to right,#2563eb,#7c3aed)",
  "#334155",
  "#059669",
  "linear-gradient(to right,#f97316,#ef4444)",
  "linear-gradient(to right,#0ea5e9,#22d3ee)",
];

const form = reactive({
  title: props.banner?.title ?? "",
  description: props.banner?.description ?? "",
  start: props.banner?.start ?? "",
  end: props.banner?.end ?? "",
  status: props.banner?.status ?? "Draft",
  priority: props.banner?.priority ?? "Medium",
  color: props.banner?.color ?? colorPresets[0],
  image: props.banner?.image ?? props.initialImage ?? null,
});

function submit() {
  emit("save", { ...form });
}

function onKeydown(e) {
  if (e.key === "Escape") emit("close");
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onUnmounted(() => document.removeEventListener("keydown", onKeydown));
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.pop-enter-active {
  transition: all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.pop-enter-from {
  opacity: 0;
  transform: scale(0.96) translateY(4px);
}
</style>
