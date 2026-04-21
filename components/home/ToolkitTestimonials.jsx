import { color } from "@/utils/color";
import Image from "next/image";

const tools = [
  { name: "Notion" },
  { name: "Zapier" },
  { name: "Pinterest" },
  { name: "Figma" },
  { name: "Photoshop" },
];

const testimonials = [
  {
    name: "Mia T",
    role: "UI Designer",
    text: "I’ve tried countless templates before, but this one stands out. It’s beautifully designed, easy to customize, and perfectly highlights my skills.",
  },
  {
    name: "Robert Z",
    role: "Developer",
    text: "This portfolio template worked perfectly for me and helped me communicate my work effectively. Highly recommend!",
  },
];

export default function ToolkitTestimonials() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
      {/* LEFT → TOOLKIT */}
      <div style={{ backgroundColor: color.white }} className="rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          🎨 My Creative <span className="text-blue-600 italic">Toolkit</span>
        </h2>

        <p className="text-gray-600 mt-2 text-sm">
          Explore the powerful tools and technologies I use to bring ideas to
          life.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
          {tools.map((tool, i) => (
            <div
              key={i}
              style={{ backgroundColor: color.white }}
              className=" rounded-xl p-4 flex items-center justify-between hover:shadow-md transition"
            >
              <span className="font-medium text-gray-700">{tool.name}</span>
              <span className="text-gray-400">↗</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT → TESTIMONIALS */}
      <div
        style={{ backgroundColor: color.white }}
        className=" rounded-2xl p-6"
      >
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          ✨ What <span className="text-blue-600 italic">People</span> Are
          Saying
        </h2>

        <p className="text-gray-600 mt-2 text-sm">
          Don’t just take our word for it—see what others are saying.
        </p>

        <div className="flex gap-4 mt-6 overflow-x-auto">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="min-w-[280px] bg-white rounded-xl p-4 shadow-sm"
            >
              <p className="text-blue-600 font-semibold mb-2">4.8/5</p>
              <p className="text-gray-600 text-sm">{item.text}</p>

              <div className="flex items-center gap-3 mt-4">
                <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
