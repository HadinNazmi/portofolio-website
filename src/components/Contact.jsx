import { useState } from 'react'
import SectionHeader from './common/SectionHeader'

const WHATSAPP_NUMBER = '6282283884373'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    const text = [
      'Halo Hadin!',
      '',
      `Nama: ${formData.name}`,
      `Email: ${formData.email}`,
      `Subjek: ${formData.subject || '-'}`,
      '',
      'Pesan:',
      formData.message,
    ].join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FFFFFF]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <SectionHeader subtitle="CONTACT" title="GET IN TOUCH" />

        {/* Minimalist Contact Form */}
        <form onSubmit={handleSubmit} className="mt-8">
          {/* 2-Column Row for Name and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8">
            <div>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Nama Anda *"
                className="minimal-input"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Anda *"
                className="minimal-input"
              />
            </div>
          </div>

          {/* Full-width Subject */}
          <div className="mb-8">
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subjek / Keperluan Proyek"
              className="minimal-input"
            />
          </div>

          {/* Full-width Textarea with Bottom Border Only */}
          <div className="mb-12">
            <textarea
              name="message"
              required
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tuliskan pesan atau detail kebutuhan Anda di sini... *"
              className="minimal-input resize-none"
            />
          </div>

          {/* Centered Black SEND MESSAGE Button */}
          <div className="text-center">
            <button
              type="submit"
              className="inline-flex items-center justify-center bg-[#222222] hover:bg-black text-white text-xs font-bold tracking-widest uppercase px-12 py-3.5 transition-all duration-200 font-heading cursor-pointer"
            >
              SEND MESSAGE
            </button>

            <div className="mt-8 text-xs text-[#888888]">
              Atau hubungi langsung melalui WhatsApp:{' '}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#222222] underline underline-offset-4 hover:text-black transition-colors"
              >
                0822-8388-4373
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
