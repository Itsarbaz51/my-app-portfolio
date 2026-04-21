import { color } from "@/utils/color";
import Image from "next/image";

const services = [
  {
    title: "UI/UX Design 🎨",
    desc: "Crafting user-friendly and visually engaging interfaces that deliver exceptional experiences.",
  },
  {
    title: "Web Development 💻",
    desc: "Building responsive, high-performing websites with modern tools and technologies.",
  },
  {
    title: "Branding & Identity ✨",
    desc: "Designing cohesive and impactful brand identities to help you stand out.",
  },
  {
    title: "Prototyping ✏️",
    desc: "Turning ideas into interactive prototypes to visualize functionality and user flow effectively.",
  },
];

export default function Services() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
      {/* LEFT GRID */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {services.map((item, i) => (
          <div
            key={i}
            style={{ backgroundColor: color.white }}
            className="rounded-2xl p-6 hover:shadow-md transition"
          >
            {/* Icon */}
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mb-6">
              ⬢
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-gray-800">
              {item.title}
            </h3>

            {/* Desc */}
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* RIGHT BIG CARD */}
      <div
        style={{ backgroundColor: color.white }}
        className="rounded-2xl p-6 flex flex-col justify-between"
      >
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            💼 What I <span className="text-blue-600 italic">Offer</span>
          </h2>

          <p className="text-gray-600 mt-3 text-sm leading-relaxed">
            From intuitive UI/UX design to seamless website development, I
            create digital solutions tailored to your needs. Let’s turn your
            ideas into impactful experiences!
          </p>
        </div>

        {/* Avatar */}
        <div className="flex justify-center mt-6">
          <Image
            src="https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png"
            alt="avatar"
            width={180}
            height={180}
          />
        </div>
      </div>
    </div>
  );
}
