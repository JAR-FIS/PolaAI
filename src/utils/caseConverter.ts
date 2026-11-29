export type CaseTransformMode =
  | 'uppercase'
  | 'lowercase'
  | 'sentence'
  | 'title'
  | 'camel'
  | 'snake'
  | 'kebab'
  | 'cleanSpaces';

export interface TextStats {
  characters: number;
  words: number;
  sentences: number;
  lines: number;
}

/**
 * Computes live character, word, sentence, and line statistics for Indonesian/English text.
 */
export function computeTextStats(text: string): TextStats {
  const characters = text.length;
  const trimmed = text.trim();

  if (!trimmed) {
    return {
      characters,
      words: 0,
      sentences: 0,
      lines: text.length === 0 ? 0 : text.split(/\r?\n/).length,
    };
  }

  const words = trimmed.split(/\s+/).filter(Boolean).length;

  const sentenceChunks = trimmed
    .split(/[.!?]+(?:\s+|$)|\n+/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);
  const sentences = sentenceChunks.length;

  const lines = text.split(/\r?\n/).length;

  return {
    characters,
    words,
    sentences,
    lines,
  };
}

function splitIdentifierWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_\-]+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Applies instant deterministic text case and whitespace transformations.
 */
export function transformCase(text: string, mode: CaseTransformMode): string {
  if (!text) {
    return '';
  }

  switch (mode) {
    case 'uppercase':
      return text.toUpperCase();

    case 'lowercase':
      return text.toLowerCase();

    case 'sentence': {
      return text
        .split(/(\r?\n)/)
        .map((chunk) => {
          if (chunk === '\n' || chunk === '\r\n' || !chunk) {
            return chunk;
          }
          const lowered = chunk.toLowerCase();
          return lowered.replace(
            /(^[\s"'“‘(\[\-•]*|[.!?]+["'”’)\]]*\s+["'“‘(\[]*)(\p{L})/gu,
            (_, prefix: string, letter: string) => `${prefix}${letter.toUpperCase()}`
          );
        })
        .join('');
    }

    case 'title': {
      return text
        .split(/(\r?\n)/)
        .map((chunk) => {
          if (chunk === '\n' || chunk === '\r\n' || !chunk) {
            return chunk;
          }
          return chunk
            .toLowerCase()
            .replace(
              /(^|[\s\-_/(\["“‘]|(?:^|[\s(\[])')(\p{L})/gu,
              (_, prefix: string, letter: string) => `${prefix}${letter.toUpperCase()}`
            );
        })
        .join('');
    }

    case 'camel': {
      return text
        .split(/\r?\n/)
        .map((line) => {
          const words = splitIdentifierWords(line);
          if (words.length === 0) return '';
          return words
            .map((word, index) => {
              const lower = word.toLowerCase();
              if (index === 0) return lower;
              return lower.charAt(0).toUpperCase() + lower.slice(1);
            })
            .join('');
        })
        .join('\n');
    }

    case 'snake': {
      return text
        .split(/\r?\n/)
        .map((line) =>
          splitIdentifierWords(line)
            .map((word) => word.toLowerCase())
            .join('_')
        )
        .join('\n');
    }

    case 'kebab': {
      return text
        .split(/\r?\n/)
        .map((line) =>
          splitIdentifierWords(line)
            .map((word) => word.toLowerCase())
            .join('-')
        )
        .join('\n');
    }

    case 'cleanSpaces': {
      return text
        .split(/\r?\n/)
        .map((line) => line.replace(/[ \t]{2,}/g, ' ').trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }

    default:
      return text;
  }
}
