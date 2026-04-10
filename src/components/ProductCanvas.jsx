function ProductCanvas({ hero }) {
  return (
    <div className="relative min-h-[560px] animate-fade-in-delayed">
      <div className="absolute left-8 top-4 h-44 w-44 rounded-full bg-[#f4c637]/10 blur-3xl" />
      <div className="absolute right-10 top-28 h-60 w-60 rounded-full bg-[#b88a1b]/12 blur-3xl" />

      <div className="relative z-10 flex min-h-[560px] flex-col gap-6">
        <div className="flex justify-end pr-2 pt-16">
          <div
            data-block-id="pricing-window"
            className="editable-block w-[26rem] max-w-full rounded-[18px] border border-white/10 bg-[#141416]/90 p-4 shadow-card"
          >
            <div className="mb-4 flex items-center justify-between text-xs text-white/50">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span>Pricing simulation</span>
            </div>
            <div className="grid gap-3 rounded-[16px] border border-white/5 bg-white/[0.03] p-4 sm:grid-cols-3">
              {hero.plans.map((plan) => (
                <div
                  key={plan.id}
                  data-block-id={`plan-${plan.id}`}
                  className="rounded-[14px] border border-white/8 bg-[#0e0f11] p-4"
                >
                  <p className="text-sm text-white/56">{plan.name}</p>
                  <p className="mt-4 font-display text-3xl font-bold text-white">
                    {plan.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/40">
                    ms p95
                  </p>
                  <div className="mt-4 h-2 rounded-full bg-white/8">
                    <div
                      className="h-2 rounded-full bg-[#f4c637]"
                      style={{ width: `${plan.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-5">
          <div
            data-block-id="yaml-window"
            className="editable-block rounded-[18px] border border-white/10 bg-[#0f1013]/92 p-4 shadow-card"
          >
            <div className="mb-3 flex items-center justify-between text-xs text-white/45">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#d84a8d]" />
                Recording
              </span>
              <span>YAML output</span>
            </div>
            <pre className="overflow-hidden rounded-[14px] bg-[#07080a] p-4 font-mono text-[13px] leading-7 text-[#f4d36d]">
              <code>{hero.yamlPreview}</code>
            </pre>
          </div>

          <div
            data-block-id="metrics-window"
            className="editable-block rounded-[18px] border border-white/10 bg-[#121214]/95 p-5 shadow-card"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-white/82">Test completed successfully</p>
              <span className="rounded-full bg-[#17351f] px-3 py-1 text-xs text-[#71d18c]">
                100% passed
              </span>
            </div>
            <div className="mb-5 h-20 rounded-[14px] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3">
              <div className="flex h-full items-end gap-2">
                {hero.chartBars.map((height, index) => (
                  <div
                    key={`${height}-${index}`}
                    className="flex-1 rounded-t-full bg-[linear-gradient(180deg,#f6d86f,#6ac97f)] opacity-90"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {hero.stats.map((item) => (
                <div
                  key={item.id}
                  data-block-id={`stat-${item.id}`}
                  className="rounded-[14px] border border-white/8 bg-white/[0.03] p-3"
                >
                  <p
                    className={`uppercase tracking-[0.12em] text-white/38 ${
                      item.id === 'req-peak' ||
                      item.id === 'latency' ||
                      item.id === 'duration'
                        ? 'text-center text-[8px] leading-none'
                        : 'text-[10px]'
                    }`}
                  >
                    {item.label}
                  </p>
                  <p
                    className={`mt-2 font-display font-bold text-white ${
                      item.id === 'req-peak' ? 'text-[0.9rem] text-center' : 'text-[1rem]'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <div className="pointer-events-none absolute left-[47%] top-[38%] h-28 w-28 rounded-full border border-[#f4c637]/20 bg-[#f4c637]/8 blur-sm" />
      <div className="pointer-events-none absolute left-[52%] top-[39%] h-4 w-16 rounded-full bg-[#f4c637]" />
      <div className="pointer-events-none absolute left-[56%] top-[68%] h-4 w-14 rounded-full bg-[#f4c637]" />
    </div>
  )
}

export default ProductCanvas
