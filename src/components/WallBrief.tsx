"use client";
import { useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";

const questions = [
  [
    "What needs attention?",
    "Cuts after fixture work",
    "Loose plaster behind a mirror",
    "A visible patch or sheen difference",
    "A showroom repaint",
  ],
  [
    "What finish is there now?",
    "Unknown finish",
    "Flat or low sheen",
    "Gloss or Full Gloss",
  ],
  [
    "When can the crew get in?",
    "Flexible access",
    "Between appointments",
    "Evenings or weekends only",
  ],
];
export function WallBrief({ source }: { source: string }) {
  const [answers, setAnswers] = useState([0, 0, 0]);
  const [scope, sheen, time] = answers;
  const selected = questions.map((q, i) => q[answers[i] + 1]);
  const plan = [
    [
      "Confirm which openings are cleared for closing and who will handle the fixtures.",
      "Check the backing and mounting plan before closing the wall.",
      "Review the patch from the side and price a blend alongside a corner-to-corner repaint.",
      "Map the display areas, protection and customer route before scheduling.",
    ][scope],
    [
      "Identify the existing coating and approve a sample.",
      "Check the repair boundary after the sample dries.",
      "Review a sample under the installed lights from two angles.",
    ][sheen],
    [
      "Confirm the number of visits and return window.",
      "Reserve a backup room until the handover check.",
      "Verify building access and any separate return charges.",
    ][time],
  ];
  const brief =
    selected.join(" · ") + ". " + plan.join(" ") + " (Guide: " + source + ")";
  const href =
    "/contact?" +
    new URLSearchParams({
      service:
        scope === 3
          ? "commercial-painting"
          : scope === 2
            ? "interior-painting"
            : "drywall-plaster-repair",
      projectBrief: brief,
    });
  return (
    <section
      id="wall-brief"
      className="bg-cream-200 my-10 p-5 sm:p-8 scroll-mt-36"
    >
      <p className="text-xs uppercase tracking-widest">Estimate planner</p>
      <h2 className="font-display text-3xl mt-2">Build a wall repair brief</h2>
      <div className="grid gap-4 my-5">
        {questions.map(([label, ...opts], i) => (
          <label key={label} className="font-semibold">
            {label}
            <select
              className="mt-1 p-3 bg-white w-full block font-normal border"
              value={answers[i]}
              onChange={(e) => {
                setAnswers(
                  answers.map((a, j) => (i === j ? Number(e.target.value) : a)),
                );
                track("Wall brief changed", { source, step: i + 1 });
              }}
            >
              {opts.map((opt, j) => (
                <option key={opt} value={j}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div aria-live="polite">
        <h3 className="font-semibold">Include in the estimate</h3>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          {plan.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <Link
        className="btn-primary mt-6"
        href={href}
        onClick={() => track("Wall brief estimate", { source, scope })}
      >
        Use this brief in my estimate →
      </Link>
      <p className="mt-3 text-sm">
        Review your selections and add photos on the next page. Nothing is
        submitted yet.
      </p>
    </section>
  );
}
