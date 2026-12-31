import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

function renderLatexToHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

/**
 * Parses inline markdown (**bold**, *italic*, `code`) and inline LaTeX ($...$ or \(...\))
 */
function renderInlineTokens(input: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    /(\$(?:\\.|[^$\\])+\$|\\\([\s\S]+?\\\)|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-txt-${idx++}`}>
          {input.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    const token = match[0];
    if (token.startsWith('$') && token.endsWith('$')) {
      const expr = token.slice(1, -1);
      const html = renderLatexToHtml(expr, false);
      nodes.push(
        <span
          key={`${keyPrefix}-math-${idx++}`}
          className="inline-block align-baseline mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('\\(') && token.endsWith('\\)')) {
      const expr = token.slice(2, -2);
      const html = renderLatexToHtml(expr, false);
      nodes.push(
        <span
          key={`${keyPrefix}-mathp-${idx++}`}
          className="inline-block align-baseline mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-[#E6E8EC]">
          {renderInlineTokens(inner, `${keyPrefix}-bi-${idx}`)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      const inner = token.slice(1, -1);
      nodes.push(
        <em key={`${keyPrefix}-em-${idx++}`} className="italic text-[#AEB6C6]">
          {renderInlineTokens(inner, `${keyPrefix}-emi-${idx}`)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="px-1.5 py-0.5 rounded bg-[#1F232D] border border-[#262A34] text-xs text-[#E6E8EC]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < input.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-tail-${idx++}`}>
        {input.slice(lastIndex)}
      </React.Fragment>
    );
  }

  return nodes;
}

function splitTableCells(rowLine: string): string[] {
  const trimmed = rowLine.trim();
  const inner = trimmed.replace(/^\|/, '').replace(/\|$/, '');
  return inner.split('|').map((c) => c.trim());
}

function isTableSeparatorLine(line: string): boolean {
  return /^\|?\s*:?-{2,}:?(\s*\|\s*:?-{2,}:?)+\s*\|?$/.test(line.trim());
}

function renderProseBlock(prose: string, blockIdx: number): React.ReactNode[] {
  const lines = prose.split('\n');
  const elements: React.ReactNode[] = [];
  let listBuffer: { ordered: boolean; items: string[] } | null = null;
  let paragraphLines: string[] = [];
  let tableBuffer: string[] = [];

  const flushParagraph = (keyId: string) => {
    if (paragraphLines.length > 0) {
      const joined = paragraphLines.join(' ');
      elements.push(
        <p key={keyId} className="leading-[1.7] text-[#C9CED8]">
          {renderInlineTokens(joined, keyId)}
        </p>
      );
      paragraphLines = [];
    }
  };

  const flushList = (keyId: string) => {
    if (listBuffer && listBuffer.items.length > 0) {
      if (listBuffer.ordered) {
        elements.push(
          <ol key={keyId} className="list-decimal list-inside space-y-2 pl-1 text-[#C9CED8]">
            {listBuffer.items.map((item, i) => (
              <li key={`${keyId}-li-${i}`} className="leading-[1.7]">
                {renderInlineTokens(item, `${keyId}-li-${i}`)}
              </li>
            ))}
          </ol>
        );
      } else {
        elements.push(
          <ul key={keyId} className="list-disc list-inside space-y-2 pl-1 text-[#C9CED8]">
            {listBuffer.items.map((item, i) => (
              <li key={`${keyId}-li-${i}`} className="leading-[1.7]">
                {renderInlineTokens(item, `${keyId}-li-${i}`)}
              </li>
            ))}
          </ul>
        );
      }
      listBuffer = null;
    }
  };

  const flushTable = (keyId: string) => {
    if (tableBuffer.length === 0) return;
    if (tableBuffer.length >= 2 && isTableSeparatorLine(tableBuffer[1])) {
      const headers = splitTableCells(tableBuffer[0]);
      const bodyRows = tableBuffer.slice(2).map(splitTableCells);

      elements.push(
        <div key={keyId} className="my-4 overflow-x-auto rounded-xl border border-[#262A34]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#1F232D] border-b border-[#262A34]">
                {headers.map((h, hIdx) => (
                  <th
                    key={`${keyId}-th-${hIdx}`}
                    className="px-3.5 py-2.5 font-semibold text-[#E6E8EC] whitespace-nowrap"
                  >
                    {renderInlineTokens(h, `${keyId}-th-${hIdx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262A34]">
              {bodyRows.map((row, rIdx) => (
                <tr key={`${keyId}-tr-${rIdx}`} className="hover:bg-[#1F232D]/50">
                  {row.map((cell, cIdx) => (
                    <td
                      key={`${keyId}-td-${rIdx}-${cIdx}`}
                      className="px-3.5 py-2.5 text-[#C9CED8]"
                    >
                      {renderInlineTokens(cell, `${keyId}-td-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else {
      // Fallback if not a real table
      paragraphLines.push(...tableBuffer);
      flushParagraph(`${keyId}-pfb`);
    }
    tableBuffer = [];
  };

  lines.forEach((rawLine, lineIdx) => {
    const line = rawLine.trim();
    const keyBase = `b${blockIdx}-l${lineIdx}`;

    // Table row detection (starts and/or contains pipe columns)
    if (line.startsWith('|') && line.endsWith('|')) {
      flushParagraph(`${keyBase}-p`);
      flushList(`${keyBase}-lst`);
      tableBuffer.push(line);
      return;
    }

    if (tableBuffer.length > 0) {
      flushTable(`${keyBase}-tbl`);
    }

    if (!line) {
      flushParagraph(`${keyBase}-p`);
      flushList(`${keyBase}-lst`);
      return;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph(`${keyBase}-p`);
      flushList(`${keyBase}-lst`);
      elements.push(
        <h4
          key={`${keyBase}-h`}
          className="text-xs font-semibold uppercase tracking-wider text-tactical-gold pt-2 pb-1"
        >
          {renderInlineTokens(headingMatch[2], `${keyBase}-h`)}
        </h4>
      );
      return;
    }

    const ulMatch = line.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      flushParagraph(`${keyBase}-p`);
      if (!listBuffer || listBuffer.ordered) {
        flushList(`${keyBase}-lst`);
        listBuffer = { ordered: false, items: [] };
      }
      listBuffer.items.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^(?:\d+\.|[a-d]\))\s+(.+)$/);
    if (olMatch && /^\d+\./.test(line)) {
      flushParagraph(`${keyBase}-p`);
      if (!listBuffer || !listBuffer.ordered) {
        flushList(`${keyBase}-lst`);
        listBuffer = { ordered: true, items: [] };
      }
      listBuffer.items.push(olMatch[1]);
      return;
    }

    flushList(`${keyBase}-lst`);
    paragraphLines.push(line);
  });

  flushTable(`b${blockIdx}-tblend`);
  flushParagraph(`b${blockIdx}-pend`);
  flushList(`b${blockIdx}-lend`);

  return elements;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  inline = false,
}) => {
  if (!text) return null;

  if (inline) {
    return <span className={className}>{renderInlineTokens(text, 'inl')}</span>;
  }

  const displayRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g;
  const blocks: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let bIdx = 0;

  while ((match = displayRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      const prose = text.slice(lastIdx, match.index);
      blocks.push(...renderProseBlock(prose, bIdx++));
    }

    const rawMath = match[0];
    const expr = rawMath.slice(2, -2);
    const html = renderLatexToHtml(expr, true);

    blocks.push(
      <div
        key={`disp-${bIdx++}`}
        className="my-2 overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );

    lastIdx = displayRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    blocks.push(...renderProseBlock(text.slice(lastIdx), bIdx++));
  }

  return <div className={`space-y-3 ${className}`}>{blocks}</div>;
};
