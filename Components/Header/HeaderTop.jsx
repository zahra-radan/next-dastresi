"use client";

import Image from "next/image";
import { ShoppingCart, Search as SearchIcon } from "lucide-react";

export default function HeaderTop() {
    return (
        <section className="hidden lg:flex flex-row-reverse justify-between gap-4 items-center">
            <div className="flex flex-row-reverse gap-6 items-center w-2/3">

                <div className="cursor-pointer">
                    <Image
                        src="/images/logo.png"  
                        alt="دسترسی"
                        width={120}
                        height={40}
                        className="w-28 h-auto object-contain"
                    />
                </div>

                <div className="hidden md:block">
                    <label className="input input-bordered border-gray-50 max-w-[350px] rounded-2xl flex flex-row-reverse justify-center items-center gap-2 bg-gray-50">
                        <SearchIcon className="w-6 h-6 text-[#757575]" />
                        <input
                            type="text"
                            placeholder="جستجوی محصولات"
                            className="grow font-bold text-right text-gray-800 focus:outline-none bg-gray-50"
                        />
                    </label>
                </div>

                <nav>
                    <div className="mx-auto flex flex-row-reverse justify-center gap-6 text-[#A3A3A3] text-sm font-medium">
                        <a href="#" className="hover:text-black">باشگاه مشتریان</a>
                        <a href="#" className="hover:text-black">بلاگ</a>
                        <a href="#" className="hover:text-black">ارتباط با ما</a>
                        <a href="#" className="hover:text-black">درباره ما</a>
                    </div>
                </nav>
            </div>

            <div className="flex items-center gap-4">
                <button className="btn btn-primary border-0 rounded-xl hover:bg-black">
                    ورود و ثبت‌نام
                </button>

                <div className="shadow relative cursor-pointer bg-gray-50 p-3 rounded-2xl">
                    <ShoppingCart size={22} className="text-red-500 hover:text-black" />
                    <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs text-center block w-4 h-4 rounded-full">
                        0
                    </span>
                </div>
            </div>
        </section>
    );
}
