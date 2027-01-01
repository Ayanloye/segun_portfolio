"use client";

import Image from "next/image";
import { Pause, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { students } from "@/app/content";

type Student = (typeof students)[number];

function Person({ student, size }: { student: Student; size: number }) {
  return (
    <span className="student">
      <Image src={student.photo} alt="" width={size} height={size} loading="eager" />
      <span>
        <strong>{student.name}</strong>
        {student.role}
      </span>
    </span>
  );
}

export function StudentReviews() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Student>(students[0]);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);

  function show(student: Student) {
    setSelected(student);
    setOpen(true);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  // Two identical rows follow each other, so the loop has no visible jump.
  // The second is hidden from keyboards and screen readers.
  const row = (copy: boolean) => (
    <ul className="reviews-row" aria-hidden={copy || undefined}>
      {students.map((student) => (
        <li key={student.name}>
          <button
            type="button"
            className="review"
            aria-haspopup="dialog"
            tabIndex={copy ? -1 : undefined}
            onClick={() => show(student)}
          >
            <span className="review-quote">“{student.quote}”</span>
            <Person student={student} size={64} />
            <span className="review-more">Read full review</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <div className="reviews-head">
        <h3>From my students</h3>
        <button type="button" className="reviews-toggle" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
          {paused ? "Play reviews" : "Pause reviews"}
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
          animation.currentTime = (Math.max(0, offset - 24) / (track.offsetWidth / 2)) * duration;
        }}
      >
        <div className="reviews-track">
          {row(false)}
          {row(true)}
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
            <Person student={selected} size={88} />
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
