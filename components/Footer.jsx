import { color } from "@/utils/color";
import Image from "next/image";

export default function Footer() {
  return (
    <div
      style={{ backgroundColor: color.white }}
      className="mt-4  rounded-2xl px-6 py-4 flex items-center justify-between mb-12"
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
          <Image
            src="https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png"
            alt="avatar"
            width={40}
            height={40}
          />
        </div>

        <div>
          <p className="font-semibold text-gray-800">Daniel Zane</p>
          <p className="text-sm text-gray-500">UI Designer</p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="text-right text-sm text-gray-500">
        <p>
          Developed by{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Arbaz khan
          </span>{" "}
        </p>
        <p>© 2026, All Rights Reserved.</p>
      </div>
    </div>
  );
}
