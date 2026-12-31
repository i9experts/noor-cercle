import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, Lock, NotebookPen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import NcCard from "@/components/shared/NcCard";
import { cn } from "@/lib/utils";
import { apiError, unwrap } from "@/lib/finance";
import { workbookService, type WorkbookData, type WorkbookField, type WorkbookPage } from "@/lib/workbook";

/**
 * A training's workbook: its written activities as pages that open once
 * their lesson has been heard. Private to the murabbi.
 */
export default function CourseWorkbookCard({ data, openKey, onOpenKey, onSaved }: {
  data: WorkbookData;
  /** The page shown open (controlled, so a lesson can open its page). */
  openKey: string | null;
  onOpenKey: (key: string | null) => void;
  onSaved: () => void;
}) {
  const { toast } = useToast();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (openKey) ref.current?.querySelector(`[data-page="${openKey}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [openKey]);

  function toggle(p: WorkbookPage) {
    if (!p.open) {
      toast({ title: "This page opens with its lesson.", description: `Listen to lesson ${p.lesson?.code ?? p.lessonCode} first.` });
      return;
    }
    onOpenKey(openKey === p.key ? null : p.key);
  }

  return (
    <NcCard>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-plum/10 text-plum">
          <NotebookPen className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-semibold text-nc-dark">Workbook</div>
          <div className="text-[12px] text-nc-muted">
            {data.progress.done} of {data.progress.total} pages written. Each page opens after its lesson. Only you can read it.
          </div>
        </div>
      </div>
      <div ref={ref} className="space-y-2">
        {data.pages.map((p) => (
          <div key={p.key} data-page={p.key} className="scroll-mt-4 rounded-md border border-border">
            <button onClick={() => toggle(p)} aria-expanded={openKey === p.key}
              className={cn("flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-teal-lt/40", !p.open && "opacity-60")}>
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-plum/10 text-[12.5px] font-semibold text-plum">{p.number}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-medium text-nc-dark">{p.title}</span>
                <span className="block truncate text-[11px] text-nc-muted">
                  {p.titleEn.toLowerCase() !== p.title.toLowerCase() && `${p.titleEn} · `}lesson {p.lesson?.code ?? p.lessonCode}
                </span>
              </span>
              {p.done ? <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-nc-green" aria-label="Written" />
                : !p.open ? <Lock className="h-3.5 w-3.5 flex-shrink-0 text-nc-muted" aria-label="Locked" />
                : <ChevronDown className={cn("h-4 w-4 flex-shrink-0 text-nc-muted transition-transform", openKey === p.key && "rotate-180")} aria-hidden />}
            </button>
            {openKey === p.key && p.open && (
              <PageEditor key={p.key} course={data.course} page={p} onSaved={onSaved}
                onError={(err) => toast({ variant: "destructive", title: apiError(err, "Could not save this page.") })}
                onDone={(msg) => toast({ title: msg })} />
            )}
          </div>
        ))}
      </div>
    </NcCard>
  );
}

function PageEditor({ course, page, onSaved, onError, onDone }: {
  course: string;
  page: WorkbookPage;
  onSaved: () => void;
  onError: (err: unknown) => void;
  onDone: (message: string) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>(page.answers ?? {});
  const [saving, setSaving] = useState(false);
  const set = (k: string, v: string) => setAnswers((a) => ({ ...a, [k]: v }));

  async function save() {
    setSaving(true);
    try {
      const r = unwrap<{ message: string; done: boolean }>(await workbookService.save(course, page.key, answers));
      onDone(r.message);
      onSaved();
    } catch (err) {
      onError(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="border-t border-border px-3 pb-4 pt-3">
      <p className="text-[13px] text-nc-dark">{page.intro}</p>
      <p className="mb-3 text-[11.5px] text-nc-muted">{page.introEn}</p>
      <div className="space-y-3">
        {page.fields.map((f) => <Field key={f.key} field={f} value={answers[f.key] ?? ""} onChange={(v) => set(f.key, v)} />)}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button className="btn-primary !py-2 text-[12.5px]" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save page"}</button>
        <span className="text-[11.5px] text-nc-muted">You can save a draft and finish it later.</span>
      </div>
    </div>
  );
}

function Field({ field: f, value, onChange }: { field: WorkbookField; value: string; onChange: (v: string) => void }) {
  const id = `wb-${f.key}`;
  const label = (
    <div className="mb-1">
      <div className="text-[13px] font-medium text-nc-dark">{f.label}{f.optional && <span className="ml-1 text-[11px] font-normal text-nc-muted">(optional)</span>}</div>
      {f.labelEn.toLowerCase() !== f.label.toLowerCase() && <div className="text-[11px] text-nc-muted">{f.labelEn}</div>}
    </div>
  );
  if (f.kind === "choice") {
    return (
      <div role="group" aria-label={f.labelEn}>
        {label}
        <div className="flex flex-wrap gap-2">
          {f.options?.map((o) => (
            <button key={o.value} type="button" aria-pressed={value === o.value} title={o.labelEn} onClick={() => onChange(value === o.value ? "" : o.value)}
              className={cn("rounded-md border px-3 py-1.5 text-left text-[12.5px]",
                value === o.value ? "border-plum bg-plum text-white" : "border-border bg-card text-nc-dark hover:border-teal")}>
              {o.label}
              {o.labelEn !== o.label && o.label.length > 3 && <span className={cn("block text-[10.5px]", value === o.value ? "text-white/70" : "text-nc-muted")}>{o.labelEn}</span>}
            </button>
          ))}
        </div>
      </div>
    );
  }
  const cls = "w-full rounded-md border border-input bg-card px-3 py-2 text-[13.5px] focus:border-primary focus:outline-none";
  return (
    <label htmlFor={id} className="block">
      {label}
      {f.kind === "text"
        ? <input id={id} value={value} onChange={(e) => onChange(e.target.value)} dir="auto" maxLength={2000} className={cls} />
        : <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} dir="auto" rows={3} maxLength={2000} className={cn(cls, "resize-y leading-relaxed")} />}
    </label>
  );
}
