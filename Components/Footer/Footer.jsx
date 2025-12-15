"use client";

import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer dir="rtl" className="disable-select relative w-full">

      <div className="bg-[#e2e2e2]">
        <div className="portlet" id="yw18">
          <div className="portlet-content">
            <div className="flex flex-col lg:flex-row justify-between text-black-87 p-6 text-sm max-w-7xl mx-auto">
              
              <div className="flex items-center mb-4 lg:mb-0">
                <span className="flex gap-2 items-center text-gray">
                  <div className="icon-phone text-lg w-[18px] h-[17px] relative">
                    <Image src="/images/call-phone-service-svgrepo-com.svg" alt="Phone" fill />
                  </div>
                  <span>021-33902646</span>
                </span>
              </div>

              <div className="flex items-center mb-4 lg:mb-0 leading-7">
                <span className="flex gap-2 items-center text-gray">
                  <div className="icon-clock text-xl w-[18px] h-[17px] relative">
                    <Image src="/images/clock-square.svg" alt="Clock" fill />
                  </div>
                  <span>
                    شنبه تا چهارشنبه از ساعت 10 صبح الی ساعت 18 پنجشنبه ها از 10 صبح الی ساعت 16
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2 leading-7 lg:items-center text-gray">
                <div className="icon-location text-xl lg:mt-0 w-[25px] h-[25px] relative">
                  <Image src="/images/location-svgrepo-com.svg" alt="Location" fill />
                </div>
                <span>
                  تهران - میدان امام خمینی - پاساژ لباف - همکف - پلاک 3 - فروشگاه بدیع
                </span>
              </div>

              <div
                id="button"
                className="hidden xl:flex bg-white text-xs text-gray rounded-xl p-2 pr-2 pl-1 cursor-pointer hover-black items-center show w-24 justify-between leading-5 shadow-md"
              >
                <span>برو بالا</span>
                <i className="icon-up-open text-xs text-gray align-middle p-2"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#00000005]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-8 py-4 lg:py-8">

          <div className="justify-center items-center flex flex-col gap-8 pt-8 lg:pt-0">
            <div className="relative w-[190px] h-16">
              <Image src="/images/logo.png" alt="Dastresi Logo" fill className="object-contain" />
            </div>

            <div className="flex flex-row flex-wrap gap-4 justify-center">
              <div className="flex text-sm">با ما در ارتباط باشید:</div>
              <a
                href="https://www.instagram.com/dastresii"
                className="px-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="relative w-[25px] h-[25px]">
                  <Image src="/images/instagram.png" alt="Instagram" fill className="object-contain" />
                </div>
              </a>
            </div>
          </div>

          <div className="mt-4 md:mt-0 text-sm md:text-base">
            <div className="font-bold text-lg lg:text-xl text-black-87 mb-4">
              فروشگاه اینترنتی دسترسی
            </div>
            <div className="text-sm md:text-base text-black-60 leading-7">
              فروشگاه دسترسی فعالیت خود را از سال 1389 به صورت فروش فیزیکی کالا در حوزه لوازم جانبی کامپیوتر و موبایل در تهران شروع کرد و از سال 1398 از طریق پیج اینستاگرام وارد فروش آنلاین شد و به خاطر ارائه کالای اصلی و مشاوره های دقیق در بازه بسیار کوتاهی توانست اعتماد بسیاری از مشتریانش را جلب کند و سرانجام در سال 1399 فروش از طریق سایت را هم به فعالیت های خود اضافه کرد تا اینکه بتواند با بررسی دقیق کالاها انتخاب صحیح شما را به ارمغان آورد. و امروز دسترسی فعالیت خود را در زمینه آداپتور موبایل، کابل شارژ، پاوربانک، ساعت هوشمند، هندزفری و هدست، لوازم گیمینگ، باتری و شارژر، لوازم شبکه، تجهیزات ذخیره سازی، گیرنده دیجیتال و هزاران گجت جذاب ادامه میدهد.
            </div>
          </div>

          <div className="w-full text-sm md:text-base">
            <h3 className="font-bold text-lg lg:text-xl mb-4 text-center md:text-right">
              دسترسی سریع
            </h3>
            <div className="portlet" id="4">
              <div className="portlet-content">
                <div className="flex flex-col w-full">
                  <a href="/customer-club" className="text-sm text-gray hover-black mb-4">باشگاه مشتریان</a>
                  <a href="/faq" className="text-sm text-gray hover-black mb-4">سوالات متداول</a>
                  <a href="/blog" className="text-sm text-gray hover-black mb-4">بلاگ</a>
                  <a href="/terms" className="text-sm text-gray hover-black mb-4">شرایط و قوانین</a>
                  <a href="/contact" className="text-sm text-gray hover-black mb-4">ارتباط ما</a>
                  <a href="/about" className="text-sm text-gray hover-black mb-4">درباره ما</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 md:mt-0 w-56 mx-auto lg:mx-0 mb-2 lg:w-full flex items-center justify-center ">
            <a
              referrerPolicy="origin"
              target="_blank"
              href="https://trustseal.enamad.ir/?id=459575&Code=4u4bb1mwWD7m6bFkyaB3VmkLmc3DeldU"
            >
              <div className="relative w-full h-16">
                <Image src="/images/enamad.png" alt="E-Namad Trust Seal" fill className="object-contain cursor-pointer" />
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="font-medium text-sm leading-6 text-center bg-blue-700 text-white py-3">
        تمامی حقوق این سایت محفوظ و متعلق به فروشگاه اینترنتی دسترسی می‌باشد.
      </div>
    </footer>
  );
};

export default Footer;
