<template>
  <div class="min-h-screen bg-[#F6F7FB]">
    <div class="max-w-7xl mx-auto p-6 md:p-10 space-y-8">
      <!-- Header -->
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <div class="flex items-center gap-2.5">
            <div
              class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-4.5 h-4.5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="6" width="18" height="12" rx="2" />
                <path d="M3 10h18" />
              </svg>
            </div>
            <h1
              class="text-2xl md:text-[28px] font-semibold tracking-tight text-[#12131A]"
            >
              Banner Manager
            </h1>
          </div>
          <p class="text-[#6B7280] mt-1.5 ml-10.5 text-[15px]">
            Manage promotional banners displayed on the homepage.
          </p>
        </div>

        <button
          class="group inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 transition-all hover:shadow-md hover:shadow-indigo-600/25 hover:-translate-y-0.5"
          @click="openAddModal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Banner
        </button>
      </div>

      <!-- Statistics -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          v-for="stat in stats"
          :key="stat.label"
          class="relative overflow-hidden bg-white rounded-2xl border p-5 text-left transition-all hover:shadow-md hover:shadow-slate-200/60"
          :class="
            statusFilter === stat.filterValue
              ? 'border-indigo-300 ring-2 ring-indigo-100'
              : 'border-[#E4E7EE]'
          "
          @click="
            statusFilter =
              statusFilter === stat.filterValue
                ? 'All statuses'
                : stat.filterValue
          "
        >
          <div
            class="absolute left-0 top-0 bottom-0 w-1"
            :style="{ backgroundColor: stat.color }"
          />
          <div class="flex items-start justify-between pl-2">
            <div>
              <h3
                class="text-[13px] font-medium text-[#6B7280] uppercase tracking-wide"
              >
                {{ stat.label }}
              </h3>
              <p
                class="text-3xl font-semibold mt-2 font-mono tabular-nums"
                :style="{ color: stat.textColor }"
              >
                {{ stat.value }}
              </p>
            </div>
            <span
              v-if="stat.live && stat.value > 0"
              class="relative flex h-2.5 w-2.5 mt-1.5"
            >
              <span
                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"
              />
              <span
                class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"
              />
            </span>
          </div>
        </button>
      </div>

      <!-- Search + Filter -->
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="relative flex-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4.5 h-4.5 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            v-model="searchQuery"
            class="w-full bg-white border border-[#E4E7EE] rounded-xl pl-10 pr-9 py-2.5 text-[15px] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            placeholder="Search banners..."
          />
          <button
            v-if="searchQuery"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#374151]"
            @click="searchQuery = ''"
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

        <div class="relative sm:w-48">
          <select
            v-model="statusFilter"
            class="w-full appearance-none bg-white border border-[#E4E7EE] rounded-xl pl-4 pr-9 py-2.5 text-[15px] outline-none transition-colors focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 cursor-pointer"
          >
            <option>All statuses</option>
            <option>Live</option>
            <option>Paused</option>
            <option>Draft</option>
            <option>Expired</option>
          </select>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4 text-[#9CA3AF] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>

      <!-- Banner List -->
      <div class="bg-white rounded-2xl border border-[#E4E7EE] overflow-hidden">
        <div
          class="px-5 py-4 border-b border-[#E4E7EE] flex items-center justify-between"
        >
          <h2 class="font-semibold text-[#12131A]">All Banners</h2>
          <span class="text-[13px] text-[#6B7280]"
            >{{ filteredBanners.length }} of {{ banners.length }}</span
          >
        </div>
        <BannerManagerList
          :banners="filteredBanners"
          @duplicate="handleDuplicate"
          @delete="handleDelete"
          @edit="openEditModal"
          @preview="(b) => (previewBanner = b)"
          @status-change="handleStatusChange"
        />
      </div>

      <!-- Upload -->
      <div
        class="group relative border-2 border-dashed rounded-2xl p-12 text-center bg-white transition-colors"
        :class="
          isDragging
            ? 'border-indigo-400 bg-indigo-50/50'
            : 'border-[#D9DCE5] hover:border-indigo-300 hover:bg-indigo-50/30'
        "
        @dragover.prevent="isDragging = true"
        @dragleave.prevent="isDragging = false"
        @drop.prevent="onDrop"
      >
        <template v-if="!uploadedPreview">
          <div
            class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
              <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" />
            </svg>
          </div>
          <h2 class="font-semibold text-lg text-[#12131A]">Upload Banner</h2>
          <p class="text-[#6B7280] mt-1 text-[15px]">
            Drag and drop, or browse. Recommended: 1920 × 480 · PNG or JPG
          </p>

          <button
            class="mt-6 border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
            @click="fileInput.click()"
          >
            Browse Image
          </button>
        </template>

        <template v-else>
          <div
            class="relative w-full max-w-md mx-auto h-40 rounded-xl overflow-hidden ring-1 ring-black/5"
          >
            <img
              :src="uploadedPreview"
              alt=""
              class="w-full h-full object-cover"
            />
            <button
              class="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-lg bg-black/50 hover:bg-black/65 text-white transition-colors"
              @click="clearUpload"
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
          <p class="text-[#6B7280] mt-3 text-[13px]">{{ uploadedFileName }}</p>

          <div class="flex items-center justify-center gap-3 mt-5">
            <button
              class="border border-[#D9DCE5] text-[#374151] hover:bg-slate-50 font-medium px-4 py-2 rounded-xl transition-colors"
              @click="fileInput.click()"
            >
              Replace
            </button>
            <button
              class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-xl transition-colors"
              @click="useUploadedImage"
            >
              Use as new banner
            </button>
          </div>
        </template>

        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="hidden"
          @change="onFileSelected"
        />
      </div>
    </div>

    <BannerFormModal
      v-if="formModalOpen"
      :banner="editingBanner"
      :initial-image="pendingImage"
      @save="saveBanner"
      @close="closeFormModal"
    />
    <BannerPreviewModal
      v-if="previewBanner"
      :banner="previewBanner"
      @close="previewBanner = null"
    />
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import BannerManagerList from "./BannerManagerList.vue";
import BannerFormModal from "./BannerFormModal.vue";
import BannerPreviewModal from "./BannerPreviewModal.vue";

const banners = ref([
  {
    id: 1,
    title: "Summer Sale",
    description: "Up to 30% OFF on smartphones",
    start: "Jul 1",
    end: "Jul 31",
    status: "Live",
    priority: "High",
    color: "linear-gradient(to right,#2563eb,#7c3aed)",
  },
  {
    id: 2,
    title: "iPhone 15 Series",
    description: "Now Available",
    start: "Jun 15",
    end: "Aug 15",
    status: "Live",
    priority: "Medium",
    color: "#334155",
  },
  {
    id: 3,
    title: "Trade-In Program",
    description: "Exchange your old phone",
    start: "May 1",
    end: "Jun 30",
    status: "Paused",
    priority: "Low",
    color: "#059669",
  },
]);

// Search + filter
const searchQuery = ref("");
const statusFilter = ref("All statuses");

const filteredBanners = computed(() =>
  banners.value.filter((b) => {
    const q = searchQuery.value.trim().toLowerCase();
    const matchesSearch =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q);
    const matchesStatus =
      statusFilter.value === "All statuses" || b.status === statusFilter.value;
    return matchesSearch && matchesStatus;
  }),
);

// Stats derived live from banner data, and double as quick filter buttons
const stats = computed(() => [
  {
    label: "Total",
    value: banners.value.length,
    color: "#6366F1",
    textColor: "#12131A",
    filterValue: "All statuses",
  },
  {
    label: "Live",
    value: banners.value.filter((b) => b.status === "Live").length,
    color: "#10B981",
    textColor: "#059669",
    live: true,
    filterValue: "Live",
  },
  {
    label: "Paused",
    value: banners.value.filter((b) => b.status === "Paused").length,
    color: "#F59E0B",
    textColor: "#D97706",
    filterValue: "Paused",
  },
  {
    label: "Expired",
    value: banners.value.filter((b) => b.status === "Expired").length,
    color: "#EF4444",
    textColor: "#DC2626",
    filterValue: "Expired",
  },
]);

// Add / edit modal
const formModalOpen = ref(false);
const editingBanner = ref(null);

function openAddModal() {
  editingBanner.value = null;
  pendingImage.value = null;
  formModalOpen.value = true;
}
function openEditModal(banner) {
  editingBanner.value = banner;
  formModalOpen.value = true;
}
function closeFormModal() {
  formModalOpen.value = false;
  editingBanner.value = null;
}
function saveBanner(data) {
  if (editingBanner.value) {
    const idx = banners.value.findIndex((b) => b.id === editingBanner.value.id);
    banners.value[idx] = { ...editingBanner.value, ...data };
  } else {
    banners.value.unshift({ id: Date.now(), ...data });
  }
  closeFormModal();
}

// List actions
function handleDuplicate(id) {
  const source = banners.value.find((b) => b.id === id);
  if (!source) return;
  const copy = {
    ...source,
    id: Date.now(),
    title: `${source.title} (Copy)`,
    status: "Draft",
  };
  banners.value.splice(banners.value.indexOf(source) + 1, 0, copy);
}
function handleDelete(id) {
  banners.value = banners.value.filter((b) => b.id !== id);
}
function handleStatusChange(id, status) {
  const b = banners.value.find((b) => b.id === id);
  if (b) b.status = status;
}

// Preview modal
const previewBanner = ref(null);

// Upload dropzone
const fileInput = ref(null);
const isDragging = ref(false);
const uploadedFileName = ref("");
const uploadedPreview = ref(null); // data URL, what actually renders the thumbnail
const pendingImage = ref(null); // handed to the add modal when "Use as new banner" is clicked

function readFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  uploadedFileName.value = file.name;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedPreview.value = reader.result;
  };
  reader.readAsDataURL(file);
}
function onFileSelected(e) {
  readFile(e.target.files?.[0]);
}
function onDrop(e) {
  isDragging.value = false;
  readFile(e.dataTransfer.files?.[0]);
}
function clearUpload() {
  uploadedPreview.value = null;
  uploadedFileName.value = "";
  if (fileInput.value) fileInput.value.value = "";
}
function useUploadedImage() {
  editingBanner.value = null;
  pendingImage.value = uploadedPreview.value;
  formModalOpen.value = true;
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap");

div {
  font-family: "Inter", ui-sans-serif, system-ui, sans-serif;
}
.font-mono {
  font-family: "JetBrains Mono", ui-monospace, monospace;
}
</style>
