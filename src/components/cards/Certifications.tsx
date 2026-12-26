"use client";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { certifications, type Certification } from "../../../content/experience";
import { Showcase } from "./Showcase";

function Detail({ c }: { c: Certification }) {
  return (
    <>
      <p className="text-sm text-neutral-500">{c.issuer} · {c.date}</p>
      <h3 className="mt-1 text-2xl font-bold md:text-4xl">{c.name}</h3>
      <div className="mt-6 rounded-3xl bg-neutral-100 p-6">
        <p className="text-lg">{c.description}</p>
        <a href={c.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium transition hover:bg-neutral-50">
          View on Coursera <ExternalLink size={14} />
        </a>
      </div>
      <Image src={c.image} alt={`Certificate: ${c.name}`} width={1164} height={928} className="mt-6 h-auto w-full rounded-2xl border border-neutral-200" />
    </>
  );
}

export function Certifications() {
  return (
    <Showcase title="My Certifications" noun="certificate" items={certifications.map((c) => ({ key: c.url, category: c.issuer, name: c.short, color: c.color, cover: c.image, label: c.name, detail: <Detail c={c} /> }))} />
  );
}
