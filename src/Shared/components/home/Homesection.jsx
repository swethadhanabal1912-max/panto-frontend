import { useState, useEffect, useRef } from "react";

export default function Homesection() {
  return (
    <div  className="h-dvh  bg-cover bg-bottom bg-no-repeat
      dark:from-neutral-800 dark:via-neutral-800 dark:to-blue-900/40 bg-[url(/images/Rectangle1441.png)] ">
      {/* hero section */}
      <section className="px-4 py-8 md:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto py-20">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl text-white font-bold leading-tight! mb-6 md:text-5xl lg:text-6xl dark:text-white">
              Make Your Interior More <br />
              <span className="text-orange-400 dark:text-blue-500">
                Minimalistic & Modern
              </span>
            </h1>
            <p className="text-lg text-white leading-relaxed dark:text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, animi ratione quibusdam veniam,<br/> mollitia officiis repudiandae illum, alias sunt quidem quo eveniet nam quasi porro ipsum omnis dolorum id consectetur.
              
            </p> 
            

            <form className="w-full max-w-xl mx-auto mt-12" role="search">
              <div className="flex items-center px-3 py-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <label htmlFor="search" className="sr-only">
                  Search
                </label>

                <input
                  type="search"
                  id="search"
                  placeholder="Search..."
                  className="flex-1 bg-transparent text-white placeholder-gray-300 outline-none px-4"
                />

                <button
                  type="submit"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 192.904 192.904"
                    className="size-4 fill-white"
                  >
                    <path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
