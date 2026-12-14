"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { siteContent, type Locale, type SiteContent } from "@/data/siteContent";

const storageKey = "loav-language";
const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (next: Locale) => void;
  content: SiteContent;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The initial render matches the exported Italian HTML on every device.
  const pathname = usePathname();
  const [locale, update] = useState<Locale>("it");

  useEffect(() => {
    try {
      const choice = new URLSearchParams(location.search).get("lang");
      if (choice === "en" || choice === "it") {
        update(choice);
        localStorage.setItem(storageKey, choice);
      } else if (localStorage.getItem(storageKey) === "en") update("en");
    } catch { /* Storage is optional in private browsing. */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    const c = siteContent[locale];
    const path = pathname.replace(/\/$/, "");
    const work = c.works.find(item => path === `/opere/${item.slug}`);
    const section = c.navigation.find(item => item.href === path + "/");
    const title = !path ? undefined : work?.title ?? section?.label ?? c.editorial.notFound;
    const pageTitle = title ? title + " — " + c.artist.name : c.meta.title;
    const description = work?.description ?? c.meta.description;
    function setMetadata() {
      if (document.title !== pageTitle) document.title = pageTitle;
      const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (tag && tag.content !== description) tag.setAttribute("content", description);
    }
    // Static route metadata can be restored by Next after a language preference hydrates.
    const observer = new MutationObserver(setMetadata);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["content"] });
    setMetadata();
    return () => observer.disconnect();
  }, [locale, pathname]);

  function setLocale(next: Locale) {
    update(next);
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
    try { localStorage.setItem(storageKey, next); }
    catch { /* The in-memory preference still works. */ }
  }
  return <LanguageContext.Provider value={{ locale, setLocale, content: siteContent[locale] }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  if (!language) throw new Error("useLanguage requires LanguageProvider");
  return language;
}
