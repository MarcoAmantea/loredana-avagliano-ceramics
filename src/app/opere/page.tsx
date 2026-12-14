"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Grid2X2, List } from "lucide-react";
import { WorkCard } from "@/components/Gallery";

export default function Works() {
  const [list, setList] = useState(false);
  const { content: c, locale } = useLanguage();
  const [filter, setFilter] = useState("");
  useEffect(() => {
    const sync = () => setFilter(new URLSearchParams(location.search).get("serie") ?? "");
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const active = c.series.find(s => s.id === filter);
  function choose(id: string) {
    if (filter === id) return;
    const url = new URL(location.href);
    if (id) url.searchParams.set("serie", id);
    else url.searchParams.delete("serie");
    window.history.pushState(null, "", url);
    setFilter(id);
  }
  return <main className="page wrap" id="main">
    <div className="page-heading"><h1 className="page-title">{c.nav.works}</h1>
      <div className="view-mode">
        <button aria-pressed={!list} aria-label={locale==="it"?"Griglia":"Grid"} onClick={()=>setList(false)}><Grid2X2 /></button>
        <button aria-pressed={list} aria-label={locale==="it"?"Elenco":"List"} onClick={()=>setList(true)}><List /></button>
      </div></div>
    <div className="filters" role="group" aria-label={c.editorial.filter} aria-controls="catalogue">
      <button type="button" aria-pressed={!active} onClick={() => choose("")}>{c.ui.allSeries}</button>
      {c.series.map(s => <button type="button" key={s.id} aria-pressed={active?.id === s.id} onClick={() => choose(s.id)}>{s.title}</button>)}
    </div>
    <div key={filter+String(list)} className={list?"as-list":""} id="catalogue" aria-live="polite">{c.series.map((s,i) => {
      if (active && s !== active) return null;
      const works = c.works.filter(w => w.series === s.id);
      return <section key={s.id} className="series">
        <div className="series-heading"><h2><span className="eyebrow">0{i+1}</span>{s.title}</h2><p>{s.description}</p></div>
        <div className="series-grid">{works.map(w => <WorkCard key={w.slug} work={w} />)}</div>
      </section>;
    })}</div>
    <p className="preview-note">{c.editorial.draft}</p>
  </main>;
}

