"use client";
import { ChevronRight, Download, FileText, MapPin } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import type { CardName } from "@/lib/answers";
import { education, leadership } from "../../../content/experience";
import { fun } from "../../../content/fun";
import { profile } from "../../../content/profile";
import { skills } from "../../../content/skills";
import { Certifications } from "./Certifications";
import { Projects } from "./Projects";

const ease = [0.19, 1, 0.22, 1] as const;
const fadeUp = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: "easeOut" as const, delay } });
const pill = "rounded-full bg-neutral-100 px-3 py-1 text-sm";

function Profile() {
  return (
    <section className="grid items-start gap-6 md:grid-cols-[16rem_1fr]">
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease }} className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-3xl bg-neutral-100 md:w-64">
        <Image src="/photo.jpg" alt={profile.name} fill sizes="256px" className="object-cover object-top" />
      </motion.div>
      <div>
        <motion.div {...fadeUp(0)}>
          <h2 className="text-2xl font-bold md:text-4xl">{profile.name}</h2>
          <p className="mt-1 flex items-center gap-1 text-neutral-500"><MapPin size={16} /> {profile.city}</p>
        </motion.div>
        <motion.p {...fadeUp(0.2)} className="mt-4 leading-relaxed">{profile.bio}</motion.p>
        <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }} className="mt-4 flex flex-wrap gap-2">
          {profile.tags.map((t) => <li key={t} className={pill}>{t}</li>)}
        </motion.ul>
      </div>
    </section>
  );
}

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function Skills() {
  return (
    <motion.section initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease }}>
      <h2 className="text-2xl font-bold md:text-4xl">Skills &amp; Expertise</h2>
      <motion.div variants={stagger} initial="hidden" animate="visible" className="mt-5 space-y-5">
        {skills.map((g) => (
          <motion.div key={g.title} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}>
            <h3 className="mb-2 font-semibold">{g.title}</h3>
            <motion.ul variants={stagger} className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <motion.li key={s} variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } } }} whileHover={{ scale: 1.04, transition: { duration: 0.2 } }} className="rounded-full bg-black px-3 py-1.5 text-sm text-white">
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}

type Row = { title: string; detail: string; side: string; badge?: string };

function Rows({ heading, items }: { heading: string; items: Row[] }) {
  return (
    <div>
      <h2 className="text-xl font-bold">{heading}</h2>
      <ul className="mt-2 divide-y divide-neutral-200 rounded-3xl bg-neutral-100 px-5">
        {items.map((i) => (
          <li key={i.title} className="flex flex-wrap justify-between gap-x-4 py-3">
            <div className="min-w-0 flex-1 basis-64">
              <p className="font-medium">{i.title}</p>
              <p className="text-sm text-neutral-500">{i.detail}</p>
              {i.badge && <p className="mt-1 w-fit rounded-full bg-white px-3 py-0.5 text-xs font-medium">{i.badge}</p>}
            </div>
            <p className="text-sm font-medium">{i.side}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <motion.section {...fadeUp(0)}>
      <Rows heading="Education" items={education.map((e) => ({ title: e.school, detail: e.detail, side: e.score }))} />
    </motion.section>
  );
}

function Leadership() {
  return (
    <motion.section {...fadeUp(0)} className="space-y-6">
      <Rows heading="Leadership &amp; Extracurricular" items={leadership.map((l) => ({ title: l.title, detail: l.detail, side: l.years, badge: l.proudest ? "Proudest moment" : undefined }))} />
      {fun.proudest.photo && <Image src={fun.proudest.photo} alt={fun.proudest.title} width={1200} height={800} className="h-auto w-full rounded-3xl" />}
      <div>
        <h3 className="mb-2 font-semibold">Hobbies</h3>
        <ul className="flex flex-wrap gap-2">{fun.hobbies.map((h) => <li key={h} className={pill}>{h}</li>)}</ul>
      </div>
    </motion.section>
  );
}

function Contact() {
  const rows = [{ label: profile.email, url: `mailto:${profile.email}` }, ...profile.links];
  return (
    <motion.section {...fadeUp(0)} className="rounded-3xl bg-neutral-100 p-6 md:p-8">
      <h2 className="text-2xl font-bold md:text-3xl">Contact</h2>
      <ul className="mt-4 divide-y divide-neutral-200">
        {rows.map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-3 py-3 font-medium hover:text-[#0171E3]">
              <span className="min-w-0 break-words">{r.label}</span>
              <ChevronRight size={18} className="shrink-0 transition group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}

function Resume() {
  return (
    <motion.a {...fadeUp(0)} whileHover={{ scale: 1.01 }} href={profile.resume} download className="flex items-center gap-4 rounded-3xl bg-neutral-100 p-5">
      <FileText size={32} className="shrink-0 text-[#0171E3]" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{profile.name}: Resume</span>
        <span className="block text-sm text-neutral-500">PDF · December 2026</span>
      </span>
      <span className="rounded-full bg-black p-3 text-white"><Download size={18} /></span>
    </motion.a>
  );
}

function Availability() {
  const a = profile.availability;
  return (
    <motion.section {...fadeUp(0)} className="rounded-3xl bg-neutral-100 p-6 md:p-8">
      <p className="flex items-center gap-2 text-sm font-medium">
        <span className="relative flex size-2.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-75" />
          <span className="relative size-2.5 rounded-full bg-green-500" />
        </span>
        Available for an internship
      </p>
      <h2 className="mt-3 text-2xl font-bold">{a.roles.join(", ")}</h2>
      <p className="mt-2 text-neutral-600">{profile.city} · Start: {a.start}</p>
      <p className="mt-4">What I bring: two solo projects built and tested end to end, one team system deployed on AWS, and a 9.37 CGPA.</p>
      <a href={`mailto:${profile.email}`} className="mt-5 inline-block rounded-full bg-black px-6 py-3 text-white transition hover:bg-neutral-800 active:scale-95">Contact me</a>
    </motion.section>
  );
}

const cards: Record<CardName, () => React.ReactNode> = {
  profile: Profile, projects: Projects, skills: Skills, experience: Experience, leadership: Leadership, certifications: Certifications, contact: Contact, resume: Resume, availability: Availability,
};

export function Card({ name }: { name: CardName }) {
  const C = cards[name];
  return <C />;
}
