"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

export default function HeroSlider() {
  return (
    <div className="wrapper lg:py-8 px-7 max-w-[1214px] mx-auto aspect-3/1">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        className="mySwiper w-full"
      >
        <SwiperSlide>
          <a href="#">
            <img
              src="/images/banner-dastresi-1.png"
              alt="Slide 1"
              className="w-full h-auto object-cover rounded-[30px]"
            />
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#">
            <img
              src="/images/banner-dastresi-2-min.png"
              alt="Slide 2"
              className="w-full h-auto object-cover rounded-[30px]"
            />
          </a>
        </SwiperSlide>

        <SwiperSlide>
          <a href="#">
            <img
              src="/images/banner-dastresi-4-min.png"
              alt="Slide 3"
              className="w-full h-auto object-cover rounded-[30px]"
            />
          </a>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
