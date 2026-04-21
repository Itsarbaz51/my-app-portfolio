"use client";

import { color } from "@/utils/color";
import Image from "next/image";
import React from "react";
import { useEffect, useState } from "react";

function Nav() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000); // every second update

    return () => clearInterval(interval);
  }, []);

  const formattedDate = time.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div
      style={{ backgroundColor: color.white }}
      className="w-full flex items-center justify-between px-6 py-3 shadow-sm rounded-xl"
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg">
          <Image
            src={
              "https://framerusercontent.com/images/nkVkDYkQQNGPRHdxVQxxUpRGRQ.png"
            }
            alt="arbaz"
            width={100}
            height={100}
          />
        </div>

        {/* Name + Role */}
        <div>
          <p className="font-semibold text-gray-800">Arbaz Khan</p>
          <p className="text-sm text-gray-500">Full Stack developer</p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="text-right">
        <p className="font-medium text-gray-700">{formattedDate}</p>
        <p className="text-sm text-gray-500">India, {formattedTime}</p>
      </div>
    </div>
  );
}

export default Nav;
