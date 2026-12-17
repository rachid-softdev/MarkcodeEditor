/**
 * Lightweight CSS-only SVG motion for the landing page.
 * No JS loop, canvas, SVG filter or external asset: tiny transform/opacity
 * loops plus one-shot path draws, disabled under prefers-reduced-motion.
 */

export function HeroSignalSvg({ className = "" }: { className?: string }) {
  return (
    <div className={`lp-signal ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 320 320" fill="none" aria-hidden="true" focusable="false">
        <circle className="lp-signal__ring lp-signal__ring--outer" cx="160" cy="160" r="138" />
        <circle
          className="lp-signal__ring lp-signal__ring--dashed lp-signal__spin"
          cx="160"
          cy="160"
          r="106"
        />
        <circle
          className="lp-signal__ring lp-signal__ring--dashed lp-signal__spin lp-signal__spin--reverse"
          cx="160"
          cy="160"
          r="74"
        />
        <path className="lp-signal__arc" d="M44 160A116 116 0 0 1 160 44" />
        <path className="lp-signal__arc lp-signal__arc--short" d="M212 264A72 72 0 0 1 264 212" />
        <circle className="lp-signal__node lp-signal__node--a" cx="160" cy="54" r="3.5" />
        <circle className="lp-signal__node lp-signal__node--b" cx="266" cy="160" r="3" />
        <circle className="lp-signal__node lp-signal__node--c" cx="234" cy="66" r="2.5" />
        <circle className="lp-signal__node lp-signal__node--d" cx="74" cy="226" r="2.5" />
        <circle className="lp-signal__node lp-signal__node--e" cx="122" cy="254" r="2" />
      </svg>
    </div>
  );
}

export function SignalWaveSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`lp-wave ${className}`.trim()}
      viewBox="0 0 140 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="lp-wave__line" d="M2 16h30l8-8 7 16 7-12 5 4h34l6-6 5 12 5-6h30" />
      <circle className="lp-wave__dot lp-wave__dot--a" cx="2" cy="16" r="2.4" />
      <circle className="lp-wave__dot lp-wave__dot--b" cx="138" cy="16" r="2.4" />
    </svg>
  );
}
