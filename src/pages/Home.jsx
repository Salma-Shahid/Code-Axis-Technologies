import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  features,
  successMetrics,
  testimonials,
  programPreviews,
} from '../data/siteData'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Icon from '../components/Icon'
import { FadeIn } from '../components/ScrollReveal'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-grey-400/10 via-transparent to-brand-grey-900/5 dark:from-brand-grey-700/20 dark:to-brand-grey-900/30" />
        <div className="section-container relative py-24 lg:py-36">
          <FadeIn className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-brand-grey-900/5 dark:bg-brand-white/10 text-brand-grey-700 dark:text-brand-grey-400 mb-6">
              Fellowship Program 2025
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
              Launch Your Tech Career with{' '}
              <span className="text-brand-grey-700 dark:text-brand-grey-400">Code Axis</span>
            </h1>
            <p className="text-lg text-brand-grey-700 dark:text-brand-grey-400 mb-8 max-w-2xl leading-relaxed">
              Join our professional fellowship program and gain industry experience, expert mentorship, and hands-on project development to accelerate your career growth.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="btn-primary">
                Apply Now
              </Link>
              <Link to="/internships" className="btn-secondary">
                Explore Programs
              </Link>
            </div>
          </FadeIn>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-80 h-80 rounded-2xl glass-card p-6"
          >
            <div className="space-y-4">
              {successMetrics.slice(0, 3).map((metric) => (
                <div key={metric.label} className="flex items-center justify-between p-3 rounded-lg bg-brand-grey-900/5 dark:bg-brand-white/5">
                  <span className="text-sm text-brand-grey-700 dark:text-brand-grey-400">{metric.label}</span>
                  <span className="font-bold text-lg">{metric.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-brand-grey-900/5 dark:bg-brand-grey-900/30">
        <div className="section-container">
          <SectionHeader
            title="Why Our Fellowship Stands Out"
            subtitle="Everything you need to transform from aspiring professional to industry-ready talent."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.1}>
                <div className="p-6 rounded-xl glass-card hover:scale-[1.02] transition-transform duration-300 h-full">
                  <div className="w-12 h-12 rounded-lg bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center mb-4">
                    <Icon name={feature.icon} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Program Preview */}
      <section className="py-20">
        <div className="section-container">
          <SectionHeader
            title="Fellowship Programs"
            subtitle="Choose from a range of specialized internship tracks designed for modern tech careers."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programPreviews.map((program, i) => (
              <ScrollReveal key={program.title} delay={i * 0.1}>
                <div className="group p-6 rounded-xl border border-brand-grey-400/20 dark:border-brand-grey-700/50 hover:border-brand-grey-700 dark:hover:border-brand-grey-400 transition-all duration-300 h-full">
                  <div className="w-full h-1 rounded-full bg-gradient-to-r from-brand-grey-400 to-brand-grey-900 dark:from-brand-grey-700 dark:to-brand-grey-400 mb-4 group-hover:scale-x-100 scale-x-50 origin-left transition-transform duration-500" />
                  <h3 className="font-semibold text-lg mb-2">{program.title}</h3>
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm mb-4">{program.description}</p>
                  <div className="flex items-center justify-between text-xs text-brand-grey-400">
                    <span>{program.duration}</span>
                    <span>{program.level}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/internships" className="btn-secondary">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 bg-brand-black dark:bg-brand-grey-900 text-brand-white">
        <div className="section-container">
          <SectionHeader
            title="Our Impact"
            subtitle="Numbers that reflect our commitment to fellow success."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {successMetrics.map((metric, i) => (
              <ScrollReveal key={metric.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold mb-2">{metric.value}</div>
                  <div className="text-brand-grey-400 text-sm">{metric.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="section-container">
          <SectionHeader
            title="Success Stories"
            subtitle="Hear from fellows who transformed their careers through our program."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.15}>
                <div className="p-6 rounded-xl glass-card h-full flex flex-col">
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm leading-relaxed flex-1 mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center text-sm font-semibold">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-brand-grey-400 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="section-container">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-grey-900 to-brand-black dark:from-brand-grey-900 dark:to-brand-black p-10 lg:p-16 text-center text-brand-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(156,163,175,0.15),transparent_60%)]" />
              <div className="relative">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                  Start Your Professional Journey Today
                </h2>
                <p className="text-brand-grey-400 mb-8 max-w-xl mx-auto">
                  Take the first step toward a rewarding tech career. Applications are now open for the next fellowship cohort.
                </p>
                <Link to="/signup" className="btn-primary bg-brand-white text-brand-black hover:opacity-90">
                  Apply Now
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
