import { useState } from 'react'
import { socialLinks } from '../data/siteData'
import ScrollReveal from '../components/ScrollReveal'
import { useNotificationStore } from '../store/useStore'

export default function Contact() {
  const { showNotification } = useNotificationStore()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email address'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) {
      showNotification('Please fix the errors in the form.', 'error')
      return
    }
    showNotification('Your message has been sent successfully! We will get back to you soon.')
    setForm({ fullName: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="section-container">
          <ScrollReveal>
            <span className="text-sm font-semibold tracking-wide uppercase text-brand-grey-400 mb-4 block">
              Contact Us
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 max-w-3xl">
              Get in Touch
            </h1>
            <p className="text-lg text-brand-grey-700 dark:text-brand-grey-400 max-w-2xl leading-relaxed">
              Have questions about our fellowship programs? We would love to hear from you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <ScrollReveal className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="p-8 rounded-xl glass-card space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      className={`input-field ${errors.fullName ? 'border-red-500' : ''}`}
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-1.5">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      className={`input-field ${errors.subject ? 'border-red-500' : ''}`}
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`input-field resize-none ${errors.message ? 'border-red-500' : ''}`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            </ScrollReveal>

            {/* Info */}
            <ScrollReveal className="lg:col-span-2" delay={0.15}>
              <div className="space-y-6">
                <div className="p-6 rounded-xl glass-card">
                  <h3 className="font-semibold mb-4">Contact Information</h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="text-brand-grey-400 shrink-0">Email</span>
                      <span>info@codeaxistechnologies.com</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-brand-grey-400 shrink-0">Phone</span>
                      <span>+1 (555) 123-4567</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-brand-grey-400 shrink-0">Office</span>
                      <span>123 Innovation Drive, Tech City, TC 10001</span>
                    </li>
                  </ul>
                </div>

                <div className="p-6 rounded-xl glass-card">
                  <h3 className="font-semibold mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-lg border border-brand-grey-400/30 dark:border-brand-grey-700 flex items-center justify-center text-sm font-medium hover:bg-brand-black hover:text-brand-white dark:hover:bg-brand-white dark:hover:text-brand-black transition-all"
                        aria-label={social.name}
                      >
                        {social.name.charAt(0)}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-brand-grey-400/20 dark:border-brand-grey-700/50">
                  <iframe
                    title="Office Location"
                    src="https://maps.google.com/maps?q=New+York+NY&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-48 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
