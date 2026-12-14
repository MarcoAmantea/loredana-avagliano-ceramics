"use client";
import { artist } from "@/data/siteContent";

export function SocialLinks({ labels = false }: { labels?: boolean }) {
  return <div className={"socials" + (labels ? " named" : "")}>
    {[["Instagram",artist.instagramUrl], ["Facebook",artist.facebookUrl]].map(([name,url]) =>
      <a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer">
        <img src={"/images/logo/"+name.toLowerCase()+".svg"} alt="" width="19" height="19"/>
        {labels && <span>{name}</span>}
      </a>)}
  </div>;
}
