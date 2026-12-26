"use client";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { projects, type Project } from "../../../content/projects";
import { Showcase } from "./Showcase";

function Detail({ p }: { p: Project }) {
  return (
    <>
        <p className="text-sm text-neutral-500">{p.category} · {p.team}</p>
        <h3 className="mt-1 text-3xl font-bold md:text-5xl">{p.name}</h3>
        <div className="mt-6 rounded-3xl bg-neutral-100 p-6">
          <p className="text-lg">{p.summary}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-neutral-600">{p.role.map((r) => <li key={r}>{r}</li>)}</ul>
          <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full bg-black px-3 py-1 text-sm text-white">{t}</li>)}</ul>
          <div className="mt-5 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium transition hover:bg-neutral-50">
                {l.label} <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {p.shots.map((s) => <Image key={s.src} src={s.src} alt={s.alt} width={1600} height={1000} className="h-auto w-full rounded-2xl border border-neutral-200" />)}
        </div>
    </>
  );
}

export function Projects() {
  return (
    <Showcase title="My Projects" noun="project" items={projects.map((p) => ({ key: p.slug, category: p.category, name: p.name, color: p.color, cover: p.shots[0].src, label: p.name, detail: <Detail p={p} /> }))} />
  );
}
