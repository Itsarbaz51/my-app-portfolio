"use client";

import { color } from "@/utils/color";
import { FaInstagram, FaDribbble, FaBehance } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

const socials = [
  { name: "Instagram", icon: FaInstagram },
  { name: "Dribbble", icon: FaDribbble },
  { name: "Behance", icon: FaBehance },
  { name: "Tik Tok", icon: SiTiktok },
];

export default function Connect() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4 ">
      {/* LEFT CONTENT */}
      <div
        style={{ backgroundColor: color.white }}
        className="lg:col-span-2 rounded-2xl p-8 flex flex-col justify-center"
      >
        <h2 className="text-3xl font-semibold text-gray-800">
          ✨ Let’s Stay <span className="text-blue-600 italic">Connected!</span>
        </h2>

        <p className="text-gray-600 mt-4 max-w-xl">
          Follow me on social media for design inspiration, behind-the-scenes
          updates, and the latest projects. Let’s create and grow together!
        </p>

        {/* CTA Button */}
        <button className="mt-6 w-fit bg-blue-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition">
          Get Bentfolio ↗
        </button>
      </div>

      {/* RIGHT SOCIAL CARDS */}
      <div className="grid grid-cols-2 gap-4">
        {socials.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              style={{ backgroundColor: color.white }}
              className="rounded-2xl p-5 flex items-center justify-between hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <Icon size={18} />
                </div>

                <p className="font-medium text-gray-800">{item.name}</p>
              </div>

              <span className="text-gray-400">↗</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
