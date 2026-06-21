import { MapPin, Phone, Mail, Clock, Church } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us — Catholic Church of the Beatitudes',
  description: 'Get in touch with the Catholic Church of the Beatitudes, Zwavelpoort, Pretoria.',
}

export default function ContactPage() {
  return (
    <div>
      <section className="bg-primary-dark text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <div className="w-16 h-1 bg-accent mx-auto" />
          <p className="text-white/70 mt-4 max-w-lg mx-auto">
            We&apos;d love to hear from you. Reach out to us for any enquiries.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-primary-dark mb-6">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Church className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main">Parish Name</h3>
                    <p className="text-text-light">Catholic Church of the Beatitudes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main">Address</h3>
                    <p className="text-text-light">
                      Zwavelpoort, Pretoria
                      <br />
                      South Africa
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main">Phone</h3>
                    <p className="text-text-light">012 809 1888</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main">Email</h3>
                    <a
                      href="mailto:info@beatitudes.org.za"
                      className="text-primary hover:underline"
                    >
                      info@beatitudes.org.za
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main">Office Hours</h3>
                    <p className="text-text-light">
                      Monday – Friday: 08:00 – 13:00
                      <br />
                      Saturday & Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-2xl font-bold text-primary-dark mb-6">Find Us</h2>
              <div className="bg-warm rounded-xl overflow-hidden border border-border h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.1!2d28.35!3d-25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCatholic+Church+of+the+Beatitudes!5e0!3m2!1sen!2sza!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Catholic Church of the Beatitudes location"
                />
              </div>
              <p className="text-sm text-text-light mt-3">
                Please update the map embed URL in the admin panel or source code with
                the exact church coordinates for accurate directions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
