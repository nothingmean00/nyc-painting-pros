"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { tribeca as p, estimate } from "@/lib/projects";
export function Comparison() {
  const [stage, setStage] = useState(0);
  const photo = p.photos[[1, 4, 13, 16][stage]];
  return (
    <figure>
      <Image
        src={photo.id}
        alt={photo.alt}
        width={1200}
        height={800}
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
export function Film() {
  return (
    <video
      controls
      muted
      playsInline
      preload="none"
      poster={p.hero.id}
      aria-label="Silent film of the Tribeca wall restoration with on-screen descriptions"
      className="w-full aspect-video bg-black"
      onPlay={() => track("Tribeca film play")}
      onEnded={() => track("Tribeca film complete")}
      src={p.film}
    />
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
