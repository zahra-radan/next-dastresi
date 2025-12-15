import React from "react";

const ProductCard2 = ({ image, title, oldPrice, discount, newPrice, link })=>  {
     return (
        <a href={link} className="group">
            <div className="rounded-xl shadow flex flex-col items-center  bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300  flex-1">

                <div className="relative flex justify-center">
                    <img
                        src={image}
                        alt={title}
                        className="w-[full] rounded-lg object-contain"
                    />
                </div>


                <div className="flex flex-col flex-1 justify-between gap-3 p-3 text-right">
                    <h3 className="text-sm font-medium text-gray-800 leading-6 px-4 line-clamp-2">
                        {title}
                    </h3>


                    <div className="flex flex-col gap-2">
                        <div className="flex flex-row-reverse justify-between">
                            <span className="font-bold text-gray-400 line-through text-sm">
                                {oldPrice.toLocaleString()}
                            </span>
                            <span className="text-red-500 px-2 py-0.5 rounded-xl text-xs font-medium">
                                {discount.toLocaleString()} تومان تخفیف
                            </span>
                        </div>

                        <div className="flex flex-row-reverse items-center justify-end gap-1">
                            <span className="text-blue-600 font-bold">
                                {newPrice.toLocaleString()}
                            </span>
                            <span className="text-gray-500 text-xs text-left">تومان</span>
                        </div>
                    </div>
                </div>
            </div>
        </a>
    );
};

export default ProductCard2;

