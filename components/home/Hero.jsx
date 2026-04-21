import { color } from "@/utils/color";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 py-3">
      {/* LEFT BIG CARD */}
      <div
        style={{ backgroundColor: color.white }}
        className="lg:col-span-2  rounded-2xl p-8 flex flex-col justify-between"
      >
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full overflow-hidden mb-6">
          <Image
            src="https://framerusercontent.com/images/QroTiy5NiYVq25iPYHGGXubK2M.png?width=421&height=421"
            alt="avatar"
            width={48}
            height={48}
          />
        </div>

        {/* Heading */}
        <h1 className="text-3xl lg:text-5xl font-semibold text-gray-800 leading-tight">
          Hello, <span className="text-blue-600 italic">I’m Arbaz –</span>
          <br />
          Crafting Creative Code!
        </h1>

        {/* Description */}
        <p className="text-gray-600 mt-4 max-w-xl">
          As a creative developer, I blend code and design to build unique,
          user-centric experiences. Let's turn your ideas into a dynamic and
          engaging digital reality!
        </p>

        {/* Button */}
        <button className="mt-6 w-fit px-4 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm">
          *Open for any collaborations and offers
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col gap-4">
        {/* TOP IMAGE CARD */}
        <div
          style={{ backgroundColor: color.white }}
          className=" rounded-2xl p-6 flex justify-center items-center"
        >
          <Image
            src="https://framerusercontent.com/images/odBa1vuZA0B7kdLhvmAOEkIyHPk.png?width=421&height=421"
            alt="hero"
            width={200}
            height={200}
          />
        </div>

        {/* BRANDS CARD */}

        <div
          style={{ backgroundColor: color.white }}
          className=" rounded-2xl p-6 "
        >
          <p className="text-sm text-gray-500 mb-3 flex justify-center items-center">
            Brands I’ve{"  "}
            <span className="text-blue-600 font-bold"> worked with</span>
          </p>

          <div className="overflow-hidden w-full">
            <div className="flex gap-4 marquee w-max">
              {/* ORIGINAL */}
              <span className="bg-white px-3 py-1 rounded-lg shadow text-sm">
                ContrastAI
              </span>
              <span className="bg-white px-3 py-1 rounded-lg shadow text-sm">
                CoreOS
              </span>
              <span className="bg-white px-3 py-1 rounded-lg shadow text-sm">
                Eup
              </span>

              {/* DUPLICATE (important for infinite effect) */}
              <span className="bg-white px-3 py-1 rounded-lg shadow text-sm">
                ContrastAI
              </span>
              <span className="bg-white px-3 py-1 rounded-lg shadow text-sm">
                CoreOS
              </span>
              <span className="bg-white px-3 py-1 rounded-lg shadow text-sm">
                Eup
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
