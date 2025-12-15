"use client";


import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";

const brands = [
  { id: 1, name: "انکر", image: "/images/logo1anker.jpg", link: "/brands/anker" },
  { id: 2, name: "آینوبن", image: "/images/logo2inoben.jpg", link: "/brands/inoben" },
  { id: 3, name: "راوپاور", image: "/images/logo3ravpower.jpg", link: "/brands/ravpower" },
  { id: 4, name: "مک دودو", image: "/images/logo4mcdodo.jpg", link: "/brands/mcdodo" },
  { id: 5, name: "کملیون", image: "/images/logo5calemion.jpg", link: "/products?brands[0]=21" },
  { id: 6, name: "پاورولوژی", image: "/images/logo6powerology.jpg", link: "/brands/powerology" },
  { id: 7, name: "ایس فست", image: "/images/logo7acefast.jpg", link: "/brands/AceFast" },
];

const MehboobBrands = () => {
  return (
    <section className="max-w-7xl mx-auto mb-4 px-4">

      <div className="flex flex-row items-center relative mb-3">
        <div className="flex flex-1 flex-col">
          <div className="flex justify-end mb-2">
            <span className="lg:text-2xl text-center font-bold text-gray-800">
              محبوب ترین برندها
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center rounded-xl mx-auto">
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          navigation={true}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            426: { slidesPerView: 6 },
            769: { slidesPerView: 6 },
            1280: { slidesPerView: 6 },
          }}
          modules={[Navigation, Autoplay]}
        >
          {brands.map((brand) => (
            <SwiperSlide key={brand.id}>
              <a
                href={brand.link}
                className="flex flex-col items-center p-2 justify-center rounded-xl shadow-md bg-white my-4 hover:shadow-lg transition"
              >
                <div className="relative w-24 h-24">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MehboobBrands;
