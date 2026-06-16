import { Link } from 'react-router-dom'
import { services } from '../data/siteData'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Icon from '../components/Icon'

export default function Services() {
  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="section-container">
          <ScrollReveal>
            <span className="text-sm font-semibold tracking-wide uppercase text-brand-grey-400 mb-4 block">
              Our Services
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 max-w-3xl">
              Comprehensive Support for Your Career Growth
            </h1>
            <p className="text-lg text-brand-grey-700 dark:text-brand-grey-400 max-w-2xl leading-relaxed">
              Our fellowship program includes a full suite of services designed to take you from learning to landing your dream role in tech.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-container">
          <SectionHeader
            title="What We Offer"
            subtitle="Every service is tailored to help fellows build skills, confidence, and career momentum."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.08}>
                <div className="group p-6 rounded-xl glass-card hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={service.icon} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-grey-900/5 dark:bg-brand-grey-900/30">
        <div className="section-container">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-brand-grey-700 dark:text-brand-grey-400 mb-8">
                Explore our internship programs and find the track that matches your career goals.
              </p>
              <Link to="/internships" className="btn-primary">
                View Internship Programs
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
