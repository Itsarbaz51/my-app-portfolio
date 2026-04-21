import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import Showcase from "@/components/home/Showcase";
import { Stats } from "@/components/home/Stats";
import ToolkitTestimonials from "@/components/home/ToolkitTestimonials";
import React from "react";

function page() {
  return (
    <div>
      <Hero />
      <Showcase />
      <Services />
      <ToolkitTestimonials />
      <Stats />
    </div>
  );
}

export default page;
