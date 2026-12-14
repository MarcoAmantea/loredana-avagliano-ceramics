"use client";

import { ArrowUpRight } from "lucide-react";
import { Photo, Credit } from "@/components/Gallery";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { content: c } = useLanguage();
  return <main className="page wrap" id="main"><h1 className="page-title">{c.nav.projects}</h1>
    {c.projects.map((p,i) => <article id={p.slug} key={p.slug} className="project-row">
      <figure><Photo hero={i===0} item={p.image} sizes="(max-width: 800px) 90vw, 50vw" /><figcaption><Credit item={p.image} /></figcaption></figure>
      <div className="project-text"><p className="eyebrow">0{i+1} &nbsp; / &nbsp; {p.subtitle}</p><h2>{p.title}</h2>
        {p.paragraphs.map(line => <p className="body-copy" key={line}>{line}</p>)}
        {p.link && <div className="project-links"><a className="text-link" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}<ArrowUpRight /></a>
        <a className="text-link" href="https://saharaclayinfo.wixsite.com/saharaclay/general-6" target="_blank" rel="noreferrer">{c.editorial.lab}<ArrowUpRight /></a></div>}
      </div>
    </article>)}
  </main>;
}
