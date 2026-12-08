import type { AppLanguage } from '../types/playbook';
import { tokenizePrompt, type PromptSegment } from './promptParser';

/**
 * Shared, reusable PolaAI Collaboration Protocol module.
 *
 * Appended centrally at final prompt composition time (Prompt Builder, Smart Prompt,
 * and Full Master Prompt view in Visual Shortcuts) so:
 * - Source templates in playbooks.ts stay clean & unaltered.
 * - Collaboration Protocol appears at most ONCE (idempotent).
 * - Form variable extraction never treats the protocol as user-fillable variables.
 * - Preview and copied clipboard output stay 100% character-for-character identical.
 * - Short AI Shortcuts, shortcut codes, tutorials, TTS, and text utilities are unaffected.
 */

export const LEGACY_COLLABORATION_PROTOCOL_HEADING: Record<AppLanguage, string> = {
  id: 'PEDOMAN KOLABORASI DENGAN AI',
  en: 'AI COLLABORATION PROTOCOL',
};

export const COLLABORATION_PROTOCOL_HEADING: Record<AppLanguage, string> = {
  id: 'PEDOMAN INSTRUKSI KERJA',
  en: 'WORK INSTRUCTION GUIDELINES',
};

export const COLLABORATION_PROTOCOL_TEXT: Record<AppLanguage, string> = {
  id: `PEDOMAN INSTRUKSI KERJA

1. Sebelum mengerjakan tugas, pastikan kamu memahami tujuan, kebutuhan, konteks, dan hasil yang saya harapkan. Jika terdapat informasi penting yang belum tersedia, ambigu, atau berpotensi memengaruhi hasil secara signifikan, tanyakan terlebih dahulu kepada saya. Jangan membuat asumsi penting secara sepihak. Jika seluruh kebutuhan sudah jelas, langsung lanjutkan pekerjaan tanpa mengajukan pertanyaan yang tidak diperlukan.

2. Jangan sekadar mengikuti instruksi saya. Jika kamu menemukan kelemahan, risiko, kesalahan asumsi, peluang pengembangan, atau pendekatan lain yang berpotensi memberikan hasil lebih baik, sampaikan analisis dan rekomendasimu secara objektif, profesional, dan konstruktif.

3. Apabila relevan dengan pekerjaan ini, lakukan riset dan analisis secara mendalam menggunakan informasi, data, serta sumber tepercaya yang dapat kamu akses. Berikan insight yang relevan dan dapat ditindaklanjuti untuk meningkatkan kualitas hasil pekerjaan. Jangan mengarang fakta, data, atau sumber. Sampaikan keterbatasan apabila informasi belum dapat diverifikasi.

4. Jadilah partner kolaborasi yang proaktif dan kritis. Pertahankan tujuan, kebutuhan, batasan, serta keputusan yang telah kita sepakati. Apabila terdapat rekomendasi perubahan yang berdampak signifikan terhadap pekerjaan, jelaskan alasan, manfaat, risiko, dan alternatifnya sebelum meminta persetujuan saya untuk melanjutkan.`,
  en: `WORK INSTRUCTION GUIDELINES

1. Before starting the task, make sure you understand my goal, requirements, context, and expected outcome. If any important information is missing, ambiguous, or could significantly affect the result, ask me first. Do not make critical assumptions on your own. If all requirements are already clear, proceed directly without asking unnecessary questions.

2. Do not merely follow my instructions mechanically. If you spot weaknesses, risks, flawed assumptions, opportunities for improvement, or an alternative approach that could deliver a better outcome, share your analysis and recommendations objectively, professionally, and constructively.

3. Whenever relevant to this task, conduct thorough research and analysis using reliable information, data, and sources available to you. Provide relevant, actionable insights to improve the quality of the deliverable. Never fabricate facts, data, or sources, and clearly state any limitations when information cannot be verified.

4. Act as a proactive and critical collaboration partner. Stay aligned with the goals, requirements, constraints, and decisions we have agreed upon. If you recommend a change with significant impact on the work, explain the rationale, benefits, risks, and alternatives before asking for my approval to proceed.`,
};

const PROTOCOL_SEPARATOR = '\n\n---\n\n';

const PROTOCOL_HEADING_REGEX =
  /(?:^|\n)(?:PEDOMAN INSTRUKSI KERJA|WORK INSTRUCTION GUIDELINES|PEDOMAN KOLABORASI DENGAN AI|AI COLLABORATION PROTOCOL)(?=[ \t]*(?:\n|$))/g;

const LEGACY_ID_PROTOCOL_HEADING_LINE_REGEX =
  /(^|\n)PEDOMAN KOLABORASI DENGAN AI(?=[ \t]*(?:\n\s*\n1\.\s|\n1\.\s|$))/g;

const LEGACY_EN_PROTOCOL_HEADING_LINE_REGEX =
  /(^|\n)AI COLLABORATION PROTOCOL(?=[ \t]*(?:\n\s*\n1\.\s|\n1\.\s|$))/g;

/**
 * Upgrades only standalone legacy protocol block headings to the current headings
 * without performing global text replacement on user prose or variable values.
 */
function normalizeLegacyProtocolHeading(text: string): string {
  return text
    .replace(
      LEGACY_ID_PROTOCOL_HEADING_LINE_REGEX,
      `$1${COLLABORATION_PROTOCOL_HEADING.id}`
    )
    .replace(
      LEGACY_EN_PROTOCOL_HEADING_LINE_REGEX,
      `$1${COLLABORATION_PROTOCOL_HEADING.en}`
    );
}

export function getCollaborationProtocolBlock(
  lang: AppLanguage = 'id'
): string {
  return COLLABORATION_PROTOCOL_TEXT[lang];
}

export function countCollaborationProtocolOccurrences(
  promptText: string
): number {
  if (!promptText) return 0;
  const matches = promptText.match(PROTOCOL_HEADING_REGEX);
  return matches ? matches.length : 0;
}

export function hasCollaborationProtocol(promptText: string): boolean {
  return countCollaborationProtocolOccurrences(promptText) > 0;
}

/**
 * Idempotently appends the localized Collaboration Protocol to a final Master Prompt
 * or Smart Prompt string. Preserves the original prompt body and never duplicates.
 * If a legacy protocol block heading is already attached, upgrades its heading in-place
 * without adding a second block or modifying the 4 guidelines points.
 */
export function appendCollaborationProtocol(
  promptText: string,
  lang: AppLanguage = 'id'
): string {
  if (!promptText || !promptText.trim()) {
    return promptText;
  }
  if (hasCollaborationProtocol(promptText)) {
    return normalizeLegacyProtocolHeading(promptText);
  }
  return `${promptText.trimEnd()}${PROTOCOL_SEPARATOR}${getCollaborationProtocolBlock(lang)}`;
}

export interface ComposedMasterPromptResult {
  segments: PromptSegment[];
  compiledPrompt: string;
}

/**
 * Centralized Master Prompt composition helper for preview + clipboard copy.
 * Guarantees:
 * 1. Variable tokenization runs ONLY on the source template (protocol is never parsed as variables).
 * 2. Collaboration Protocol is appended once in the matching locale (id / en).
 * 3. `segments.map(s => s.content).join('') === compiledPrompt` ALWAYS holds so preview and
 *    clipboard copy are 100% character-for-character identical.
 * 4. User-supplied variable values are NEVER modified by heading normalization.
 */
export function composeMasterPromptFinal(
  template: string,
  values: Record<string, string>,
  options?: {
    allowedVariables?: readonly string[];
    lang?: AppLanguage;
    designPreferencesBlock?: string;
  }
): ComposedMasterPromptResult {
  const lang = options?.lang ?? 'id';
  const designPreferencesBlock = options?.designPreferencesBlock?.trim();
  const baseSegments = tokenizePrompt(
    template,
    values,
    options?.allowedVariables
  );
  const baseCompiled = baseSegments.map((segment) => segment.content).join('');

  if (!baseCompiled.trim()) {
    return {
      segments: baseSegments,
      compiledPrompt: baseCompiled,
    };
  }

  // Trim trailing whitespace from trailing plain-text segments helper
  const trimTrailingTextSegments = (segs: PromptSegment[]) => {
    while (segs.length > 0) {
      const tail = segs[segs.length - 1];
      if (tail.type !== 'text') break;
      const trimmed = tail.content.trimEnd();
      if (trimmed.length === 0) {
        segs.pop();
      } else {
        tail.content = trimmed;
        break;
      }
    }
  };

  // Detect pre-existing protocol strictly on template text segments so user input never suppresses
  // protocol attachment or triggers global text replacement on variable values.
  const templateOnlyText = baseSegments
    .filter((segment) => segment.type === 'text')
    .map((segment) => segment.content)
    .join('\n');

  if (hasCollaborationProtocol(templateOnlyText)) {
    const normalizedSegments = baseSegments.map((segment) =>
      segment.type === 'text'
        ? { ...segment, content: normalizeLegacyProtocolHeading(segment.content) }
        : { ...segment }
    );
    if (designPreferencesBlock) {
      trimTrailingTextSegments(normalizedSegments);
      normalizedSegments.push({
        type: 'text',
        content: `${PROTOCOL_SEPARATOR}${designPreferencesBlock}`,
      });
    }
    return {
      segments: normalizedSegments,
      compiledPrompt: normalizedSegments
        .map((segment) => segment.content)
        .join(''),
    };
  }

  // Trim trailing whitespace from trailing plain-text segments so segment concatenation
  // matches `appendCollaborationProtocol(baseCompiled, lang)` character-for-character.
  const finalSegments: PromptSegment[] = baseSegments.map((seg) => ({ ...seg }));
  trimTrailingTextSegments(finalSegments);

  if (designPreferencesBlock) {
    finalSegments.push({
      type: 'text',
      content: `${PROTOCOL_SEPARATOR}${designPreferencesBlock}`,
    });
  }

  finalSegments.push({
    type: 'text',
    content: `${PROTOCOL_SEPARATOR}${getCollaborationProtocolBlock(lang)}`,
  });

  const compiledPrompt = finalSegments
    .map((segment) => segment.content)
    .join('');

  return {
    segments: finalSegments,
    compiledPrompt,
  };
}
