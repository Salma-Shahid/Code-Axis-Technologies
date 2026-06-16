import ScrollReveal from './ScrollReveal'

export default function SectionHeader({ title, subtitle, centered = true, className = '' }) {
  return (
    <ScrollReveal className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="section-title mb-4">{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${centered ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </ScrollReveal>
  )
}
