"use client";

import { useEffect } from "react";

// Replaces the root layout when the layout itself fails, so it cannot rely on
// the stylesheet that layout imports. Inline styles are deliberate here.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root layout failed", { digest: error.digest, name: error.name });
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#111827",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          padding: "24px",
        }}
      >
        <main
          style={{
            maxWidth: "32rem",
            width: "100%",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "28px",
          }}
        >
          <p style={{ margin: 0, fontSize: 12, letterSpacing: "0.08em", color: "#7c3aed", fontWeight: 600 }}>
            Markcode
          </p>
          <h1 style={{ margin: "8px 0 0", fontSize: 24, lineHeight: 1.2 }}>
            The application could not start
          </h1>
          <p style={{ margin: "12px 0 0", color: "#4b5563", lineHeight: 1.6 }}>
            The page structure failed before it could render. Reloading is safe.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                border: 0,
                borderRadius: 8,
                padding: "10px 16px",
                background: "#7c3aed",
                color: "#ffffff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload
            </button>
            <a
              href="/"
              style={{
                borderRadius: 8,
                padding: "10px 16px",
                border: "1px solid #d1d5db",
                color: "#111827",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Home
            </a>
          </div>
          {error.digest ? (
            <p style={{ margin: "24px 0 0", fontSize: 12, color: "#6b7280" }}>
              Reference: <span style={{ fontFamily: "ui-monospace, monospace" }}>{error.digest}</span>
            </p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
