import React from "react";
import Image from "next/image";

const ProductCard = ({ image, title, discount, oldPrice, newPrice, link }) => {
  return (
    <a href={link} className="group">
     <div className="rounded-xl shadow flex flex-row-reverse items-center  bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300  flex-1">
        
        <div className="relative w-50 flex justify-center">
          <Image
            src={image}
            alt={title}
            width={260}  
            height={20} 
            className="w-full rounded-lg object-contain"
          />
        </div>

        <div className="flex flex-col flex-1 justify-between p-2 gap-2 text-right">
                    <h3 className="text-sm font-medium text-gray-800 leading-6 line-clamp-2">
                        {title}
                    </h3>


                    <div className="flex flex-col gap-2">
                        <div className="flex flex-row justify-between">
                             <span className="text-red-500 px-2 py-0.5 rounded-xl text-xs font-medium">
                                {discount.toLocaleString()} تومان تخفیف
                            </span>
                            <span className="font-bold text-gray-400 line-through text-sm">
                                {oldPrice.toLocaleString()}
                            </span>
                           
                        </div>

                        <div className="flex flex-row items-center justify-end gap-1">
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

export default ProductCard;
