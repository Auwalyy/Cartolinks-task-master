"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Video,
  Cpu,
  Wand2,
  Play,
  FileText,
  Settings,
  Upload,
} from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";


// ---------------- Hero Carousel ----------------
const slides = [
  {
    image: "/image1.jpg",
    title: "WAN 2.2 Image generation",
    desc: "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    button: "Try WAN 2.2",
  },
  {
    image: "/image2.jpg",
    title: "Open Source Model",
    desc: "Meet FLUX.1 Krea model. Download weights, read insights or generate with it in Krea Images.",
    button: "Explore FLUX",
  },
  {
    image: "/image1.jpg",
    title: "WAN 2.2 Image generation",
    desc: "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    button: "Try WAN 2.2",
  },
  {
    image: "/image2.jpg",
    title: "Open Source Model",
    desc: "Meet FLUX.1 Krea model. Download weights, read insights or generate with it in Krea Images.",
    button: "Explore FLUX",
  },
  {
    image: "/image1.jpg",
    title: "WAN 2.2 Image generation",
    desc: "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    button: "Try WAN 2.2",
  },
  {
    image: "/image2.jpg",
    title: "Open Source Model",
    desc: "Meet FLUX.1 Krea model. Download weights, read insights or generate with it in Krea Images.",
    button: "Explore FLUX",
  },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 gap-4 px-6"
        style={{
          transform: `translateX(-${current * (80 + 1)}%)`, // 80% width + gap
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className="relative md:w-[60%] w-[80%] shrink-0 h-[420px] md:h-[520px] rounded-xl overflow-hidden"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 text-white">
              <h2 className="text-3xl font-bold">{slide.title}</h2>
              <p className="mt-2 text-sm">{slide.desc}</p>
              {/* 👇 Button aligned right */}
              <div className="mt-4 flex justify-end">
                <Button variant="secondary">{slide.button}</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls BELOW cards */}
      <div className="w-full flex flex-col items-center gap-3 mt-6">
        {/* Arrows */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={prev}
            className="bg-gray-200 rounded-full p-2 hover:bg-gray-300"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={next}
            className="bg-gray-200 rounded-full p-2 hover:bg-gray-300"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full cursor-pointer ${
                i === current ? "bg-gray-700" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- Generate Section ----------------
function GenerateSection() {
  const items = [
    {
      icon: ImageIcon,
      title: "Image",
      desc: "Generate images with custom styles, plus icons and logograms.",
    },
    {
      icon: Video,
      title: "Video",
      desc: "Generate videos with Hailuo, Pika, Runway, Luma, and more.",
    },
    {
      icon: Cpu,
      title: "Realtime",
      desc: "Realtime AI rendering on a canvas. Instant feedback loops.",
    },
    {
      icon: Wand2,
      title: "Enhancer",
      desc: "Enhance low-res images and upscale to 4K.",
    },
    {
      icon: Upload,
      title: "Edit",
      desc: "Remove objects, change backgrounds, and refine your images.",
    },
    {
      icon: Play,
      title: "Video LipSync",
      desc: "Sync any video to any audio instantly.",
    },
    {
      icon: FileText,
      title: "Motion Transfer",
      desc: "Transfer motion to images and animate characters.",
    },
    {
      icon: Settings,
      title: "Train",
      desc: "Teach AI to replicate styles, products, or characters.",
    },
  ];

  return (
    <section className="px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Generate</h3>
        <Button variant="ghost" className="text-green-600">
          Show all →
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <Card key={i} className=" hover:shadow-md transition cursor-pointer">
            <CardContent className="flex  items-center justify-between gap-2">
              <item.icon className="w-22 h-22 text-green-600" />
              <div>
                <h4 className="font-medium">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
              <Button size="sm" variant="outline" className="mt-2">
                Open
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

// ---------------- Footer ----------------
function Footer() {
  return (
    <footer className="mt-auto bg-gray-950 flex items-center justify-between px-6 py-6 border-t text-lg md:text-[28px] font-bold text-white">
      <span>Krea AI</span>
      <span>
        curated by <b>Mobbin</b>
      </span>
    </footer>
  );
}

// ---------------- Page ----------------
export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col">
      <Navbar />
      <HeroCarousel />
      <GenerateSection />
      <Footer />
    </main>
  );
}
