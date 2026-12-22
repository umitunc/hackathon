import type { ReactNode } from 'react';

const TOKEN_REGEX =
  /(\b(?:GET|POST|PUT|WSS)\b|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|\/\/[^\n]*)/g;

export function highlightCode(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(TOKEN_REGEX)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push(code.slice(lastIndex, index));
    }
    const token = match[0];
    if (token.startsWith('//')) {
      nodes.push(<span key={index} className="syn-cm">{token}</span>);
    } else if (token.startsWith('"')) {
      nodes.push(<span key={index} className="syn-str">{token}</span>);
    } else if (/^(GET|POST|PUT|WSS)$/.test(token)) {
      nodes.push(<span key={index} className="syn-kw">{token}</span>);
    } else {
      nodes.push(<span key={index} className="syn-tag">{token}</span>);
    }
    lastIndex = index + token.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }

  return nodes;
}
