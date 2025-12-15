"use client";

import { useEffect } from "react";
import Image from "next/image";



const Navbar = () => {
  useEffect(() => {
    if (typeof window !== "undefined" && window.HSStaticMethods) {
      window.HSStaticMethods.autoInit();
    }
  }, []);
    return (
    <section>
        <nav className="hidden lg:flex flex-row-reverse items-center justify-between xl:gap-3 text-gray-700 text-sm w-full z-50 border-b border-gray-100">

            <a
                href="#"
                className="text-red-500 border-b-2 border-red-500 py-5  text-xs xl:text-sm  xl:px-1 mb-1 font-medium hover:text-red-600"
            >
                خانه
            </a>

            <div className="relative group">
                <button
                    type="button"
                    className="hs-dropdown-toggle flex items-center xl:gap-2 text-gray-600 hover:text-red-500 py-5 lg:px-0 text-xs xl:text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    لوازم جانبی موبایل و کامپیوتر

                </button>


                <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {[
                        'ماوس و کیبورد و پد موس',
                        'اسپیکر',
                        'تجهیزات ذخیره سازی',
                        'کابل شارژ',
                        'آداپتور و شارژر',
                        'هندزفری و هدست ، میکروفن',
                        'پاور بانک و جامپ استارتر',
                        'دسته بازی و خنک کننده موبایل',
                        'انواع تبدیل برق',
                        'کابل و دانگل انتقال تصویر',
                        'انواع هاب',
                        'فن خنک کننده کامپیوتر',
                    ].map((item, i) => (
                        <a
                            key={i}
                            href="#"
                            className="block xl:px-4 py-2  text-sm text-right hover:bg-gray-100"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>

            <div className="relative group">
                <button
                    type="button"
                    className="hs-dropdown-toggle flex items-center gap-2 text-gray-600 hover:text-red-500 py-5 px-3 lg:px-0 text-xs xl:text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    کابل - مبدل - رابط

                </button>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {[
                        'کابل HDMI',
                        'کابل پرینتر',
                        'کابل هارد اکسترنال',
                        'انواع رابط و تبدیل',
                        'کابل AUX',
                        'کابل 2 به 1 صدا',
                        'کابل اپتیکال',
                        'کابل و فیش OTG',
                    ].map((item, i) => (
                        <a
                            key={i}
                            href="#"
                            className="block px-4 py-2 text-sm text-center hover:bg-gray-100"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
            <div className="relative group">
                <button
                    type="button"
                    className="hs-dropdown-toggle flex items-center gap-2 text-gray-600 hover:text-red-500 py-5 px-3  lg:px-0 text-xs xl:text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    لوازم تولید محتوا
                </button>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {[
                        "میکروفون",
                        "رینگ لایت پایه",
                    ].map((item, i) => (
                        <a
                            key={i}
                            href="#"
                            className="block px-4 py-2 text-sm text-right hover:bg-gray-100"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>

            <div className="relative group">
                <button
                    type="button"
                    className="hs-dropdown-toggle flex items-center gap-2 text-gray-600 hover:text-red-500 py-5  lg:px-0 px-3 text-xs xl:text-sm  font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    لوازم شبکه

                </button>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {['مودم روتر', 'هاب شبکه', 'مودم همراه', 'لوازم جانبی'].map((item, i) => (
                        <a
                            key={i}
                            href="#"
                            className="block px-4 py-2 text-sm text-right hover:bg-gray-100"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
            <div className="relative group">
                <button
                    type="button"
                    className="hs-dropdown-toggle flex items-center gap-2 text-gray-600 hover:text-red-500 py-5  lg:px-0 px-3 text-xs xl:text-sm  font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 mr-1 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    کنسول بازی و لوازم جانبی
                </button>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {['کیف ', 'کنسول ', ' موس و کیبورد', 'دسته بازی ', 'هندزفری و هدست', 'شارژر دسته بازی'].map((item, i) => (
                        <a
                            key={i}
                            href="#"
                            className="block px-4 py-2 text-sm text-right hover:bg-gray-100"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
            <div className="relative group">
                <button
                    type="button"
                    className="hs-dropdown-toggle flex gap-2 items-center text-gray-600 hover:text-red-500  lg:px-0 py-5 px-3 text-xs xl:text-sm  font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    لوازم خانگی شخصی                </button>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {['انواع گجت های جذاب ', 'باتری و شارژر ', '  اندروید باکس و گیرنده دیجیتال ', ' آنتن رومیزی ', ' مچ بند و ساعت هوشمند ', '  محصولات کمبو', 'رابط برق و USB', 'اف ام پلیر'].map((item, i) => (
                        <a
                            key={i}
                            href="#"
                            className="block px-4 py-2 text-sm text-right hover:bg-gray-100"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>

            <div className="relative group">

                <button
                    type="button"
                    className="hs-dropdown-toggle flex gap-2 items-center text-gray-600 hover:text-red-500  lg:px-0 py-5 px-3 text-xs xl:text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-500 after:transition-all after:duration-300 group-hover:after:w-full whitespace-nowrap"
                >
                    <svg
                        className="w-4 h-4 mt-0.5 transition-transform"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    برندها

                </button>
            </div>
        </nav>
        <nav className="lg:hidden  flex flex-row-reverse items-center justify-between py-3 md:px-4 border-b border-gray-100 sticky top-0 z-50">
            <div className='flex justify-center items-center'>
                 <div className="">
                    <Image src="/images/logo.png" alt="دسترسی" width={40} height={40} className="h-8 w-auto" />
                </div>
                <button
                    type="button"
                    className="hs-collapse-toggle p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                    data-hs-collapse="#mobile-menu"
                >
                    <svg className="h-6 w-6 hs-collapse-open:hidden block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <svg className="h-6 w-6 hs-collapse-open:block hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <div className="flex md:gap-2 gap-1">
                <button className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg relative">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
                </button>
                <button className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                    </svg>
                </button>
                <button className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>

            </div>
        </nav>
    </section>

    );
}
export default Navbar;