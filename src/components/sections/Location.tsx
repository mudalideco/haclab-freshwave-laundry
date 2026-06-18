'use client';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone } from 'lucide-react';

export function Location() {
  return (
    <section id="location" className="py-20 lg:py-28 bg-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">Location</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Find Us
          </h2>
          <p className="text-lg text-slate-600">
            Located in the heart of Kanyanya, Kyanja, serving Kampala with professional laundry services.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-cyan-100 to-sky-100">
              {/* Simple stylized map representation */}
              <div className="w-full h-full relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-200/50 to-sky-200/50" />
                {/* Grid lines for map effect */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full" style={{
                    backgroundImage: `
                      linear-gradient(to right, #0891b2 1px, transparent 1px),
                      linear-gradient(to bottom, #0891b2 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px'
                  }} />
                </div>
                {/* Location marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-20 h-20 bg-cyan-600/20 rounded-full animate-ping" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-cyan-600 rounded-full flex items-center justify-center shadow-lg">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 shadow-lg shadow-sky-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-1">Address</h4>
                  <p className="text-slate-600">
                    Kanyanya kitala, Kyanja<br />
                    Kampala, Uganda
                  </p>
                </div>
              </div>
            </div>

            {/* Directions */}
            <div className="bg-white rounded-2xl p-6 shadow-lg shadow-sky-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Navigation className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-1">Landmark</h4>
                  <p className="text-slate-600">
                    Near Kyanja Market, along the main road through Kanyanya. Easy to find with plenty of parking.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl p-6 shadow-lg shadow-sky-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-1">Quick Contact</h4>
                  <a href="tel:+256786354577" className="text-cyan-600 font-medium hover:underline">
                    +256 786 354 577
                  </a>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://maps.google.com/?q=Kanyanya+Kitala+Kyanja+Kampala+Uganda"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-8 text-base font-semibold text-white shadow-lg shadow-cyan-200/50 transition-all hover:bg-cyan-700 hover:shadow-xl"
            >
              <Navigation className="w-5 h-5" />
              Get Directions on Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}