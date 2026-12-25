"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowUpRight, Droplets, Filter, Sun, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

const items = [
  { slug: "biosand-filtration", title: "Biosand Filtration", am: "ባዮሳንድ ማጣሪያ", desc: "Slow-sand household treatment, filter operation and safe maintenance.", image: "/images/biosand.jpg", alt: "Biosand household water filter", Icon: Filter },
  { slug: "ceramic-filters", title: "Ceramic Filters", am: "ሴራሚክ ማጣሪያ", desc: "Porous ceramic filtration, cleaning practices and hygienic storage.", image: "/images/ceramic.jpg", alt: "Ceramic household water filter", Icon: Droplets },
  { slug: "sodis", title: "SODIS – Solar Disinfection", am: "የፀሐይ ብርሃን ማጽጃ", desc: "Solar disinfection principles, suitable conditions and safe handling.", image: "/images/sodis.jpg", alt: "Solar water disinfection using sunlight", Icon: Sun },
  { slug: "chlorination", title: "Chlorination", am: "የክሎሪን አጠቃቀም", desc: "Disinfection principles, contact time and residual verification.", image: "/images/field-action.jpg", alt: "Community water quality field activity", Icon: ShieldCheck }
];

export default function ModuleCards() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((module, index) => (
        <article key={module.slug} className="module-card group">
          <div className="module-image-wrap">
            <Image src={module.image} alt={module.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="module-image" />
            <span className="module-number">MODULE 0{index + 1}</span>
            <span className="module-image-icon"><module.Icon size={21} /></span>
          </div>
          <div className="p-6 md:p-7">
            <h3 className="text-xl font-black text-[#173b50]">{lang === "am" ? module.am : module.title}</h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{module.desc}</p>
            <div className="mt-5 border-t border-slate-100 pt-4">
              {user && !user.mustChangePassword ? (
                <Link className="module-link" href={"/trainings/" + module.slug}>{t("start")} <ArrowUpRight size={17} /></Link>
              ) : (
                <Link className="module-link module-locked" href="/login"><Lock size={15} /> {t("locked")}</Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}