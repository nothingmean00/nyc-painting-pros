"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { tribeca as p, estimate } from "@/lib/projects";
export function Comparison() {
  const [stage, setStage] = useState(0);
  const photo = p.photos[[21, 3, 13, 16][stage]];
  return (
    <figure>
      <Image
        src={photo.id}
        alt={photo.alt}
        width={1200}
        height={800}
        sizes="(min-width:1024px) 52vw,100vw"
        className="w-full aspect-[3/2] object-cover"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4">
        {["Before", "Inside", "Patched", "Finished"].map((name, i) => (
          <button
            key={name}
            aria-pressed={stage === i}
            onClick={() => {
              setStage(i);
              track("Tribeca comparison", { stage: name });
            }}
            className={
              "cursor-pointer py-4 border border-line " +
              (stage === i ? "bg-ink text-white" : "bg-white")
            }
          >
            {name}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" className="my-3 text-sm">
        {photo.alt}
      </figcaption>
    </figure>
  );
}
const chapters = [
  [0, "Showroom"],
  [3, "Openings"],
  [8, "Backing"],
  [11.5, "Skim coat"],
  [19.5, "Full Gloss"],
] as const;

export function Film() {
  const player = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  return (
    <div className="bg-ink-700 text-cream">
      <video
        ref={player}
        controls
        muted
        playsInline
        preload="none"
        poster={p.hero.id}
        aria-label="Silent film of the Tribeca wall restoration with on-screen descriptions"
        className="w-full aspect-video bg-black object-contain"
        onPlay={() => track("Tribeca film play")}
        onEnded={() => track("Tribeca film complete")}
        onTimeUpdate={event => {
          const seconds = event.currentTarget.currentTime;
          setActive(chapters.filter(([start]) => start <= seconds).length - 1);
        }}
        src={p.film}
      />
      <div className="flex flex-wrap" role="group" aria-label="Jump to a film chapter">
        {chapters.map(([start, title], i) => (
          <button
            key={title}
            aria-current={active === i ? "step" : undefined}
            className="grow basis-24 cursor-pointer text-left px-3 py-3 sm:px-5 border-t-2 border-white/20 hover:bg-white/10 aria-current:border-orange-300 aria-current:bg-white/10"
            onClick={() => {
              const video = player.current;
              if (!video) return;
              video.currentTime = start;
              void video.play().catch(() => video.focus());
            }}
          >
            <span className="block text-xs text-orange-200 tabular-nums">
              00:{String(Math.floor(start)).padStart(2,"0")}
            </span>
            <span className="block text-sm font-semibold mt-1">{title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const details = [
  [7, "The showroom", "Warm reds carry through the seating area."],
  [22, "At the opening", "The edges of the cut show how far the drywall repair needs to extend."],
  [23, "Behind the surface", "With the wall open, the crew can reach the backing."],
  [24, "Beyond the cut", "The white compound spreads well past the original openings."],
  [26, "Under side light", "Light from the sconce catches the edge of the blade."],
  [18, "The finished wall", "The gloss reflects the sconce light across the repaired area."],
] as const;

export function ProjectGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [photo, title, caption] = details[index];
  function step(delta: number) {
    setIndex(current => (current + delta + details.length) % details.length);
  }
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
        {details.map(([id, label], i) => (
          <button key={id} type="button" aria-haspopup="dialog"
            onClick={() => { setIndex(i); dialog.current?.showModal(); }}
            className="group cursor-zoom-in text-left">
            <span className="block overflow-hidden relative">
              <Image src={p.photos[id].id} alt={p.photos[id].alt}
                width={800} height={533} sizes="(min-width:1024px) 33vw,(min-width:640px) 50vw,100vw"
                className="w-full aspect-[3/2] object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              <span className="absolute right-2 bottom-2 bg-ink/90 text-white size-9 grid place-items-center text-xl" aria-hidden="true">+</span>
            </span>
            <span className="block pt-3 font-display text-xl"><span className="mr-3 text-xs font-sans text-muted">0{i+1}</span>{label}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Project photographs"
        className="m-auto bg-ink-700 text-cream w-[min(96vw,1120px)] max-h-[94dvh] backdrop:bg-black/80"
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}>
        <div className="flex items-center justify-between pl-5">
          <span className="text-xs uppercase tracking-widest">Tribeca · {index+1} / {details.length}</span>
          <button className="cursor-pointer p-4" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        <Image src={p.photos[photo].id} alt={p.photos[photo].alt} width={1800} height={1200}
          unoptimized className="w-full max-h-[62dvh] object-contain bg-black" />
        <div className="flex items-center justify-between gap-2 p-3">
          <button className="cursor-pointer p-3 text-2xl" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
          <p aria-live="polite" className="text-center text-sm"><strong className="block mb-1">{title}</strong>{caption}</p>
          <button className="cursor-pointer p-3 text-2xl" aria-label="Next photo" onClick={() => step(1)}>→</button>
        </div>
      </dialog>
    </>
  );
}
export function Quote({ repair = false }: { repair?: boolean }) {
  return (
    <Link
      className="btn-primary"
      href={
        repair
          ? "/contact?service=drywall-plaster-repair&projectBrief=Wall+repair+after+fixture+work+like+the+Tribeca+project."
          : estimate
      }
      onClick={() => track("Tribeca estimate", { repair })}
    >
      {repair
        ? "Upload wall photos for an estimate"
        : "Get a commercial estimate"}
    </Link>
  );
}
