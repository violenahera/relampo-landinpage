function SectionShell({ id, className = '', children }) {
  return (
    <section data-section-id={id} className={`section-shell ${className}`.trim()}>
      {children}
    </section>
  )
}

export default SectionShell
