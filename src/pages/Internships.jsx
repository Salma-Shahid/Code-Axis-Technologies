import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  internshipPrograms,
  internshipBenefits,
  applicationSteps,
} from '../data/siteData'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import { CheckIcon } from '../components/Icon'

export default function Internships() {
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(internshipPrograms.map((p) => p.category))]

  const filtered =
    filter === 'All'
      ? internshipPrograms
      : internshipPrograms.filter((p) => p.category === filter)

  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="section-container">
          <ScrollReveal>
            <span className="text-sm font-semibold tracking-wide uppercase text-brand-grey-400 mb-4 block">
              Internship Programs
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 max-w-3xl">
              Find Your Perfect Fellowship Track
            </h1>
            <p className="text-lg text-brand-grey-700 dark:text-brand-grey-400 max-w-2xl leading-relaxed">
              Explore our specialized internship tracks across frontend, backend, mobile, design, QA, AI, and portfolio development.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-8">
        <div className="section-container">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black'
                    : 'border border-brand-grey-400/30 dark:border-brand-grey-700 text-brand-grey-700 dark:text-brand-grey-400 hover:border-brand-grey-700 dark:hover:border-brand-grey-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="pb-20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.05}>
                <div className="p-6 rounded-xl glass-card flex flex-col h-full hover:scale-[1.01] transition-transform duration-300">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-grey-400 mb-2">
                    {program.category}
                  </span>
                  <h3 className="font-bold text-xl mb-2">{program.title}</h3>
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm mb-4 flex-1">
                    {program.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="text-xs font-semibold uppercase text-brand-grey-400">Required Skills</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {program.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded text-xs bg-brand-grey-900/5 dark:bg-brand-white/10"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-brand-grey-400">Duration: <strong className="text-brand-grey-900 dark:text-brand-white">{program.duration}</strong></span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase text-brand-grey-400">Learning Outcomes</span>
                      <ul className="mt-1 space-y-0.5">
                        {program.outcomes.map((outcome) => (
                          <li key={outcome} className="text-sm text-brand-grey-700 dark:text-brand-grey-400 flex items-center gap-1.5">
                            <CheckIcon className="w-3.5 h-3.5 shrink-0" />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link to="/signup" className="btn-primary text-sm py-2.5 text-center w-full">
                    Apply Now
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-brand-grey-900/5 dark:bg-brand-grey-900/30">
        <div className="section-container">
          <SectionHeader
            title="Internship Benefits"
            subtitle="Every fellow receives comprehensive support throughout their journey."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {internshipBenefits.map((benefit, i) => (
              <ScrollReveal key={benefit} delay={i * 0.05}>
                <div className="flex items-center gap-3 p-4 rounded-lg glass-card">
                  <div className="w-8 h-8 rounded-full bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center shrink-0">
                    <CheckIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20">
        <div className="section-container">
          <SectionHeader
            title="Application Process"
            subtitle="A simple, transparent process from registration to fellowship start."
          />
          <div className="max-w-4xl mx-auto">
            {applicationSteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.1}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center font-bold text-sm shrink-0">
                      {step.step}
                    </div>
                    {i < applicationSteps.length - 1 && (
                      <div className="w-px flex-1 bg-brand-grey-400/30 dark:bg-brand-grey-700 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-semibold text-lg">{step.title}</h3>
                    <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
