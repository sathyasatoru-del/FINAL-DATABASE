<template>
  <swiper
    :spaceBetween="30"
    :centeredSlides="true"
    :autoplay="{
      delay: 2500,
      disableOnInteraction: false,
    }"
    :pagination="{
      clickable: true,
    }"
    :navigation="true"
    :modules="modules"
    @autoplayTimeLeft="onAutoplayTimeLeft"
    class="mySwiper"
  >

    <swiper-slide
      v-for="(slide, index) in slides"
      :key="index"
    >
      <div
        class="relative h-96 w-full overflow-hidden rounded-xl bg-cover bg-center"
        :style="{
          backgroundImage: `url(${slide.image})`
        }"
      >

        <!-- overlay -->
        <div class="absolute inset-0 bg-black/40"></div>


        <div class="relative z-10 flex h-full items-center px-10">
          <div class="text-left">

            <h1 class="text-4xl font-bold text-white">
              {{ slide.title }}
            </h1>

            <p class="mt-3 text-white/80">
              {{ slide.desc }}
            </p>


            <RouterLink
              to="/products"
              class="mt-5 inline-block rounded-lg bg-[#123e72] px-5 py-3 font-semibold text-[#123e72] transition hover:bg-black"
            >
              <span class="text-white">Shop Now</span>
            </RouterLink>

          </div>
        </div>

      </div>
    </swiper-slide>


    <template #container-end>
      <div class="autoplay-progress">
        <svg viewBox="0 0 48 48" ref="progressCircle">
          <circle cx="24" cy="24" r="20"></circle>
        </svg>

        <span ref="progressContent"></span>
      </div>
    </template>

  </swiper>
</template>


<script>
import { ref } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import {
  Autoplay,
  Pagination,
  Navigation
} from "swiper/modules";


export default {

  components:{
    Swiper,
    SwiperSlide,
  },


  setup(){

    const progressCircle = ref(null);
    const progressContent = ref(null);


    const slides = [
      {
        title:"Latest iPhone Collection",
        desc:"Discover the newest smartphones",
        image:"https://www.ztedevices.com.my/storage/products/86/2f49769c737be0e1c312bde34abb347c.jpg"
      },

      {
        title:"Samsung Galaxy Series",
        desc:"Powerful performance with premium design",
        image:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c"
      },

      {
        title:"Gaming Phones",
        desc:"High performance devices for gamers",
        image:"https://cdn.mos.cms.futurecdn.net/PkBshAgGzPYXpEGucVr5kg.jpg"
      }
    ];



    const onAutoplayTimeLeft = (s,time,progress)=>{

      if(progressCircle.value){

        progressCircle.value.style.setProperty(
          "--progress",
          1-progress
        );

      }


      if(progressContent.value){

        progressContent.value.textContent =
        `${Math.ceil(time/1000)}s`;

      }

    };


    return{
      slides,
      modules:[
        Autoplay,
        Pagination,
        Navigation
      ],

      progressCircle,
      progressContent,
      onAutoplayTimeLeft
    };

  }

}

</script>


<style scoped>

.swiper{
  width:100%;
  height:100%;
}


.autoplay-progress{

  position:absolute;
  right:16px;
  bottom:16px;
  z-index:10;

  width:48px;
  height:48px;

  display:flex;
  align-items:center;
  justify-content:center;

  font-weight:bold;
  color:white;

}


.autoplay-progress svg{

  --progress:0;

  position:absolute;

  width:100%;
  height:100%;

  stroke-width:4px;
  stroke:white;

  fill:none;

  stroke-dashoffset:
  calc(125.6px * (1 - var(--progress)));

  stroke-dasharray:125.6;

  transform:rotate(-90deg);

}

</style>