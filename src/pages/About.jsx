import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import { values, teamMembers, timeline } from '../data/siteData'
import Icon from '../components/Icon'

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-28">
        <div className="section-container">
          <ScrollReveal>
            <span className="text-sm font-semibold tracking-wide uppercase text-brand-grey-400 mb-4 block">
              About Us
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 max-w-3xl">
              Building the Future of Tech Talent
            </h1>
            <p className="text-lg text-brand-grey-700 dark:text-brand-grey-400 max-w-2xl leading-relaxed">
              Code Axis Technologies is a leading fellowship organization dedicated to bridging the gap between academic learning and industry demands through immersive, project-based programs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-brand-grey-900/5 dark:bg-brand-grey-900/30">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="p-8 rounded-xl glass-card h-full">
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-brand-grey-700 dark:text-brand-grey-400 leading-relaxed">
                  To empower aspiring tech professionals with the skills, experience, and confidence needed to thrive in the modern digital economy. We provide structured fellowship programs that combine technical training, real-world projects, and expert mentorship.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="p-8 rounded-xl glass-card h-full">
                <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                <p className="text-brand-grey-700 dark:text-brand-grey-400 leading-relaxed">
                  To become the global standard for professional tech fellowship programs, creating a diverse pipeline of industry-ready talent that drives innovation and transforms organizations worldwide.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="section-container">
          <SectionHeader
            title="Our Values"
            subtitle="The principles that guide everything we do at Code Axis Technologies."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                    {value.title.charAt(0)}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-brand-grey-900/5 dark:bg-brand-grey-900/30">
        <div className="section-container">
          <SectionHeader
            title="Why Choose Our Fellowship"
            subtitle="What sets Code Axis Technologies apart from traditional training programs."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Industry-Aligned Curriculum', desc: 'Programs designed with input from leading tech companies.', icon: 'training' },
              { title: 'Expert Mentorship', desc: 'Learn from professionals with years of industry experience.', icon: 'mentor' },
              { title: 'Real Project Experience', desc: 'Build portfolio-worthy projects that demonstrate your skills.', icon: 'project' },
              { title: 'Career Support', desc: 'Resume building, interview prep, and placement assistance.', icon: 'career' },
              { title: 'Flexible Learning', desc: 'Remote and hybrid options to fit your schedule.', icon: 'growth' },
              { title: 'Global Network', desc: 'Connect with alumni and partners across the industry.', icon: 'network' },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="flex gap-4 p-6 rounded-xl glass-card">
                  <div className="w-10 h-10 rounded-lg bg-brand-black dark:bg-brand-white text-brand-white dark:text-brand-black flex items-center justify-center shrink-0">
                    <Icon name={item.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-brand-grey-700 dark:text-brand-grey-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="section-container">
          <SectionHeader
            title="Meet Our Team"
            subtitle="The passionate professionals behind our fellowship programs."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <div className="text-center p-6 rounded-xl border border-brand-grey-400/20 dark:border-brand-grey-700/50 hover:border-brand-grey-700 dark:hover:border-brand-grey-400 transition-colors">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-grey-400 to-brand-grey-900 dark:from-brand-grey-700 dark:to-brand-grey-400 mx-auto mb-4 flex items-center justify-center text-brand-white text-xl font-bold">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-brand-grey-400 text-sm mb-2">{member.role}</p>
                  <p className="text-brand-grey-700 dark:text-brand-grey-400 text-xs">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-brand-black dark:bg-brand-grey-900 text-brand-white">
        <div className="section-container">
          <SectionHeader
            title="Our Journey"
            subtitle="Key milestones in the Code Axis Technologies story."
          />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-brand-grey-700 lg:-translate-x-px" />
            {timeline.map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.15}>
                <div className={`relative flex items-start gap-6 mb-10 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="hidden lg:block lg:w-1/2" />
                  <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-brand-white -translate-x-1/2 mt-1.5 ring-4 ring-brand-grey-700" />
                  <div className={`ml-10 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pl-10' : 'lg:pr-10 lg:text-right'}`}>
                    <span className="text-brand-grey-400 text-sm font-semibold">{item.year}</span>
                    <h3 className="font-bold text-lg mt-1">{item.title}</h3>
                    <p className="text-brand-grey-400 text-sm mt-1">{item.description}</p>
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
