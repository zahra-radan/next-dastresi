"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { bestSellers } from "./ProductsBestseller";

const Bestseller = () => {
  return (
    <section className="max-w-7xl mx-auto py-8 mb-8 xl:rounded-xl bg-gray-200">
      <div className="lg:flex justify-between items-center mb-6 px-6">
        <h6 className="hidden lg:block text-gray-500 text-sm">
          مشاهده همه محصولات
        </h6>
        <h3 className="block text-xl text-right font-bold text-[#757575]">
          پرفروش‌ ترین محصولات
        </h3>
      </div>

      <div className="px-6">
        <Swiper
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 20, navigation: false },
            640: { slidesPerView: 2, spaceBetween: 20, navigation: false },
            768: { slidesPerView: 3, spaceBetween: 20, navigation: true },
            1024: { slidesPerView: 3, spaceBetween: 20, navigation: true },
            1280: { slidesPerView: 4, spaceBetween: 20, navigation: true },
          }}
          navigation={true}
          className="mySwiper"
        >
          {bestSellers.map((product) => (
            <SwiperSlide key={product.id}>
              <a href={product.link} className="flex justify-center">
                <div className="flex flex-col rounded-xl bg-white shadow hover:shadow-lg transition-shadow w-[290px] h-[380px] relative">
                  <span
                    className="w-3 h-3 absolute top-2 left-2 rounded-full border border-gray-300"
                    style={{
                      backgroundColor:
                        product.status === "sold-out" ? "#FF0000" : "#000000",
                    }}
                  />

                  <div className="relative w-full h-[250px]">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-contain rounded-t-xl"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-around p-2">
                    {product.category && (
                      <span className="text-xs font-medium text-[#A3A3A3] mb-1 hidden md:block text-center">
                        {product.category}
                      </span>
                    )}

                    <h3
                      className={`text-xs text-center leading-5 text-black-50 overflow-hidden transition-all duration-300 ${
                        product.status === "sold-out" ? "mb-14" : "mb-2"
                      }`}
                    >
                      {product.title}
                    </h3>

                    {product.oldPrice && (
                      <div className="text-gray-light line-through text-xs text-left mt-1">
                        {product.oldPrice.toLocaleString()} تومان
                      </div>
                    )}

                    {product.price && (
                      <div className="text-color font-bold text-blue-700 text-sm mt-1">
                        <span className="text-gray-700 font-light text-sm">
                          تومان
                        </span>{" "}
                        {product.price.toLocaleString()}
                      </div>
                    )}
                  </div>

                  {product.status === "sold-out" && (
                    <div className="absolute bottom-0 w-full p-4 flex items-center justify-center border-t border-gray bg-red-100 text-red-800 text-sm rounded-b-xl">
                      ناموجود
                    </div>
                  )}
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Bestseller;
