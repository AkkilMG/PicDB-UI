import React from "react";
import Link from "next/link";

/**
 * Minimal, safe inline formatter for authored content strings.
 * Supports: **bold** / __bold__, *italic* / _italic_, `inline code`,
 * and [label](href) links.
 * No raw HTML is ever injected — tokens are converted to React nodes.
 */

type Token = React.ReactNode;

function renderLinks(text: string, keyPrefix: string): Token[] {
  const nodes: Token[] = [];
  const linkRe = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = linkRe.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const external = /^https?:\/\//.test(href);
    nodes.push(
      external ? (
        <a
          key={`${keyPrefix}-l${i}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-leaf underline decoration-leaf/30 underline-offset-2 hover:decoration-leaf"
        >
          {label}
        </a>
      ) : (
        <Link
          key={`${keyPrefix}-l${i}`}
          href={href}
          className="font-medium text-leaf underline decoration-leaf/30 underline-offset-2 hover:decoration-leaf"
        >
          {label}
        </Link>
      )
    );
    lastIndex = linkRe.lastIndex;
    i += 1;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function renderCode(nodes: Token[], keyPrefix: string): Token[] {
  const out: Token[] = [];
  let ci = 0;
  nodes.forEach((node, idx) => {
    if (typeof node !== "string") {
      out.push(node);
      return;
    }
    const parts = node.split(/(`[^`]+`)/g);
    parts.forEach((part) => {
      if (/^`[^`]+`$/.test(part)) {
        out.push(
          <code
            key={`${keyPrefix}-c${ci++}`}
            className="rounded-md bg-cream px-1.5 py-0.5 font-mono text-[0.85em] text-ink"
          >
            {part.slice(1, -1)}
          </code>
        );
      } else if (part) {
        out.push(<React.Fragment key={`${keyPrefix}-t${idx}-${ci++}`}>{part}</React.Fragment>);
      }
    });
  });
  return out;
}

// Order matters: the double-marker bold patterns must precede the single-marker
// italic ones so that `**x**` / `__x__` are not mis-split as italics.
const EMPHASIS_RE = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|_[^_\s][^_]*_)/g;

function renderEmphasis(nodes: Token[], keyPrefix: string): Token[] {
  const out: Token[] = [];
  let ei = 0;
  nodes.forEach((node, idx) => {
    if (typeof node !== "string") {
      out.push(node);
      return;
    }
    const parts = node.split(EMPHASIS_RE);
    parts.forEach((part) => {
      if (!part) return;
      if (/^\*\*[^*]+\*\*$/.test(part) || /^__[^_]+__$/.test(part)) {
        out.push(
          <strong key={`${keyPrefix}-b${ei++}`} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        );
      } else if (/^\*[^*]+\*$/.test(part) || /^_[^_]+_$/.test(part)) {
        out.push(
          <em key={`${keyPrefix}-i${ei++}`} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      } else {
        out.push(<React.Fragment key={`${keyPrefix}-s${idx}-${ei++}`}>{part}</React.Fragment>);
      }
    });
  });
  return out;
}

export function RichText({ text, keyPrefix = "rt" }: { text: string; keyPrefix?: string }) {
  const withLinks = renderLinks(text, keyPrefix);
  const withCode = renderCode(withLinks, keyPrefix);
  const withEmphasis = renderEmphasis(withCode, keyPrefix);
  return <>{withEmphasis}</>;
}

export default RichText;
