"use client";

import * as React from "react";
import Image from "next/image";
import { Hand, Sparkles } from "lucide-react";
import { ABOUT_PHOTO_CAPTIONS, ABOUT_QUICK_NOTES } from "@/data/about";
import { PROFILE } from "@/data/profile";

export function AboutIntro() {
  const [noteIndex, setNoteIndex] = React.useState(0);
  const [captionIndex, setCaptionIndex] = React.useState(0);

  return (
    <section
      aria-labelledby="about-intro-heading"
      className="font-about-intro relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent dark:text-lavender">
              Personal Journal &amp; Story
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground">
              <span
                className="h-2 w-2 rounded-full bg-success"
                aria-hidden="true"
              />
              {PROFILE.location}
            </span>
          </div>

          <h1
            id="about-intro-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            A little about me
          </h1>

          <div className="flex max-w-prose flex-col gap-4">
            <p className="text-base leading-relaxed text-muted sm:text-[17px]">
              {PROFILE.introParagraphs[0]}
            </p>
            <p className="text-base leading-relaxed text-muted sm:text-[17px]">
              {PROFILE.introParagraphs[1]}
            </p>
          </div>

          {/* Interactive Quick Note Pill */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() =>
                setNoteIndex((prev) => (prev + 1) % ABOUT_QUICK_NOTES.length)
              }
              className="inline-flex items-center gap-2 rounded-full border border-border bg-accent-soft px-4 py-2.5 text-sm font-medium text-accent-soft-fg transition-colors duration-200 hover:border-accent"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Shuffle a quick note
            </button>

            <p
              aria-live="polite"
              className="max-w-md text-[15px] leading-relaxed text-foreground"
            >
              {ABOUT_QUICK_NOTES[noteIndex]}
            </p>
          </div>
        </div>

        {/* Scrapbook Profile Polaroid Frame */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <button
            type="button"
            onClick={() =>
              setCaptionIndex(
                (prev) => (prev + 1) % ABOUT_PHOTO_CAPTIONS.length
              )
            }
            aria-label="Cycle photo caption"
            className="group relative w-full max-w-xs rotate-1 rounded-2xl border border-border bg-surface-elevated p-4 pb-6 text-left transition-transform duration-300 hover:rotate-0"
          >
            {/* Decorative Washi Tape */}
            <span
              className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-sm border border-accent/30 bg-accent/25"
              aria-hidden="true"
            />

            <div className="aspect-square overflow-hidden rounded-xl border border-border bg-surface">
              <Image
                src="/images/siddhant_avatar.jpg"
                alt={`${PROFILE.name} portrait`}
                width={320}
                height={320}
                priority
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-4">
              <span className="text-[15px] font-medium text-foreground">
                {ABOUT_PHOTO_CAPTIONS[captionIndex]}
              </span>
              <Hand
                className="h-4 w-4 shrink-0 text-accent dark:text-lavender"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

