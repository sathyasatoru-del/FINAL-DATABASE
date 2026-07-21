<script setup>
import smey from '../assets/images/smey.jpg';
import both from '../assets/images/both.jpg';
import sathya from '../assets/images/sathya.jpg';
import rith from '../assets/images/rith.jpg';
const stats = [
  {
    title: '50K+',
    subtitle: 'Happy Customers',
    icon: 'fas fa-users',
  },
  {
    title: '500+',
    subtitle: 'Phones Available',
    icon: 'fas fa-mobile-alt',
  },
  {
    title: '25+',
    subtitle: 'Top Brands',
    icon: 'fas fa-tags',
  },
  {
    title: '2 YEARS',
    subtitle: 'Trusted Experience',
    icon: 'fas fa-award',
  },
];

const features = [
  {
    title: 'Latest Smartphones',
    description:
      'Discover the newest iPhone, Samsung, Xiaomi, Google Pixel, and many more.',
    icon: 'fas fa-mobile-screen-button',
  },
  {
    title: 'Best Prices',
    description: 'Competitive pricing with exclusive promotions every week.',
    icon: 'fas fa-dollar-sign',
  },
  {
    title: 'Fast Delivery',
    description: 'Quick and secure nationwide shipping for every purchase.',
    icon: 'fas fa-truck-fast',
  },
  {
    title: 'Warranty',
    description:
      'All products include official warranty and professional support.',
    icon: 'fas fa-shield-halved',
  },
  {
    title: 'Secure Payment',
    description: 'Protected online payments with multiple payment options.',
    icon: 'fas fa-credit-card',
  },
  {
    title: '24/7 Support',
    description: 'Friendly customer support whenever you need assistance.',
    icon: 'fas fa-headset',
  },
];

const team = [
  {
    name: 'YANG REAKSMEY',
    role: 'Front-end Dev',
    image: smey,
  },
  {
    name: 'MENG CHANTRAKBOTH',
    role: 'Back-end Dev',
    image: both,
  },
  {
    name: 'ROS MONYCHEYSATTIA',
    role: 'Frond-end Dev',
    image: sathya,
  },
  {
    name: 'SAMNANG THARITH',
    role: 'QA & Testing',
    image: rith,
  },
];
</script>

<template>
  <div class="bg-gray-50">
    <!-- Hero -->
    <section
      class="relative overflow-hidden bg-gradient-to-r from-[#123e72] to-[#0a2342] text-white"
    >
      <div class="absolute inset-0 opacity-10">
        <div
          class="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white blur-3xl"
        ></div>
      </div>

      <div
        class="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center"
      >
        <h1 class="text-5xl font-extrabold">About Our Phone Shop</h1>

        <p class="mt-6 max-w-2xl text-lg text-blue-100">
          Your trusted destination for premium smartphones, accessories,
          competitive prices, and exceptional customer service.
        </p>

        <RouterLink
          to="/products"
          class="mt-10 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-[#123e72] transition hover:scale-105"
        >
          <span class="text-black">Explore Products</span>
        </RouterLink>
      </div>
    </section>

    <!-- About -->
    <section class="mx-auto max-w-7xl px-6 py-20">
      <div class="grid gap-14 lg:grid-cols-2">
        <div>
          <span
            class="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-[#123e72]"
          >
            Who We Are
          </span>

          <h2 class="mt-5 text-4xl font-bold text-gray-900">
            Your Trusted Smartphone Partner
          </h2>

          <p class="mt-6 leading-8 text-gray-600">
            We provide authentic smartphones from the world's leading brands.
            Our goal is to deliver quality products, affordable pricing,
            outstanding customer service, and a seamless shopping experience.
          </p>

          <p class="mt-4 leading-8 text-gray-600">
            Whether you're upgrading your device or buying your first
            smartphone, we help you find the perfect match.
          </p>
        </div>

        <div class="rounded-3xl bg-white p-8 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
            class="h-full w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>

    <!-- Features -->

    <section class="bg-white py-20">
      <div class="mx-auto max-w-7xl px-6">
        <div class="text-center">
          <h2 class="text-4xl font-bold">Why Choose Us</h2>

          <p class="mt-3 text-gray-500">
            Everything you need in one smartphone store.
          </p>
        </div>

        <div class="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="item in features"
            :key="item.title"
            class="rounded-2xl border bg-gray-50 p-8 transition hover:-translate-y-2 hover:shadow-xl"
          >
            <div
              class="flex h-16 w-16 items-center justify-center rounded-xl bg-[#123e72] text-white"
            >
              <i :class="item.icon" class="text-2xl"></i>
            </div>

            <h3 class="mt-6 text-xl font-bold">
              {{ item.title }}
            </h3>

            <p class="mt-3 text-gray-600">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->

    <section class="bg-[#123e72] py-20 text-white">
      <div class="mx-auto max-w-7xl px-6">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="stat in stats" :key="stat.title" class="text-center">
            <i :class="stat.icon" class="mb-5 text-4xl"></i>

            <h3 class="text-5xl font-bold">
              {{ stat.title }}
            </h3>

            <p class="mt-3 text-blue-100">
              {{ stat.subtitle }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission -->

    <section class="mx-auto max-w-7xl px-6 py-20">
      <div class="rounded-3xl bg-gradient-to-r from-blue-50 to-white p-12">
        <h2 class="text-4xl font-bold">Our Mission</h2>

        <p class="mt-6 text-lg leading-8 text-gray-600">
          To make premium smartphone technology accessible to everyone through
          genuine products, fair pricing, fast delivery, and excellent customer
          service.
        </p>
      </div>
    </section>

    <!-- Team -->

    <section class="bg-white py-20">
      <div class="mx-auto max-w-7xl px-6">
        <div class="text-center">
          <h2 class="text-4xl font-bold">Meet Our Team</h2>
        </div>

        <div class="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="person in team"
            :key="person.name"
            class="overflow-hidden rounded-3xl bg-gray-50 shadow-lg transition hover:-translate-y-2"
          >
            <img :src="person.image" class="h-80 w-full object-cover" />

            <div class="p-6 text-center">
              <h3 class="text-xl font-bold">
                {{ person.name }}
              </h3>

              <p class="mt-2 text-[#123e72]">
                {{ person.role }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->

    <section
      class="bg-gradient-to-r from-[#123e72] to-[#061a33] py-20 text-center text-white"
    >
      <div class="mx-auto max-w-3xl px-6">
        <h2 class="text-4xl font-bold">Ready to Upgrade Your Smartphone?</h2>

        <p class="mt-5 text-blue-100">
          Browse our latest collection and discover amazing deals today.
        </p>

        <RouterLink
          to="/products"
          class="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-[#123e72] transition hover:scale-105"
        >
          <span class="text-black">Shop Now</span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
