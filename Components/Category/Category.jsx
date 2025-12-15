"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

import Image from "next/image";


const categories = [
  { image: "/images/cable.png", alt: "کابل شارژ", link: "/products/Charging-Cable" },
  { image: "/images/adaptor.png", alt: "آداپتور و شارژر", link: "/products/Charger" },
  { image: "/images/POWEROLOGY063-11.jpg", alt: "پاوربانک و جامپ استارتر", link: "/products/PowerBank" },
  { image: "/images/handsfree.png", alt: "هندزفری و هدست، میکروفون", link: "/products/headset" },
  { image: "/images/Holder-negahdarande.png", alt: "هولدر و نگهدارنده", link: "/products/holders" },
  { image: "/images/adaptor.png", alt: "کابل - مبدل - رابط", link: "/products/132" },
  { image: "/images/battery.png", alt: "باتری و شارژر", link: "/products/battery" },
  { image: "/images/gaming.png", alt: "کنسول بازی و لوازم جانبی", link: "/products/177" },
];

export default function Category() {
  return (
    <section className="max-w-7xl mx-auto p-4 mb-8 xl:rounded-xl">
      <h3 className="text-2xl text-center font-bold text-black-87 mb-4">
        دسته‌بندی‌های منتخب
      </h3>

      <Swiper
        slidesPerView={2}
        spaceBetween={10}
        navigation={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 3, spaceBetween: 15 },
          768: { slidesPerView: 5, spaceBetween: 20 },
          1024: { slidesPerView: 6, spaceBetween: 25 },
        }}
        modules={[Navigation, Autoplay]}
      >
        {categories.map((cat, index) => (
          <SwiperSlide key={index}>
            <a href={cat.link} className="w-50 flex justify-center">
              <Image
                src={cat.image}
                alt={cat.alt}
                width={200}
                height={200}
                className="mx-auto shrink-0"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
