"use client";

import Link from "next/link";
import { Droplets, ShieldCheck, BookOpen, Activity, ArrowRight, Sparkles } from "lucide-react";
import ModuleCards from "@/components/ModuleCards";
import ImageCarousel from "@/components/ImageCarousel";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero relative overflow-hidden">
        <div className="wrap hero-layout grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div className="hero-copy relative z-10">
            <p className="eyebrow">SAFE WATER <span>•</span> PRACTICAL KNOWLEDGE <span>•</span> HEALTHIER COMMUNITIES</p>
            <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.06] tracking-tight text-[#123f58] md:text-6xl xl:text-7xl">
              {t("hero")}
            </h1>
            <p className="mt-6 max-w-xl text-lg font-bold leading-relaxed text-teal-800 md:text-xl">{t("subtitle")}</p>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">{t("intro")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn">{t("explore")} <ArrowRight size={17} /></Link>
              <Link href="/register" className="outline">Request trainee access</Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-teal-700" /> WASH awareness</span>
              <span className="flex items-center gap-2"><BookOpen size={16} className="text-teal-700" /> Practical learning</span>
              <span className="flex items-center gap-2"><Sparkles size={16} className="text-teal-700" /> Community impact</span>
            </div>
          </div>

          <div className="hero-visual relative mx-auto flex w-full max-w-[540px] items-center justify-center">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-photo-frame">
              <img src="/images/field-action.svg" alt="Illustration of a community water quality field activity" className="hero-photo" />
              <div className="hero-photo-shade" />
              <div className="hero-photo-label">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-700 text-white"><Droplets size={23} /></span>
                <span><b>WATER QUALITY • WASH</b><small>Knowledge for healthier communities</small></span>
              </div>
            </div>
            <div className="hero-stat"><span className="stat-icon"><Activity size={18} /></span><span><b>Learn • Practice • Protect</b><small>Household water treatment</small></span></div>
          </div>
        </div>
      </section>

      <section className="wrap learning-section py-16 md:py-20">
        <div className="section-heading mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">THE LEARNING PATHWAY</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173b50] md:text-4xl">{t("modules")}</h2>
          <p className="mt-4 text-sm leading-7 text-slate-500 md:text-base">Explore four practical household water-treatment modules, with clear learning goals and visual demonstrations.</p>
        </div>
        <ModuleCards />
      </section>

      <section className="feature-band py-16 md:py-20">
        <div className="wrap">
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow">OUR APPROACH</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#173b50]">Knowledge that supports safer water</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">A learning experience connecting sound water-treatment principles with household practice and community WASH priorities.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [Activity, "Practical methods", "Understand treatment options, correct operation and safe maintenance."],
              [ShieldCheck, "Safety first", "Emphasize hygiene, water-quality verification and responsible practice."],
              [Droplets, "Community-centred", "Connect technical learning with household needs and healthier communities."]
            ].map(([Icon, title, description]: any) => (
              <article className="feature-card" key={title}>
                <span className="feature-icon"><Icon size={25} /></span>
                <h3 className="mt-5 text-lg font-extrabold text-[#173b50]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ImageCarousel />
    </>
  );
}
