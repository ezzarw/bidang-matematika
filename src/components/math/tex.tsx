import katex from "katex";

/**
 * Renders LaTeX on the server. Keeping KaTeX out of the client bundle means the
 * lesson pages ship no math-rendering JavaScript at all.
 */
export function Tex({
  children,
  display = false,
}: {
  children: string;
  display?: boolean;
}) {
  const html = katex.renderToString(children, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
    output: "html",
  });

  if (display) {
    return (
      <div
        className="math-block"
        // KaTeX output is generated from our own string literals.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className="math-inline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
