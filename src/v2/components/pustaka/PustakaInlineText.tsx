import { Fragment } from 'react';
import { parseInlineCodeTokens } from '../../../utils/workflowUtils';

interface PustakaInlineTextProps {
  text: string;
}

export function PustakaInlineText({ text }: PustakaInlineTextProps) {
  const tokens = parseInlineCodeTokens(text);
  if (tokens.length === 0) return null;

  return (
    <>
      {tokens.map((token, idx) =>
        token.type === 'code' ? (
          <code
            key={idx}
            className="rounded-md bg-[var(--v2-bg)] px-1.5 py-0.5 font-mono text-[0.88em] font-medium text-[var(--v2-text)] border border-[var(--v2-border)]/70"
          >
            {token.content}
          </code>
        ) : (
          <Fragment key={idx}>{token.content}</Fragment>
        )
      )}
    </>
  );
}
