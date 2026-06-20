import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Autoplay } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import { BsChevronLeft, BsChevronRight,} from 'react-icons/bs';

export default function Sellingproduct() {
    const products = [
    {
      id: "1",
      name:"Sakarias Armchair",
      image: "/images/image1.png",
      price:"$365",
    },
    {
      id: "2",
      name:"Baltsar Armchair",
      image: "/images/image2.png",
      price:"$258",
    },
    {
      id: "3",
      name:"Nyantuy Armchair",
      image: "/images/image3.png",
      price:"$1258",
    },
    {
      id: "4",
      name:"Anjay Armchair",
      image: "/images/image4.png",
      price:"$3245",
    },
    
  ];
  return (
    <>
    <section id='products'>
        <h1 className='font-bold text-3xl text-orange-400 text-center py-12 mb-2'>Best Selling Product</h1>
        <div className=' max-w-2xs mx-auto '>
            
            <div className='padding rounded-2xl space-x- bg-gray-300 flex flex-row gap-3 h-10  w-70 items-center justify-center-safe'>
                <p className='p-1   rounded-xl bg-white hover:text-orange-400 transition-all'>Chair</p>
                <p >Bed  </p>
                <p>Sofa</p>
                <p>Lamp</p>
            </div>
        </div>

    </section>
    <section className="max-w-7xl mx-auto px-4 py-16">
     

      <div className="relative">
        <Swiper
          modules={[Navigation, Autoplay]}
            autoplay={{
    delay: 2000,
    disableOnInteraction: false,
  }}
  loop={true}
  navigation
  slidesPerView={3}
  spaceBetween={20}

          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          spaceBetween={30}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
            {products.map((item) => (
                <SwiperSlide key={item.id}>
  <div className="relative flex flex-col items-center">

<div>
    <img
      src={item.image}
      alt={item.name}
      className="h-40 object-contain z-10"
    />

   
    <div className="bg-white rounded-2xl shadow-md px-5 pt-16 pb-4 w-full -mt-16">
      <p className="text-sm text-gray-400">chair</p>
      <h3 className="font-semibold">{item.name}</h3>
      <div className="text-orange-400 text-sm">★★★★★</div>
      <div className="flex justify-between items-center mt-3">
        <p className="font-bold">{item.price}</p>
        <button className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
          +
        </button>
      </div>
</div>
    </div>
  </div>
</SwiperSlide>
            ))}
</Swiper>
        {/* Custom Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8 ">
          <button className="swiper-button-prev-custom w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-purple-500 hover:text-white transition mb-5">
            <BsChevronLeft size={24} />
          </button>

          <button className="swiper-button-next-custom w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-purple-500 hover:text-white transition mb-5">
            <BsChevronRight size={24} />
          </button>
        </div>
        <p className='text-orange-400 hover:text-red-600 transition-all text-center py-10 '>View All ➜</p>
      </div>
    </section>
    </>
            
  )
}
