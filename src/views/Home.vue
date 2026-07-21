<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import Banner from '../components/Banner.vue';
import CategoryCard from '../components/CategoryCard.vue';
import ProductCard from '../components/ProductCard.vue';
import { useProductStore } from '../stores/product';

import logo1 from '../assets/logos/1.svg';
import logo2 from '../assets/logos/2.svg';
import logo3 from '../assets/logos/3.svg';
import logo4 from '../assets/logos/4.svg';
import logo5 from '../assets/logos/5.svg';
import logo6 from '../assets/logos/6.svg';
import logo7 from '../assets/logos/7.svg';
import logo8 from '../assets/logos/8.svg';
import logo9 from '../assets/logos/9.svg';
import logo10 from '../assets/logos/10.svg';
import logo11 from '../assets/logos/11.svg';

import appPreview from '../assets/images/mobile.jpg';

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
  logo9,
  logo10,
  logo11,
];

const scrollingLogos = [...logos, ...logos];

const productStore = useProductStore();
const { categoryOptions, products, loading } = storeToRefs(productStore);
const email = ref('');
const revealObserver = ref(null);

const initRevealAnimations = () => {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  revealObserver.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.value?.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -8% 0px',
    },
  );

  elements.forEach((element) => {
    revealObserver.value?.observe(element);
  });
};

onMounted(() => {
  productStore.fetchCategories();
  productStore.fetchProducts();
  initRevealAnimations();
});

onBeforeUnmount(() => {
  revealObserver.value?.disconnect();
});

const handleNewsletterSubmit = () => {
  if (email.value) {
    // Handle newsletter signup
    email.value = '';
  }
};

const features = [
  {
    icon: 'fas fa-truck',
    title: 'Free Shipping',
    description: 'On orders over $50',
  },
  {
    icon: 'fas fa-lock',
    title: 'Secure Payment',
    description: 'Your data is protected',
  },
  {
    icon: 'fas fa-undo',
    title: 'Easy Returns',
    description: '30-day return policy',
  },
  {
    icon: 'fas fa-headset',
    title: '24/7 Support',
    description: 'We are always here',
  },
];

const testimonials = [
  {
    name: 'Kim Jong Un',
    role: 'Verified Buyer',
    comment:
      'Great product quality and excellent service. The phone arrived quickly and works perfectly.',
    rating: 5,
    icon: 'fas fa-user-circle',
  },
  {
    name: 'Vladimir Putin',
    role: 'Verified Buyer',
    comment:
      'Excellent phone quality and fast delivery. The product arrived in perfect condition.',
    rating: 5,
    icon: 'fas fa-user-circle',
  },
  {
    name: 'Xi Jinping',
    role: 'Verified Buyer',
    comment:
      'Excellent product quality and smooth shopping experience. The phone arrived safely and works perfectly.',
    rating: 5,
    icon: 'fas fa-user-circle',
  },
];

const dealsOfDay = [
  {
    title: 'New Phones',
    discount: 'Up to 30% OFF',
    icon: 'fas fa-mobile-alt',
  },
  {
    title: 'Accessories',
    discount: 'Buy 2 Get 1',
    icon: 'fas fa-headphones',
  },
  {
    title: 'Premium Cases',
    discount: 'Extra 20% OFF',
    icon: 'fas fa-shield-alt',
  },
];
</script>

<template>
  <div class="bg-white dark:bg-slate-950">
    <!-- Banner -->
    <Banner />

    <!-- Features Section -->
    <section
      data-reveal
      class="reveal-item reveal-up border-b border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="(feature, idx) in features"
            :key="idx"
            class="flex flex-col items-center text-center transition-transform duration-300 hover:scale-105"
          >
            <div class="mb-3 text-4xl text-[#123e72] dark:text-[#7dd3fc]">
              <i :class="feature.icon"></i>
            </div>
            <h3 class="font-semibold text-slate-900 dark:text-white">
              {{ feature.title }}
            </h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section
      data-reveal
      class="reveal-item reveal-up py-16 sm:py-20 bg-slate-50 dark:bg-[#020617]"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div
          class="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div class="max-w-2xl">
            <p
              class="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#123e72] dark:text-[#7dd3fc]"
            >
              <i class="fas fa-layer-group"></i>
              Browse Collection
            </p>

            <h2
              class="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
            >
              Shop by Category
            </h2>

            <p class="mt-3 text-slate-600 dark:text-slate-400">
              Explore smartphones, accessories, and premium tech products from
              top brands.
            </p>
          </div>

          <RouterLink
            to="/products"
            class="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123e72] px-6 py-2.5 font-semibold text-white transition-all duration-500 hover:bg-[#0b2a52] hover:shadow-lg dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            <span class="text-white">Shop now</span>

            <i
              class="fas fa-arrow-right text-sm transition-transform text-white duration-300 group-hover:translate-x-1"
            ></i>
          </RouterLink>
        </div>

        <!-- Categories -->
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CategoryCard
            v-for="category in categoryOptions"
            :key="category.slug"
            :category="category"
            class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 dark:bg-slate-900"
          />
        </div>
      </div>
    </section>

    <!-- New Arrivals Section -->
    <section
      data-reveal
      class="reveal-item reveal-up bg-slate-50 py-16 dark:bg-slate-900 sm:py-20"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          class="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div class="max-w-2xl">
            <p
              class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
            >
              Featured Products
            </p>
            <h2
              class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
            >
              Latest & Greatest
            </h2>
            <p class="mt-2 text-slate-600 dark:text-slate-400">
              Check out our newest arrivals and best-selling phones
            </p>
          </div>
          <RouterLink
            to="/products"
            class="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123e72] px-6 py-2.5 font-semibold text-white transition-all duration-500 hover:bg-[#0b2a52] hover:shadow-lg dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            <span class="text-white">Browse All</span>

            <i
              class="fas fa-arrow-right text-sm transition-transform text-white duration-300 group-hover:translate-x-1"
            ></i>
          </RouterLink>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="space-y-4">
          <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="i in 8"
              :key="i"
              class="h-80 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700"
            ></div>
          </div>
        </div>

        <!-- Products Grid -->
        <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            v-for="product in products.slice(0, 8)"
            :key="product.id"
            :product="product"
            class="transition-all duration-300 hover:shadow-lg"
          />
        </div>
      </div>
    </section>
    <!-- slide logo -->
    <section class="py-12 bg-gray-100">
      <div
        class="mx-auto w-[90%] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]"
      >
        <div class="flex w-max animate-logo-scroll">
          <div
            v-for="(logo, index) in scrollingLogos"
            :key="index"
            class="mr-8 flex-shrink-0"
          >
            <img
              :src="logo"
              :alt="`Logo ${index + 1}`"
              class="h-12 w-auto opacity-70 transition duration-300 hover:opacity-100"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section data-reveal class="reveal-item reveal-up py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="mb-12 text-center">
          <p
            class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
          >
            Limited Time Offers
          </p>

          <h2
            class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            Featured Deals Today
          </h2>
        </div>

        <!-- Cards -->
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="(deal, index) in dealsOfDay"
            :key="deal.title"
            data-reveal
            :class="[
              'reveal-item reveal-up group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900',
              index === 0 ? 'delay-1' : index === 1 ? 'delay-2' : 'delay-3',
            ]"
          >
            <!-- Hover Background -->
            <div
              class="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-blue-100 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:from-blue-900/20 dark:to-transparent"
            ></div>

            <div class="relative z-10">
              <!-- Icon -->
              <div
                class="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-[#123e72] text-3xl text-white shadow-md transition-transform duration-500 group-hover:scale-110 dark:bg-blue-600"
              >
                <i :class="deal.icon"></i>
              </div>

              <!-- Title -->
              <h3 class="text-2xl font-bold text-slate-900 dark:text-white">
                {{ deal.title }}
              </h3>

              <!-- Discount -->
              <p
                class="mt-3 text-lg font-medium text-slate-600 dark:text-slate-300"
              >
                {{ deal.discount }}
              </p>

              <!-- Button -->
              <RouterLink
                to="/products"
                class="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123e72] px-6 py-2.5 font-semibold text-white transition-all duration-500 hover:bg-[#0b2a52] hover:shadow-lg dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <span class="text-white">Shop Now</span>

                <i
                  class="fas fa-arrow-right text-sm transition-transform text-white duration-300 group-hover:translate-x-1"
                ></i>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Deals Section -->

    <!-- Testimonials Section -->
    <section
      data-reveal
      class="reveal-item reveal-up bg-slate-50 py-16 dark:bg-slate-900 sm:py-20"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 text-center">
          <p
            class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
          >
            Customer Love
          </p>
          <h2
            class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            What Our Customers Say
          </h2>
        </div>

        <div class="grid gap-8 md:grid-cols-3">
          <div
            v-for="(testimonial, idx) in testimonials"
            :key="idx"
            data-reveal
            class="reveal-item reveal-up delay-1 rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
          >
            <div class="mb-4 flex items-center gap-1">
              <i
                v-for="star in 5"
                :key="star"
                class="fas fa-star text-yellow-400"
              ></i>
            </div>
            <p class="mb-4 text-slate-700 dark:text-slate-300">
              "{{ testimonial.comment }}"
            </p>
            <div class="flex items-center gap-3">
              <div class="text-4xl text-[#123e72] dark:text-[#7dd3fc]">
                <i :class="testimonial.icon"></i>
              </div>
              <div>
                <p class="font-semibold text-slate-900 dark:text-white">
                  {{ testimonial.name }}
                </p>
                <p class="text-sm text-slate-600 dark:text-slate-400">
                  {{ testimonial.role }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section
      data-reveal
      class="reveal-item reveal-scale bg-gradient-to-r from-[#123e72] to-[#061a33] py-16 dark:from-[#1e40af] dark:to-[#0f172a] sm:py-20"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div class="text-5xl font-bold text-white">50K+</div>
            <p class="mt-2 text-blue-100">Happy Customers</p>
          </div>
          <div>
            <div class="text-5xl font-bold text-white">100K+</div>
            <p class="mt-2 text-blue-100">Products Sold</p>
          </div>
          <div>
            <div class="text-5xl font-bold text-white">30</div>
            <p class="mt-2 text-blue-100">Phone Models</p>
          </div>
          <div>
            <div class="text-5xl font-bold text-white">24/7</div>
            <p class="mt-2 text-blue-100">Customer Support</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Download App Section -->
    <section data-reveal class="reveal-item reveal-up py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-2">
          <div class="flex flex-col justify-center">
            <p
              class="text-sm font-bold uppercase tracking-[0.16em] text-[#123e72] dark:text-[#7dd3fc]"
            >
              Mobile App
            </p>
            <h2
              class="mt-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl"
            >
              Download Our App
            </h2>
            <p class="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Get exclusive deals, fast checkout, and track your orders on the
              go.
            </p>

            <div class="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                class="flex items-center justify-center gap-3 rounded-lg border-2 border-slate-300 bg-slate-900 px-6 py-3 font-semibold text-white transition-all duration-200 hover:border-slate-900 hover:bg-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <i class="fab fa-apple text-xl"></i>
                App Store
              </button>
              <button
                class="flex items-center justify-center gap-3 rounded-lg border-2 border-slate-300 bg-slate-900 px-6 py-3 font-semibold text-white transition-all duration-200 hover:border-slate-900 hover:bg-slate-800 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <i class="fab fa-google-play text-xl"></i>
                Google Play
              </button>
            </div>
          </div>

          <div class="flex items-center justify-center">
            <div>
              <div class="flex h-[500px] items-center justify-center bg-white">
                <img
                  :src="appPreview"
                  alt="Mobile App Preview"
                  class="h-full w-auto rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
