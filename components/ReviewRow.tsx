"use client";

import Image from "next/image";
import { Pause, Play, X } from "lucide-react";
import { useRef, useState } from "react";

export type Review = { name: string; role: string; photo: string; quote: string; full: string[] };

function Person({ review, size }: { review: Review; size: number }) {
  return (
    <span className="reviewer">
      <Image src={review.photo} alt="" width={size} height={size} loading="eager" />
      <span>
        <strong>{review.name}</strong>
        {review.role}
      </span>
    </span>
  );
}

type Props = {
  title: string;
  /** Plural word used on the pause button, e.g. "reviews". */
  noun: string;
  reviews: Review[];
  direction?: "left" | "right";
};

const CARDS_TO_FILL_A_WIDE_SCREEN = 6;
const SECONDS_PER_CARD = 8;

export function ReviewRow({ title, noun, reviews, direction = "left" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Review>(reviews[0]);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  function show(review: Review) {
    setSelected(review);
    setOpen(true);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  // The track is two identical halves, so the loop has no visible jump. Short lists
  // repeat to fill a half. Only the first list is open to keyboards and screen readers.
  const repeats = Math.ceil(CARDS_TO_FILL_A_WIDE_SCREEN / reviews.length);
  const row = (index: number) => {
    const copy = index > 0;
    return (
      <ul key={index} className="reviews-row" aria-hidden={copy || undefined}>
        {reviews.map((review) => (
          <li key={review.name}>
            <button
              type="button"
              className="review"
              aria-haspopup="dialog"
              tabIndex={copy ? -1 : undefined}
              onClick={() => show(review)}
            >
              <span className="review-quote">“{review.quote}”</span>
              <Person review={review} size={64} />
              <span className="review-more">Read full review</span>
            </button>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      <div className="reviews-head">
        <h3>{title}</h3>
        <button type="button" className="reviews-toggle" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
          {paused ? "Play" : "Pause"} {noun}
        </button>
      </div>
      <div
        className="reviews"
        data-paused={paused || open}
        onFocus={(event) => {
          // Keyboard users: bring the focused card fully into view.
          const card = event.target;
          const row = event.currentTarget;
          const track = row.firstElementChild as HTMLElement;
          const animation = track.getAnimations()[0];
          if (!card.matches(":focus-visible")) return;
          if (!animation) return card.scrollIntoView({ block: "nearest", inline: "center" });
          const duration = Number(animation.effect!.getComputedTiming().duration);
          const offset = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
          row.scrollLeft = 0;
          const progress = Math.max(0, offset - 24) / (track.offsetWidth / 2);
          animation.currentTime = (direction === "right" ? 0.9999 - progress : progress) * duration;
        }}
      >
        <div
          className="reviews-track"
          style={{
            animationDuration: `${repeats * reviews.length * SECONDS_PER_CARD}s`,
            animationDirection: direction === "right" ? "reverse" : "normal",
          }}
        >
          {Array.from({ length: repeats * 2 }, (_, index) => row(index))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="review-dialog"
        aria-label={`Review from ${selected.name}`}
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        <div className="review-full">
          <div className="review-full-head">
            <Person review={selected} size={88} />
            <button type="button" aria-label="Close review" onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden />
            </button>
          </div>
          <blockquote>
            {selected.full.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </blockquote>
        </div>
      </dialog>
    </>
  );
}
