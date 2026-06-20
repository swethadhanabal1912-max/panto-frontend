import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Autoplay } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import { BsChevronLeft, BsChevronRight,} from 'react-icons/bs';

export default function Testimonials() {
    const products = [
    {
      id: "john",
      title:"Sakarias Armchair",
      bgimage: "/images/sc1.png",
      image:"/images/jk.jpg",
      description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam quisquam neque consectetur assumenda dolorem laudantium",
      
    },
    {
      id: "harry",
      title:"Baltsar Armchair",
      bgimage: "/images/sc2.png",
      image:"/images/suga.jpg",
      description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam quisquam neque consectetur assumenda dolorem laudantium",
      
    },
    {
      id: "judy",
      title:"Nyantuy Armchair",
      bgimage: "/images/sc3.png",
      image:"/images/v1.jpg",
      description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam quisquam neque consectetur assumenda dolorem laudantium",
      
    },
    {
      id: "kai",
      title:"Nyantuy Armchair",
      bgimage: "/images/sc2.png",
      image:"/images/Jin.webp",
      description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam quisquam neque consectetur assumenda dolorem laudantium",
      
    },
    
    
  ];
  return (
    <>
    <section>
        <h1 className='font-bold text-3xl text-orange-400 text-center py-12 mb-2'>Testimonials</h1>
        <div className=' max-w-2xs mx-auto '>
            
            <div className='text-center font-semibold'>
                <p>Our Client Reviews</p>
                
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
 <div
  className="relative h-125 rounded-[30px] overflow-hidden bg-cover bg-center"
  style={{ backgroundImage: `url(${item.bgimage})` }}
>
  
  <div className="absolute bottom-5 left-5 right-5 bg-white rounded-[30px] p-6 pt-14 text-center">   
    <div className="absolute -top-10  -translate-x-1/2 left-1/2">
      <img
        src={item.image}
        alt={item.id}
        className="w-20 h-20 rounded-full object-cover border-4 border-white "
      />
    </div>
    <h3 className="text-2xl font-bold mt-2">{item.name}</h3>
    <p className="text-gray-500">{item.role}</p>

    <p className="mt-6 text-gray-600">
      "{item.description}"
    </p>
    <div className="flex justify-center gap-1 mt-4">
      ⭐⭐⭐⭐⭐
    </div>
  </div>
</div>
</SwiperSlide>
            ))}
</Swiper>
       
        <div className="flex justify-center gap-4 mt-8 ">
          <button className="swiper-button-prev-custom w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-orange-500 hover:text-white transition mb-5">
            <BsChevronLeft size={24} />
          </button>

          <button className="swiper-button-next-custom w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:bg-orange-500 hover:text-white transition mb-5">
            <BsChevronRight size={24} />
          </button>
        </div>
        
      </div>
    </section>
    </>
            
  )
}


