"use client";

import Image from "next/image";
import ProductCard from "./ProductCard";
import ProductCard2 from "./ProductCard2";
import CountdownTimer from "../Discount/CountdownTimer";

export default function Discount(){
  const products = [
    {
      image: "/images/MCDODO-HP210.jpg",
      title: "هندزفری بلوتوثی دورگردنی مک دودو مدل Mcdodo HP-0210",
      oldPrice: 2190000,
      discount: 300000,
      newPrice: 1890000,
      link: "#",
    },
    {
      image: "/images/POWEROLOGY063-11.jpg",
      title: "پاوربانک 10000 میلی آمپر 22.5 واتی مک دودو مدل Mcdodo MC-4220",
      oldPrice: 1597000,
      discount: 200000,
      newPrice: 1397000,
      link: "#",
    },
    {
      image: "/images/anker-2698-11.jpg",
      title: "شارژر دیواری 30 واتی Zolo انکر مدل Anker A2698",
      oldPrice: 1079000,
      discount: 200000,
      newPrice: 879000,
      link: "#",
    },
    {
      image: "/images/MCDODO-422-11.jpg",
      title: "پاوربانک 20000 میلی آمپر 22.5 واتی انکر مدل Anker A1647H11",
      oldPrice: 1597000,
      discount: 200000,
      newPrice: 1397000,
      link: "#",
    },
    {
      image: "/images/Anker-A1647H11-11.jpg",
      title: "ماساژور ULTRA-MINI پاورولوژی مدل Powerology SM011",
      oldPrice: 3040000,
      discount: 255000,
      newPrice: 2840000,
      link: "#",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto my-8 px-3 md:px-6 py-6 bg-gray-200 rounded-xl">
      <div className="flex justify-between items-center mb-6 px-3 md:px-6">
        <div className="hidden md:block text-lg text-gray-600">
          <CountdownTimer />
        </div>
        <h2 className="text-xl md:text-3xl font-bold text-[#757575] flex items-center gap-2" dir="rtl">
          <i className="icon-percent text-red-500">
            <Image src="/images/discount-percent-svgrepo-com.svg" alt="تخفیف" width={40} height={40} />
          </i>
          تخفیف‌های روزانه دسترسی
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:items-stretch lg:content-stretch px-6">
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <ProductCard {...products[2]} />
          <ProductCard {...products[3]} />
          <ProductCard {...products[4]} />
        </div>


        <div className="w-full lg:w-1/3">
          <ProductCard2 {...products[1]} />
        </div>

        <div className="w-full lg:w-1/3">
          <ProductCard2 {...products[0]} />
        </div>
      </div>
    </section>
  );
};


