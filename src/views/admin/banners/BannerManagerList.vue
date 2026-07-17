<template>
  <div v-if="banners.length === 0" class="p-12 text-center">
    <p class="text-[#6B7280]">No banners match your search.</p>
  </div>

  <TransitionGroup
    v-else
    name="row"
    tag="div"
    class="divide-y divide-[#E4E7EE]"
  >
    <div
      v-for="banner in banners"
      :key="banner.id"
      class="group flex flex-col sm:flex-row gap-5 p-5 transition-colors hover:bg-slate-50/60"
    >
      <!-- Preview -->
      <button
        class="relative w-full sm:w-64 h-36 shrink-0 rounded-xl overflow-hidden flex flex-col justify-between p-4 text-white text-left cursor-pointer transition-transform hover:scale-[1.015]"
        :style="bannerBackground(banner)"
        @click="$emit('preview', banner)"
      >
        <div
          v-if="banner.image"
          class="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent pointer-events-none"
        />
        <button
          class="relative z-10 self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium backdrop-blur-sm transition-transform hover:scale-105 active:scale-95"
          :style="{
            backgroundColor: statusStyle(banner.status).bg,
            color: statusStyle(banner.status).text,
          }"
          title="Click to change status"
          @click.stop="cycleStatus(banner)"
        >
          <span
            class="w-1.5 h-1.5 rounded-full"
            :style="{ backgroundColor: statusStyle(banner.status).dot }"
          />
          {{ banner.status }}
        </button>

        <div class="relative z-10">
          <h2 class="text-lg font-semibold leading-tight">
            {{ banner.title }}
          </h2>
          <p class="opacity-85 text-[13px] mt-0.5 truncate">
            {{ banner.description }}
          </p>
        </div>

        <span
          class="absolute inset-0 z-20 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
        >
          <span
            class="text-[13px] font-medium bg-white/90 text-slate-800 px-3 py-1 rounded-full"
            >Click to preview</span
          >
        </span>
      </button>

      <!-- Details -->
      <div class="flex-1 flex flex-col justify-between py-0.5">
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div class="flex items-center gap-1.5 text-[13px] text-[#6B7280]">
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
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M3 10h18M8 2v4M16 2v4" />
            </svg>
            <span class="font-mono tabular-nums"
              >{{ banner.start }} – {{ banner.end }}</span
            >
          </div>

          <div class="flex items-center gap-1.5 text-[13px] text-[#6B7280]">
            <span
              class="w-2 h-2 rounded-full"
              :style="{ backgroundColor: priorityColor(banner.priority) }"
            />
            Priority
            <span class="font-medium text-[#12131A]">{{
              banner.priority
            }}</span>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-1.5 mt-4 sm:mt-0">
          <button
            class="inline-flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors text-[#6B7280] hover:text-indigo-600 hover:bg-indigo-50"
            @click="$emit('preview', banner)"
          >
            <EyeIcon class="w-3.5 h-3.5" /> Preview
          </button>

          <button
            class="inline-flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors text-[#6B7280] hover:text-amber-600 hover:bg-amber-50"
            @click="$emit('edit', banner)"
          >
            <EditIcon class="w-3.5 h-3.5" /> Edit
          </button>

          <button
            class="inline-flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors text-[#6B7280] hover:text-emerald-600 hover:bg-emerald-50"
            @click="duplicate(banner)"
          >
            <CopyIcon class="w-3.5 h-3.5" /> Duplicate
          </button>

          <button
            class="inline-flex items-center gap-1.5 text-[13px] font-medium px-3 py-1.5 rounded-lg transition-all"
            :class="
              confirmDeleteId === banner.id
                ? 'text-white bg-rose-600 hover:bg-rose-700'
                : 'text-[#6B7280] hover:text-rose-600 hover:bg-rose-50'
            "
            @click="requestDelete(banner.id)"
          >
            <TrashIcon class="w-3.5 h-3.5" />
            {{ confirmDeleteId === banner.id ? "Confirm delete?" : "Delete" }}
          </button>
        </div>
      </div>
    </div>
  </TransitionGroup>
</template>

<script setup>
import { ref, h } from "vue";

const props = defineProps({
  banners: { type: Array, required: true },
});
const emit = defineEmits([
  "duplicate",
  "delete",
  "edit",
  "preview",
  "status-change",
]);

const STATUS_COLORS = {
  Live: { bg: "rgba(16,185,129,0.18)", text: "#ECFDF5", dot: "#10B981" },
  Paused: { bg: "rgba(245,158,11,0.2)", text: "#FFFBEB", dot: "#F59E0B" },
  Draft: { bg: "rgba(148,163,184,0.25)", text: "#F8FAFC", dot: "#94A3B8" },
  Expired: { bg: "rgba(239,68,68,0.2)", text: "#FEF2F2", dot: "#EF4444" },
};
function statusStyle(status) {
  return STATUS_COLORS[status] ?? STATUS_COLORS.Draft;
}
function priorityColor(priority) {
  return (
    { High: "#EF4444", Medium: "#F59E0B", Low: "#6B7280" }[priority] ??
    "#6B7280"
  );
}
function bannerBackground(banner) {
  return banner.image
    ? {
        backgroundImage: `url(${banner.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : { background: banner.color };
}

const STATUS_ORDER = ["Live", "Paused", "Draft", "Expired"];
function cycleStatus(banner) {
  const idx = STATUS_ORDER.indexOf(banner.status);
  const next = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
  emit("status-change", banner.id, next);
}

function duplicate(banner) {
  emit("duplicate", banner.id);
}

// Delete requires a second click within 3s to confirm, avoids native confirm() dialogs
const confirmDeleteId = ref(null);
let confirmTimeout = null;
function requestDelete(id) {
  if (confirmDeleteId.value === id) {
    emit("delete", id);
    confirmDeleteId.value = null;
    clearTimeout(confirmTimeout);
  } else {
    confirmDeleteId.value = id;
    clearTimeout(confirmTimeout);
    confirmTimeout = setTimeout(() => {
      confirmDeleteId.value = null;
    }, 3000);
  }
}

// Minimal inline icons, no external dependency
const icon = (paths) => (iconProps) =>
  h(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      ...iconProps,
    },
    paths.map((d) => h("path", { d })),
  );
const EyeIcon = icon([
  "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z",
  "M12 15a3 3 0 100-6 3 3 0 000 6Z",
]);
const EditIcon = icon([
  "M12 20h9",
  "M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4 12.5-12.5Z",
]);
const CopyIcon = icon(["M9 9h10v10H9z", "M5 15V5h10"]);
const TrashIcon = icon([
  "M3 6h18",
  "M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2",
  "M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6",
]);
</script>

<style scoped>
.font-mono {
  font-family: "JetBrains Mono", ui-monospace, monospace;
}
.row-enter-active,
.row-leave-active {
  transition: all 0.22s ease;
}
.row-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.row-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
.row-leave-active {
  position: absolute;
  width: 100%;
}
</style>
