"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { content: c } = useLanguage();
  return <main id="main" className="page wrap"><h1 className="page-title">{c.editorial.notFound}</h1>
    <Link href="/" className="text-link">{c.editorial.returnHome}</Link></main>;
}
