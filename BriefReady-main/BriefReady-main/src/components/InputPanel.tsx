import { Loader2, Sparkles, Trash2, FileText } from 'lucide-react';
import { SAMPLE_SCENARIOS } from '../data/sampleScenarios';

interface InputPanelProps {
  value: string;
  onChange: (val: string) => void;
  onAnalyze: () => void;
  onClear: () => void;
  isAnalyzing: boolean;
  onSelectSample: (text: string) => void;
}

export function InputPanel({
  value,
  onChange,
  onAnalyze,
  onClear,
  isAnalyzing,
  onSelectSample,
}: InputPanelProps) {
  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          Demo Mode — Deterministic client-side simulation
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
          Paste a client request to begin
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
          BriefReady scans the text for confirmed statements, vague wording, and missing project
          dimensions without inventing requirements.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <label htmlFor="client-request-input" className="block text-sm font-semibold text-navy-900">
          Client Project Request
        </label>
        <textarea
          id="client-request-input"
          rows={6}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste your client's project request here..."
          className="mt-2.5 w-full resize-y rounded-lg border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-500">
            <span className="font-mono font-medium text-slate-700">{value.length}</span> characters
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClear}
              disabled={!value || isAnalyzing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </button>
            <button
              type="button"
              onClick={onAnalyze}
              disabled={!value.trim() || isAnalyzing}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2 text-sm font-semibold text-white shadow-subtle transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analysing (Demo)...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-brand-300" />
                  Analyse Request
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <FileText className="h-3.5 w-3.5" />
          Try a sample scenario
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {SAMPLE_SCENARIOS.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSelectSample(sample.text)}
              className="group rounded-xl border border-slate-200 bg-white p-4 text-left shadow-subtle transition hover:border-brand-300 hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-navy-900 group-hover:text-brand-700">
                  {sample.label}
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                  {sample.category}
                </span>
              </div>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                "{sample.text}"
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
