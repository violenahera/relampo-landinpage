import SectionShell from './SectionShell'

function WorkflowAndEditorSection({ workflow, editorReady }) {
  return (
    <SectionShell
      id={`${workflow.id}-${editorReady.id}`}
      className="mt-24 grid gap-6 lg:grid-cols-[1fr_0.9fr]"
    >
      <div className="glass-panel rounded-[28px] p-8" data-section-id={workflow.id}>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/45">
          {workflow.label}
        </p>
        <div className="mt-8 space-y-6">
          {workflow.steps.map((step, index) => (
            <div key={step} data-block-id={`workflow-step-${index + 1}`} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-sm font-semibold text-[#f4c637]">
                0{index + 1}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{step}</h3>
                <p className="mt-2 text-sm leading-7 text-white/58">
                  Relampo keeps the full path visible, from production-inspired input to reproducible performance metrics.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        data-section-id={editorReady.id}
        className="rounded-[28px] border border-[#f4c637]/14 bg-[linear-gradient(180deg,rgba(244,198,55,0.13),rgba(244,198,55,0.03))] p-[1px] shadow-[0_24px_80px_rgba(244,198,55,0.08)]"
      >
        <div className="h-full rounded-[27px] bg-[#0c0c0f] p-8">
          <p className="font-display text-3xl font-bold tracking-[-0.04em] text-white">
            {editorReady.title}
          </p>
          <p className="mt-4 text-base leading-8 text-white/62">
            {editorReady.description}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {editorReady.meta.map((item) => (
              <div
                key={item.id}
                data-block-id={item.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-white/38">
                  {item.label}
                </p>
                <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full rounded-2xl bg-[#f4c637] px-6 py-4 text-base font-semibold text-[#17140a] transition hover:-translate-y-1">
            {editorReady.action}
          </button>
        </div>
      </div>
    </SectionShell>
  )
}

export default WorkflowAndEditorSection
