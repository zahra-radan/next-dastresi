"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { articles } from "./ArticlesData";
import Image from "next/image";

const LatestArticles = () => {
  return (
    <section className="max-w-7xl mx-auto mt-12 pb-16 px-6 rounded-xl" dir="rtl">

      <div className="lg:flex w-full justify-between items-center px-6 mb-6">
        <span className="text-2xl text-right font-bold text-gray-800">
          آخرین مقالات
        </span>
        <a
          href="/blog"
          className="hidden lg:flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
        >
          <span className="text-sm hidden md:block">ورود به بلاگ</span>
        </a>
      </div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        slidesPerView={1}
        spaceBetween={20}
        loop={true}
        breakpoints={{
          640: { slidesPerView: 1 }, 
          768: { slidesPerView: 2 }, 
          1024: { slidesPerView: 3 }, 
          1280: { slidesPerView: 4 }, 
        }}
        className="pb-10 rounded-xl"
      >
        {articles.map((article) => (
          <SwiperSlide key={article.id}>
            <a
              href={article.link}
              className="flex flex-col mx-auto justify-center lg:justify-between my-2 rounded-xl bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 w-full h-full overflow-hidden"
            >
              <div className="flex flex-col">
                <div className="relative w-full h-48 md:h-52 lg:h-56">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-around flex-1 text-center px-2 pb-3">
                  <h3 className="leading-7 text-xs md:text-sm overflow-hidden h-16 flex items-center justify-center hover:text-blue-700">
                    {article.title}
                  </h3>
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
};

export default LatestArticles;
