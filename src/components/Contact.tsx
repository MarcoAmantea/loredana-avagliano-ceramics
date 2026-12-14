"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SocialLinks } from "./SocialLinks";
import { Photo } from "./Gallery";

type Status = "idle" | "sending" | "sent" | "failure" | "preview";

export function Contact() {
  const { content:c, locale } = useLanguage();
  const t = c.editorial;
  const [status, setStatus] = useState<Status>("idle");
  const [work, setWork] = useState("");
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("opera");
    setWork(c.works.find(w => w.slug === slug)?.title ?? "");
  }, [c.works]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const body = new URLSearchParams();
    for (const [key, val] of new FormData(form)) {
      if (typeof val !== "string") continue;
      if (["name", "email", "subject", "message"].includes(key) && !val.trim()) {
        const input = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
        input.setCustomValidity(t.invalid);
        input.reportValidity();
        return;
      }
      body.append(key, val.trim());
    }
    setStatus("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    try {
      const result = await fetch(form.action, {
        method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:body.toString(), signal:controller.signal
      });
      if (!result.ok || (await result.text()).includes("loav-form-definition")) throw new Error();
      if (result.headers.get("X-LoAv-Preview") === "1") {
        setStatus("preview");
      } else {
        setStatus("sent");
        form.reset();
      }
    } catch { setStatus("failure"); }
    finally { clearTimeout(timeout); }
  }

  return <div className="contact-grid">
    <div className="contact-intro">
      <p className="eyebrow">{c.artist.studio} &nbsp; / &nbsp; {c.shortLocation}</p>
      <h1 className="page-title">{c.nav.contact}</h1>
      <p className="body-copy">{t.contactIntro}</p>
      <a className="text-link mail" href={"mailto:" + c.artist.email}>{c.artist.email}<ArrowUpRight /></a>
      <SocialLinks labels />
      <Photo item={c.home.workshop} sizes="(max-width: 720px) 90vw, 40vw" />
    </div>
    <div className="letter">
      <h2>{t.write}</h2>
      <form name="contatto" method="POST" action="/netlify-forms.html" onSubmit={submit}
        hidden={status==="sent"} onInput={e => {
          (e.target as HTMLInputElement).setCustomValidity("");
          if (status !== "sending") setStatus("idle");
        }}>
        <input type="hidden" name="form-name" value="contatto" />
        <input type="hidden" name="language" value={locale}/>
        <div hidden><label>Leave empty<input tabIndex={-1} autoComplete="off" name="bot-field"/></label></div>
        <fieldset disabled={status==="sending"}>
          <div className="form-pair">
            <label>{t.name}<input ref={first} name="name" required autoComplete="name" maxLength={100} /></label>
            <label>{t.email}<input type="email" name="email" required autoComplete="email" maxLength={254}/></label>
          </div>
          <label>{t.reason}<input name="subject" required maxLength={160} defaultValue={work ? t.enquire+" · "+work : ""}/></label>
          <label>{t.message}<textarea rows={4} name="message" required maxLength={4000}/></label>
          <p className="form-note">{t.privacy}</p>
          <button type="submit" className="solid-link">{status==="sending"?t.sending:t.submit}<ArrowRight size={19}/></button>
        </fieldset>
      </form>
      <div role="status" aria-live="polite" className={"submission " + status}>
        {status==="sent" && <><Check/><p>{t.sent}</p><button className="text-link" onClick={()=>{setStatus("idle"); requestAnimationFrame(()=>first.current?.focus());}}>{t.newMessage}<ArrowRight/></button></>}
        {status==="failure" && <p>{t.failure} <a href={"mailto:"+c.artist.email}>{c.artist.email}</a></p>}
        {status==="preview" && <p>{t.preview}</p>}
      </div>
    </div>
  </div>;
}
