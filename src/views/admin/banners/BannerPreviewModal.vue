<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        class="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4 z-50"
        @click.self="$emit('close')"
      >
        <Transition name="pop" appear>
          <div
            class="bg-white rounded-2xl w-full max-w-xl shadow-xl overflow-hidden"
          >
            <div
              class="relative h-56 flex flex-col justify-between p-7 text-white"
              :style="bannerBackground(banner)"
            >
              <div
                v-if="banner.image"
                class="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent pointer-events-none"
              />
              <button
                class="relative z-10 self-end w-8 h-8 flex items-center justify-center rounded-lg bg-black/15 hover:bg-black/25 transition-colors"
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
              <div class="relative z-10">
                <h2 class="text-3xl font-bold">{{ banner.title }}</h2>
                <p class="opacity-85 mt-2">{{ banner.description }}</p>
              </div>
            </div>

            <div class="p-6 grid grid-cols-3 gap-4">
              <div>
                <p class="text-[12px] uppercase tracking-wide text-[#6B7280]">
                  Status
                </p>
                <p class="font-medium text-[#12131A] mt-1">
                  {{ banner.status }}
                </p>
              </div>
              <div>
                <p class="text-[12px] uppercase tracking-wide text-[#6B7280]">
                  Priority
                </p>
                <p class="font-medium text-[#12131A] mt-1">
                  {{ banner.priority }}
                </p>
              </div>
              <div>
                <p class="text-[12px] uppercase tracking-wide text-[#6B7280]">
                  Runs
                </p>
                <p class="font-medium text-[#12131A] mt-1 font-mono">
                  {{ banner.start }} – {{ banner.end }}
                </p>
              </div>
            </div>

            <div class="px-6 pb-6 flex justify-end">
              <button
                class="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#374151] font-medium transition-colors"
                @click="$emit('close')"
              >
                Close
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";

defineProps({
  banner: { type: Object, required: true },
});
const emit = defineEmits(["close"]);

function bannerBackground(banner) {
  return banner.image
    ? {
        backgroundImage: `url(${banner.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : { background: banner.color };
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
