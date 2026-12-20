"use client";

/**
 * A script the browser runs as it parses the server's HTML. When React renders it in the browser
 * instead (the 404), it is inert, which keeps React from warning about a script it can't run.
 * The pattern is from Next's "preventing flash before hydration" guide.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
