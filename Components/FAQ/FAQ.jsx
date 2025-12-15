"use client";

import React from "react";
import Image from "next/image";

const FAQ = () => {
  const features = [
    {
      icon: "/images/icon1.png",
      title: "مشاوره تخصصی برای خرید محصول",
      description:
        "برای خرید هر محصول با تیم دسترسی در ارتباط باشید تا بهترین انتخاب رو انجام دهید.",
    },
    {
      icon: "/images/icon2.png",
      title: "قیمت مناسب با بالاترین کیفیت",
      description:
        "گروه دسترسی در تلاش است که کالای با کیفیت را با مناسب‌ترین قیمت به دست شما برساند.",
    },
    {
      icon: "/images/icon3.png",
      title: "ارسال سریع",
      description:
        "ارسال از طریق تیپاکس، پست پیشتاز و پیک موتوری (ویژه تهران) صورت می‌گیرد.",
    },
    {
      icon: "/images/icon4.png",
      title: "امکان خرید حضوری",
      description:
        "مشتری گرامی جهت خرید حضوری می‌توانید به آدرس مندرج در پایین سایت مراجعه نمایید.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto hidden md:block p-4 mb-8">
      <h3 className="text-2xl text-center font-bold text-gray-900 mb-8">
        چرا دسترسی رو برای خرید انتخاب کنیم؟
      </h3>

      <div className="flex flex-row-reverse">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col flex-1 h-full justify-center items-center p-4">
            <div className="relative w-16 h-16 mb-2">
              <Image
                src={feature.icon}
                alt={feature.title}
                fill
                className="object-contain"
              />
            </div>
            <p className="flex-1 text-center font-bold text-gray-600 mb-2">
              {feature.title}
            </p>
            <p className="text-center text-sm text-gray-800 leading-7">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
