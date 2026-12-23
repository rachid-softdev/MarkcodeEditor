import { memo } from "react";

/**
 * Small inline SVG flags. Emoji flags are not rendered as flags on Windows
 * browsers (they show as two-letter pairs), so selectors use these vector
 * flags instead to render consistently on every platform.
 */
function FlagShapes({ code }: { code: string }) {
  switch (code) {
    case "en":
      // English (international): UK flag only — separated from "us" (US flag).
      return (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
        </>
      );
    case "us":
      // English (US): US flag only — separated from "en" (UK flag).
      return (
        <>
          <rect width="24" height="16" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((row) => (
            <rect key={row} y={(row * 16) / 13} width="24" height={16 / 13} fill="#B22234" />
          ))}
          <rect width="10" height={(16 * 7) / 13} fill="#3C3B6E" />
          {(
            [
              [1, 1],
              [3, 1],
              [5, 1],
              [7, 1],
              [9, 1],
              [2, 3],
              [4, 3],
              [6, 3],
              [8, 3],
              [1, 5],
              [3, 5],
              [5, 5],
              [7, 5],
              [9, 5],
              [2, 7],
              [4, 7],
              [6, 7],
              [8, 7],
            ] as const
          ).map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" fill="#FFFFFF" />
          ))}
        </>
      );
    case "fr":
      return (
        <>
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </>
      );
    case "es":
      return (
        <>
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
        </>
      );
    case "de":
      return (
        <>
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </>
      );
    case "pt":
      return (
        <>
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 22,8 12,14 2,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3.2" fill="#002776" />
          <path d="M8.9 7.3c2 .9 4.2.9 6.2 0" stroke="#FFFFFF" strokeWidth="0.9" fill="none" />
        </>
      );
    case "it":
      return (
        <>
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE2B37" />
        </>
      );
    case "nl":
      return (
        <>
          <rect width="24" height="5.33" fill="#AE1C28" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#21468B" />
        </>
      );
    case "pl":
      return (
        <>
          <rect width="24" height="8" fill="#FFFFFF" />
          <rect y="8" width="24" height="8" fill="#DC143C" />
        </>
      );
    default:
      return <rect width="24" height="16" fill="#9CA3AF" />;
  }
}

export const LanguageFlag = memo(function LanguageFlag({
  code,
  className = "h-3.5 w-5",
}: {
  code: string;
  className?: string;
}) {
  const base = (code.split("-")[0] ?? code).toLowerCase();
  // map en-US / en-GB legacy codes: en-US -> us, en-GB -> en
  const normalized = base === "en" && code.toLowerCase() === "en-us" ? "us" : base;

  return (
    <svg
      viewBox="0 0 24 16"
      className={`shrink-0 rounded-[2px] ${className}`}
      aria-hidden="true"
      data-testid={`language-flag-${normalized}`}
    >
      <FlagShapes code={normalized} />
      <rect
        x="0.25"
        y="0.25"
        width="23.5"
        height="15.5"
        fill="none"
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="0.5"
      />
    </svg>
  );
});
