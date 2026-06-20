import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const footerData = [
    {
      title: "Services",
      links: [
        { name: "Email Marketing", href: "#" },
        { name: "Campaigns", href: "#" },
        { name: "Branding", href: "#" },
      ],
    },
    {
      title: "Furniture",
      links: [
        { name: "Beds", href: "#" },
        { name: "Chair", href: "#" },
        { name: "All", href: "#" },
      ],
    },
    
  ];

  return (
    <footer className="bg-gray-200 dark:bg-neutral-900 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 sm:gap-x-10 space-x-10">
          <div>
            <h1 className="text-gray-900 font-bold text-3xl mb-5 ">Panto</h1>
            <p className="text-gray-500 leading-7 text-sm">
              The advantage of hiring a workspace with us is the that gives you
              comfortable service and all-around facilities.
            </p>
          </div>

          {footerData.map((section) => (
            <div key={section.title}>
              <h3 className="text-orange-400 dark:text-slate-50 font-semibold text-sm mb-6 ">
                {section.title}
              </h3>
              <ul className="space-y-4  dark:text-slate-400 text-sm font-normal ">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className=" dark:hover:text-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded   hover:text-orange-500 transition"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-orange-400 font-mediummb-5">Follow Us</h3>
            <ul className="space-y-4 text-gray-700">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 hover:text-orange-500 transition"
                >
                  <FaFacebookF />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 hover:text-orange-500 transition"
                >
                  <FaTwitter />
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 hover:text-orange-500 transition"
                >
                  <FaInstagram />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

      
        <div className="border-t border-gray-300 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400  hover:text-orange-500 transition">Copyright © 2021</p>

            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#" className="  hover:text-orange-500 transition">
                Terms & Conditions
              </a>

              <a href="#" className=" hover:text-orange-500 transition">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
