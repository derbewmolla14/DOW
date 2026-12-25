"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { title: "Biosand filtration", sub: "Household filter demonstration", tag: "BIOSAND", src: "/images/biosand.svg", alt: "Biosand household filtration system" },
  { title: "Ceramic filters", sub: "Point-of-use water treatment", tag: "CERAMIC", src: "/images/ceramic.svg", alt: "Ceramic household water filter" },
  { title: "Solar disinfection", sub: "SODIS learning activity", tag: "SODIS", src: "/images/sodis.svg", alt: "Solar disinfection water bottles in sunlight" },
  { title: "Field action", sub: "Community WASH practice", tag: "FIELD PRACTICE", src: "/images/field-action.svg", alt: "Community water and sanitation field activity" }
];

export default function ImageCarousel() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const previous = () => setIndex((current) => (current + slides.length - 1) % slides.length);
  const next = () => setIndex((current) => (current + 1) % slides.length);

  return (
    <section className="wrap pb-20 pt-8 md:pb-24">
      <div className="mb-8 text-center">
        <p className="eyebrow">LEARNING IN ACTION</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173b50]">From learning to field practice</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">Visual examples of household water-treatment approaches and community WASH activities.</p>
      </div>
      <div className="showcase relative mx-auto max-w-5xl">
        <div className="showcase-image">
          <Image key={slide.src} src={slide.src} alt={slide.alt} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          <div className="showcase-overlay" />
          <div className="showcase-caption">
            <span className="showcase-tag">{slide.tag}</span>
            <h3 className="mt-3 text-2xl font-black text-white md:text-4xl">{slide.title}</h3>
            <p className="mt-2 text-sm text-white/85">{slide.sub}</p>
          </div>
          <button aria-label="Previous image" onClick={previous} className="showcase-control left-4"><ChevronLeft /></button>
          <button aria-label="Next image" onClick={next} className="showcase-control right-4"><ChevronRight /></button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((item, itemIndex) => (
            <button key={item.tag} aria-label={"Show " + item.title} aria-current={index === itemIndex} onClick={() => setIndex(itemIndex)} className={"showcase-dot " + (index === itemIndex ? "showcase-dot-active" : "")} />
          ))}
        </div>
      </div>
    </section>
  );
}