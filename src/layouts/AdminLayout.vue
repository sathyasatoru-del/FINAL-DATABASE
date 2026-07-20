<script setup>
import AdminSidebar from "../components/admin/AdminSidebar.vue";
</script>

<template>
  <div class="bg-[#f5f7fb]">
    <!-- Sidebar -->
    <AdminSidebar />

    <!-- Main Content -->
    <main class="ml-[280px] h-screen overflow-y-auto p-6">
      <router-view />
    </main>
  </div>
</template>
