import { useCallback, useRef, useState } from "react";
import ovenAfter from "../assets/oven-after.jpg";

/**
 * Draggable before/after comparison.
 * The "before" state is the same image treated with a CSS grime filter, so the
 * two frames stay pixel-aligned. LABELLED AS ILLUSTRATIVE — the owner must swap
 * in real before/after photos of their own work before launch.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(58);
  const [touched, setTouched] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setTouched(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) updateFromClientX(e.clientX);
  };
  const stopDrag = () => {
    draggingRef.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setTouched(true);
      setPos((p) => Math.max(4, p - 4));
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      setTouched(true);
      setPos((p) => Math.min(96, p + 4));
      e.preventDefault();
    }
  };

  return (
    <div>
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        className="relative select-none overflow-hidden rounded-xl border-4 border-coal shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)] touch-none cursor-ew-resize aspect-[4/3]"
      >
        {/* AFTER (base layer) */}
        <img
          src={ovenAfter}
          alt="Illustrative photo: the inside of an oven after a professional deep clean — gleaming stainless steel and clean glass"
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* BEFORE (clipped layer: same image, grime-filtered) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
          <img
            src={ovenAfter}
            alt=""
            className="ba-img-before absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div className="ba-grime absolute inset-0" />
        </div>

        {/* labels */}
        <span className="absolute left-3 top-3 rounded-sm bg-ink/85 px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ember">
          Before
        </span>
        <span className="absolute right-3 top-3 rounded-sm bg-flame px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
          After
        </span>

        {/* divider + handle */}
        <div className="absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-paper/90 shadow-[0_0_12px_rgba(0,0,0,0.6)]" />
          <div className="absolute top-1/2 -ml-6 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-paper bg-flame text-ink shadow-lg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 7l-5 5 5 5" />
              <path d="M16 7l5 5-5 5" />
            </svg>
          </div>
        </div>

        {/* keyboard-accessible slider control */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison. Use the left and right arrow keys to move the divider."
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKeyDown}
          className="absolute inset-0 focus-visible:outline-none"
        />

        {/* drag hint */}
        {!touched && (
          <div className="ba-hint pointer-events-none absolute bottom-4 left-1/2 rounded-full bg-ink/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-paper">
            ◂&nbsp;Drag&nbsp;▸
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-ash">
        Illustrative image — replace with before/after photos of your own jobs.{" "}
        <span className="font-semibold text-ember">[PLACEHOLDER]</span>
      </p>
    </div>
  );
}
