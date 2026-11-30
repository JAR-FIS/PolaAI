import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import type { AppLanguage, WorkflowMode } from '../types/playbook';
import { UI_STRINGS } from '../i18n/uiTranslations';

interface DiagramNode {
  id: string;
  step: string;
  label: string;
  caption: string;
  role: 'you' | 'ai-plan' | 'gate' | 'ai-exec' | 'done';
}

function getNodesForMode(mode: WorkflowMode, lang: AppLanguage): DiagramNode[] {
  if (mode === 'multi-role') {
    return lang === 'en'
      ? [
          {
            id: 'you',
            step: '01',
            label: 'You (Goal)',
            caption: 'Define goal & fill prompt',
            role: 'you',
          },
          {
            id: 'agent-a',
            step: '02',
            label: 'AI Planner (Agent A)',
            caption: 'Draft plan & blueprint',
            role: 'ai-plan',
          },
          {
            id: 'gate',
            step: '03',
            label: 'Approval Gate',
            caption: 'You review & approve',
            role: 'gate',
          },
          {
            id: 'agent-b',
            step: '04',
            label: 'AI Executor (Agent B)',
            caption: 'Build approved scope',
            role: 'ai-exec',
          },
          {
            id: 'qa',
            step: '05',
            label: 'Final Check',
            caption: 'Verify & save result',
            role: 'done',
          },
        ]
      : [
          {
            id: 'you',
            step: '01',
            label: 'Anda (Tujuan)',
            caption: 'Isi & salin prompt',
            role: 'you',
          },
          {
            id: 'agent-a',
            step: '02',
            label: 'AI Perencana (Agent A)',
            caption: 'Susun rencana kerja',
            role: 'ai-plan',
          },
          {
            id: 'gate',
            step: '03',
            label: 'Persetujuan Anda',
            caption: 'Cek & setujui dulu',
            role: 'gate',
          },
          {
            id: 'agent-b',
            step: '04',
            label: 'AI Pelaksana (Agent B)',
            caption: 'Buat hasil sesuai izin',
            role: 'ai-exec',
          },
          {
            id: 'qa',
            step: '05',
            label: 'Periksa & Simpan',
            caption: 'Uji hasil sebelum pakai',
            role: 'done',
          },
        ];
  }

  if (mode === 'multi-tool') {
    return lang === 'en'
      ? [
          {
            id: 'you',
            step: '01',
            label: 'You (Prompt)',
            caption: 'Fill & copy prompt',
            role: 'you',
          },
          {
            id: 'ai-plan',
            step: '02',
            label: 'AI Tool 1 (Concept)',
            caption: 'Generate script / spec',
            role: 'ai-plan',
          },
          {
            id: 'ai-exec',
            step: '03',
            label: 'AI Tool 2 (Output)',
            caption: 'Render visual / file',
            role: 'ai-exec',
          },
          {
            id: 'done',
            step: '04',
            label: 'Review & Save',
            caption: 'Check quality & export',
            role: 'done',
          },
        ]
      : [
          {
            id: 'you',
            step: '01',
            label: 'Anda (Prompt)',
            caption: 'Isi & salin prompt',
            role: 'you',
          },
          {
            id: 'ai-plan',
            step: '02',
            label: 'Tool AI 1 (Konsep)',
            caption: 'Susun naskah / aturan',
            role: 'ai-plan',
          },
          {
            id: 'ai-exec',
            step: '03',
            label: 'Tool AI 2 (Hasil)',
            caption: 'Hasilkan visual / file',
            role: 'ai-exec',
          },
          {
            id: 'done',
            step: '04',
            label: 'Periksa & Simpan',
            caption: 'Cek kualitas & unduh',
            role: 'done',
          },
        ];
  }

  // single-agent (no Agent B!)
  return lang === 'en'
    ? [
        {
          id: 'you',
          step: '01',
          label: 'You (Copy Prompt)',
          caption: 'Fill inputs & copy',
          role: 'you',
        },
        {
          id: 'ai-single',
          step: '02',
          label: '1 AI Tool',
          caption: 'Paste & run directly',
          role: 'ai-plan',
        },
        {
          id: 'done',
          step: '03',
          label: 'Review & Save',
          caption: 'Refine if needed & save',
          role: 'done',
        },
      ]
    : [
        {
          id: 'you',
          step: '01',
          label: 'Anda (Salin Prompt)',
          caption: 'Isi kolom lalu salin',
          role: 'you',
        },
        {
          id: 'ai-single',
          step: '02',
          label: '1 Tool AI',
          caption: 'Tempel & jalankan',
          role: 'ai-plan',
        },
        {
          id: 'done',
          step: '03',
          label: 'Periksa & Simpan',
          caption: 'Cek hasil lalu simpan',
          role: 'done',
        },
      ];
}

function NodeIcon({ role }: { role: DiagramNode['role'] }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (role) {
    case 'you':
      return <User className={cls} aria-hidden="true" />;
    case 'ai-plan':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'gate':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'ai-exec':
      return <Bot className={cls} aria-hidden="true" />;
    case 'done':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
}

function getNodeClasses(role: DiagramNode['role']): string {
  switch (role) {
    case 'gate':
      return 'border-amber-300/90 bg-amber-50/90 text-amber-950 dark:border-amber-500/40 dark:bg-amber-950/35 dark:text-amber-100';
    case 'done':
      return 'border-emerald-200/90 bg-emerald-50/85 text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-950/30 dark:text-emerald-100';
    case 'you':
      return 'border-[#7C3AED]/40 bg-[#F6F4FF] text-[#523596] dark:border-purple-500/45 dark:bg-[#231B3E] dark:text-purple-100';
    default:
      return 'border-purple-100/90 bg-[#FFFFFF] text-slate-900 dark:border-purple-800/45 dark:bg-[#1E1933] dark:text-white';
  }
}

interface WorkflowTopologyDiagramProps {
  workflowMode: WorkflowMode;
  lang: AppLanguage;
}

export function WorkflowTopologyDiagram({
  workflowMode,
  lang,
}: WorkflowTopologyDiagramProps) {
  const ui = UI_STRINGS[lang];
  const modeMeta = ui.workflowModes[workflowMode];
  const nodes = getNodesForMode(workflowMode, lang);

  return (
    <section
      role="region"
      aria-label={`${ui.workflow.diagramTitle}: ${modeMeta.label}`}
      data-testid="workflow-topology-diagram"
      data-workflow-mode={workflowMode}
      className="rounded-2xl border border-purple-100/90 bg-[#F6F4FF]/75 p-4 shadow-[0_10px_26px_-12px_rgba(82,53,150,0.14)] sm:p-5 dark:border-purple-900/45 dark:bg-[#161229]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ClipboardCheck
            className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-purple-300"
            aria-hidden="true"
          />
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#523596] dark:text-purple-200">
            {ui.workflow.diagramTitle} · {modeMeta.short}
          </h2>
        </div>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {ui.workflow.diagramSubtitle}
        </span>
      </div>

      {/* Responsive Flow: vertical stack on mobile, horizontal connected cards on sm+ */}
      <ol className="mt-3.5 flex flex-col items-stretch gap-2 sm:flex-row sm:items-stretch sm:gap-1.5">
        {nodes.map((node, index) => (
          <li
            key={node.id}
            className="flex flex-col items-center sm:min-w-0 sm:flex-1 sm:flex-row sm:items-stretch"
          >
            <div
              className={`flex w-full flex-col justify-between rounded-xl border px-3 py-2.5 shadow-2xs transition-colors sm:min-w-0 sm:flex-1 ${getNodeClasses(
                node.role
              )}`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] font-bold opacity-70 tabular-nums">
                    {node.step}
                  </span>
                  <NodeIcon role={node.role} />
                </div>
                <p className="mt-1.5 text-[11px] font-bold leading-tight">
                  {node.label}
                </p>
              </div>
              <p className="mt-1 text-[11px] leading-snug opacity-80">
                {node.caption}
              </p>
            </div>

            {index < nodes.length - 1 && (
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center self-center py-0.5 text-[#7C3AED] sm:px-1 sm:py-0 dark:text-purple-300"
              >
                <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
                <ArrowRight className="hidden h-3.5 w-3.5 sm:block" />
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
