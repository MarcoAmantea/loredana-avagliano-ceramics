"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SocialLinks } from "./SocialLinks";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function LanguageSwitch() {
  const { locale, setLocale, content } = useLanguage();
  return <div className="languages" role="group" aria-label={content.ui.language}>
    {content.languages.map(language => <button key={language.code} type="button" lang={language.code}
      aria-label={language.name} aria-pressed={language.code === locale}
      onClick={() => setLocale(language.code)}>{language.label}</button>)}
  </div>;
}

export function SiteHeader() {
  const { content: c } = useLanguage();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 48);
    const wide = window.matchMedia("(min-width: 900px)");
    const resize = () => { if (wide.matches) dialog.current?.close(); };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    wide.addEventListener("change", resize);
    return () => { window.removeEventListener("scroll", sync); wide.removeEventListener("change", resize); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  useEffect(() => { dialog.current?.close(); }, [pathname]);

  const menuLinks = c.navigation.map(item => <Link key={item.href} href={item.href}
    aria-current={(item.href === "/opere/" && pathname.startsWith("/opere/")) || pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") ? "page" : undefined}
    onClick={() => dialog.current?.close()}>{item.label}</Link>);
  const brand = <Link className="brand" href="/" aria-label={c.artist.name + " · Home"} onClick={() => dialog.current?.close()}>
    <svg viewBox="0 0 86 55" className="seal" fill="none" stroke="currentColor" role="img" aria-label="LA" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 38C17 35 33 18 35 9C37 -2 23 10 18 23C11 41 13 44 31 40C42 37 52 33 62 34" strokeWidth="2.2"/>
      <path d="M29 48C43 31 54 16 66 8C61 18 53 56 72 44L80 37M40 31C52 29 62 28 72 29" strokeWidth="2.1"/>
    </svg></Link>;
  return <header className={"header" + (scrolled ? " scrolled" : pathname === "/" ? " on-film" : "")}>
    <a className="skip" href="#main">{c.ui.skip}</a>
    <div className="header-inner">{brand}<nav className="desktop-nav" aria-label={c.editorial.nav}>{menuLinks}</nav>
      <div className="header-tools"><LanguageSwitch /><SocialLinks /><button type="button" className="mobile-toggle icon-button"
        aria-label={c.editorial.menu} aria-haspopup="dialog" aria-controls="site-menu" aria-expanded={open}
        onClick={() => { dialog.current?.showModal(); setOpen(true); }}><Menu /></button></div>
    </div>
    <dialog id="site-menu" className="menu-dialog" ref={dialog} onClose={() => setOpen(false)} aria-label={c.editorial.nav}>
      <div className="mobile-top">{brand}<button type="button" className="icon-button" autoFocus aria-label={c.editorial.close}
        onClick={() => dialog.current?.close()}><X /></button></div>
      <nav className="mobile-nav" aria-label={c.editorial.nav}>{menuLinks}</nav>
      <div className="mobile-bottom"><SocialLinks /><LanguageSwitch /></div>
    </dialog>
  </header>;
}

