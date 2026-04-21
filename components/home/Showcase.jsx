import { color } from "@/utils/color";
import Image from "next/image";

const projects = [
  {
    title: "BrightNest Interiors",
    desc: "Branding, UI design",
    img: "https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png",
  },
  {
    title: "Zenith Fitness",
    desc: "Branding, Identity design",
    img: "https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png",
  },
  {
    title: "Wanderly Travels",
    desc: "Website redesign",
    img: "https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png",
  },
  {
    title: "Bloom Bites",
    desc: "Website design, Branding",
    img: "https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png",
  },
];

export default function Showcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
      {/* LEFT CARD */}
      <div
        style={{ backgroundColor: color.white }}
        className="rounded-2xl p-6 flex flex-col justify-between"
      >
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 flex items-center gap-2">
            📁 My Creative{" "}
            <span className="text-blue-600 italic">Showcase</span>
          </h2>

          <p className="text-gray-600 mt-3 text-sm leading-relaxed">
            Discover my portfolio of projects, where creativity meets
            functionality. Each work reflects my passion for crafting thoughtful
            designs and innovative digital experiences.
          </p>
        </div>

        {/* Bottom Avatar */}
        <div className="mt-6 flex justify-center">
          <Image
            src="https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png"
            alt="avatar"
            width={180}
            height={180}
          />
        </div>
      </div>

      {/* RIGHT LIST */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        {projects.map((item, index) => (
          <div
            key={index}
            style={{ backgroundColor: color.white }}
            className=" rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition"
          >
            {/* LEFT */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl overflow-hidden">
                <Image src={item.img} alt={item.title} width={56} height={56} />
              </div>

              <div>
                <p className="font-semibold text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>

            {/* RIGHT ICON */}
            <div className="w-10 h-10 flex items-center justify-center rounded-full border text-gray-500">
              ↗
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
