import React from 'react';

const images = [
  { id: 1, src: "/images/id1.png", alt: "" },
  { id: 2, src: "/images/id2.png", alt: "" },
  { id: 3, src: "/images/id3.png", alt: "" },
 
]

export default function Materials() {

  return (
    <section className="bg-gray-100 py-12 px-4 md:px-8 dark:bg-neutral-800">
      <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">

        {/* Left Content Side */}
        <div className="max-w-3xl">
            <div>
                <p className='text-orange-400 text-xl uppercase font-semibold mb-6 '>Materials</p>
               <h2 className="text-[3xl] font-bold mb-6 md:text-[43px] dark:text-slate-50 leading-[1.1] tracking-[1.5px]">Very Serious <br/>Materials For Making <br/>Furniture </h2>
               <p className="text-base text-slate-600 leading-relaxed dark:text-slate-400 mb-5">Immerse yourself in creativity and
                  unlock the power of imagination. Whether you're designing, writing, building, or exploring new ideas,
                  this
                  is your space to let inspiration flow freely. Break boundaries, experiment boldly, and turn your vision
                  into
                  reality—one creative spark at a time.</p>
                  <p className='text-orange-400 hover:text-red-600 transition-all  '>More Info ➜</p>

               </div>
        </div>

        {/* Right Gallery Side */}
          <div className="columns-2 sm:columns-3 space-y-4 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="bg-gray-100 overflow-hidden rounded-md break-inside-avoid"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full max-w-full object-cover object-top"
                />
              </div>
            ))}
          </div>

      </div>
    </section>
  );
};
