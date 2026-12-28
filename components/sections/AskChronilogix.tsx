"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Ask Chronilogix — a conversation section.

   The conversation sits straight on the warm section ground, no card, in a
   quiet, document-like style: the visitor's questions as small tinted
   bubbles on the right, Roni's answers as plain text on the left, a source
   chip, follow-up suggestions, and a two-row composer at the bottom.

   The exchange is a scripted sample for the design. All copy is DRAFT and
   needs Steven's sign-off. No dollar amounts, no anonymous quotes, 988 as
   plain text only. */

type Turn =
  | { from: "you"; text: string }
  | { from: "roni"; body: ReactNode; source?: string };

const CONVERSATION: Turn[] = [
  {
    from: "you",
    text: "I run benefits for a mid-size employer. Is this another wellness chatbot?",
  },
  {
    from: "roni",
    body: (
      <>
        Not quite. Chronilogix coaches with <b className="font-semibold text-ink">Motivational Interviewing</b>,
        built on <b className="font-semibold text-ink">Dr. Ken Resnicow’s 30 years</b> of research. Millie and I
        remember each member’s goals from one conversation to the next.
      </>
    ),
  },
  { from: "you", text: "Does it reach the people who never engage?" },
  {
    from: "roni",
    body: (
      <>
        It does. With Chronilogix, Aetna identified and engaged{" "}
        <b className="font-semibold text-ink">an additional 25% of employees</b> not previously receiving care.
      </>
    ),
    source: "Aetna case study",
  },
];

/* Start time (ms) of each line: four turns, then the two follow-ups. */
const STAGGER = [150, 650, 1250, 1750, 2200, 2350];

const SUGGESTIONS = [
  "How is member data protected?",
  "What does a coaching check-in look like?",
];

export function AskChronilogix() {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);

  // Play the conversation once, when the section first comes into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Each line fades in where it sits, one after another (~2.6 s in all).
  const fade = play ? "chat-fade" : "opacity-0";
  const at = (n: number): CSSProperties => ({ animationDelay: `${STAGGER[n]}ms` });

  return (
    <section
      ref={ref}
      id="ask-chronilogix"
      className="section flex flex-col bg-gradient-to-b from-paper-warm via-brand-50 to-brand-100/70 !py-8 lg:min-h-[85vh] lg:!py-10"
    >
      <div className="container-page flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col">
          <div className="mx-auto w-full max-w-[540px]">
          <h2 className="text-center font-serif text-[28px] font-normal leading-[1.15] tracking-[-0.015em] text-ink">
            See what a Chronilogix
            <br />
            conversation feels like.
          </h2>

          {/* Conversation, straight on the section ground */}
          <ol className="mt-8 flex flex-col gap-4" aria-label="Sample conversation">
            {CONVERSATION.map((turn, i) =>
              turn.from === "you" ? (
                <li key={i} className={`flex justify-end ${fade}`} style={at(i)}>
                  <p className="max-w-[80%] rounded-[16px] bg-brand-100 px-4 py-2.5 text-[15px] leading-snug text-ink">
                    {turn.text}
                  </p>
                </li>
              ) : (
                <li key={i} className={`pr-4 text-[15px] leading-relaxed text-ink-soft ${fade}`} style={at(i)}>
                  <p>{turn.body}</p>
                  {turn.source && (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[12px] text-ink-muted">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-100 text-[10px] font-semibold text-brand-800">
                        1
                      </span>
                      {turn.source}
                    </span>
                  )}
                </li>
              ),
            )}
          </ol>

          {/* Follow-ups, pushed down to sit just above the composer */}
          <div className="mt-5 flex flex-col items-end gap-2">
            {SUGGESTIONS.map((s, k) => (
              <button
                key={s}
                type="button"
                style={at(CONVERSATION.length + k)}
                className={`${fade} rounded-[12px] border border-ink/10 bg-white/80 px-3.5 py-1.5 text-[13px] text-ink-soft shadow-[0_1px_2px_rgba(15,20,25,0.04)] transition hover:border-ink/25 hover:bg-white hover:text-ink`}
              >
                {s}
              </button>
            ))}
          </div>

          </div>

          {/* Composer, anchored to the bottom and a touch wider than the chat */}
          <div className="mt-auto rounded-[20px] border border-ink/[0.06] bg-white px-4 pb-2.5 pt-3.5 shadow-[0_2px_4px_rgba(15,20,25,0.03),0_16px_36px_-16px_rgba(122,46,12,0.25)] transition focus-within:border-ink/20">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask Roni about coaching, privacy or outcomes…"
              aria-label="Ask Roni about Chronilogix"
              className="w-full bg-transparent text-[15px] text-ink placeholder:text-ink-subtle focus:outline-none"
            />
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                aria-label="Add"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-ink-soft transition hover:bg-brand-100"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <span className="flex items-center gap-1.5 text-[13px] text-ink-subtle">
                <BookIcon />
                Research
              </span>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Voice input"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-ink-soft transition hover:bg-brand-100"
                >
                  <MicIcon />
                </button>
                <button
                  type="button"
                  aria-label="Send"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition hover:bg-brand-accent"
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M7 11.5V2.5M3 6.5 7 2.5l4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-center text-[12px] text-ink-subtle">
            Roni answers from Chronilogix’s published research, case studies and policies.
          </p>
        </div>
      </div>
      <style>{`
        @keyframes chat-fade { from { opacity: 0 } to { opacity: 1 } }
        .chat-fade { animation: chat-fade 450ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) { .chat-fade { animation: none; } }
      `}</style>
    </section>
  );
}

function MicIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="6" y="2" width="4" height="8" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.5 7v1a4.5 4.5 0 0 0 9 0V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 12.5V14M6 14h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 4c-1.4-1-3.4-1.3-5.5-1v9.5c2.1-.3 4.1 0 5.5 1 1.4-1 3.4-1.3 5.5-1V3c-2.1-.3-4.1 0-5.5 1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 4v9.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
