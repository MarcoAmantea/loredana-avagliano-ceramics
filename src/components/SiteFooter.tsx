"use client";

import Link from "next/link";
import { SocialLinks } from "./SocialLinks";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function SiteFooter() {
  const { content: c } = useLanguage();
  const images = [...c.works.map(w => w.image), c.home.workshop, ...c.process.images, ...c.projects.map(p => p.image)];
  return <footer className="footer"><div className="wrap">
    <div className="footer-main">
      <div><Link href="/" className="footer-signature">{c.artist.name}</Link><p>{c.artist.studio} · {c.shortLocation}</p></div>
      <nav aria-label={c.editorial.footer}>{c.navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <div className="footer-contacts">
        {c.artist.email && <a href={`mailto:${c.artist.email}`}>{c.artist.email}</a>}
        <SocialLinks labels />
      </div>
    </div>
    <div className="colophon">
      <small>© {new Date().getUTCFullYear()} {c.artist.name}</small>
      <details id="credits"><summary>{c.editorial.credits}</summary>
        <p>{c.editorial.draft} {c.editorial.photoNote}</p>
        <a href="https://www.pexels.com/video/molding-a-clay-pot-using-pottery-wheel-9363336/" target="_blank" rel="noreferrer">Film I · Mikhail Nilov ↗</a>
        <a href="https://www.pexels.com/video/close-up-video-of-a-woman-molding-a-clay-9363327/" target="_blank" rel="noreferrer">Film II · Mikhail Nilov ↗</a>
        {images.filter(i => i.sourceUrl).map(i => <a key={i.src} href={i.sourceUrl} target="_blank" rel="noreferrer">{i.credit} ↗</a>)}
      </details>
      <a href="#main">{c.editorial.top}<ArrowUp size={15}/></a>
    </div>
  </div></footer>;
}


