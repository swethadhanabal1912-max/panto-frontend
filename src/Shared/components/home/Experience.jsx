import React from 'react';

export default function Experience() {

   return (
      <section className="mt-6 px-4 md:px-8 py-16">
         <div className="grid gap-8 max-w-2xl mx-auto lg:grid-cols-2 lg:max-w-7xl md:gap-12">
             <div class="w-full relative">
<div class="w-full relative h-80 flex items-center justify-center p-2">
<img src="/images/Rectangle1446.png" alt="image" class="rounded-md max-w-sm mx-auto h-auto shadow-xl shadow-orange-400 transition-shadow duration-300 cursor-pointer hover:shadow-2xl hover:shadow-gray-400"/>
</div>
</div>

            <div>
                <p className='text-orange-400 text-xl uppercase font-semibold mb-6'>Experiences</p>
               <h2 className="text-[3xl] font-bold mb-6 md:text-[43px] dark:text-slate-50 leading-[1.1] tracking-[1.5px]">We Provide You The <br/>Best Experience </h2>
               <p className="text-base text-slate-600 leading-relaxed dark:text-slate-400 mb-2">Immerse yourself in creativity and
                  unlock the power of imagination. Whether you're designing, writing, building, or exploring new ideas,
                  this
                  is your space to let inspiration flow freely. Break boundaries, experiment boldly, and turn your vision
                  into
                  reality—one creative spark at a time.</p>
                  <p className='text-orange-400 hover:text-red-600 transition-all  '>More Info ➜</p>

               </div>
         </div>
      </section>
   );
}