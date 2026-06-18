'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import Image from 'next/image';

const heroImage = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden bg-gradient-to-br from-white via-sky-50 to-cyan-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-200 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-200 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
              Trusted by 47+ happy customers in Kyanja
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-cyan-900 leading-tight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Laundry Done
              <span className="block text-cyan-600">Fresh & Clean</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 mb-8">
              Professional laundry and dry cleaning services in Kyanja, Kampala. 
              Eco-friendly products, on-time delivery, and pristine results every time.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-8 text-base font-semibold text-white shadow-xl shadow-cyan-200/50 transition-all hover:bg-cyan-700 hover:shadow-2xl hover:shadow-cyan-300/50"
              >
                Book Pickup
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/256786354577"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 text-base font-semibold text-slate-700 transition-all hover:border-cyan-300 hover:bg-cyan-50"
              >
                <Phone className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 mt-10 pt-10 border-t border-sky-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-900">4.7</div>
                <div className="text-sm text-slate-500">Google Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-900">47+</div>
                <div className="text-sm text-slate-500">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-900">24hr</div>
                <div className="text-sm text-slate-500">Fast Turnaround</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          >
            <div className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-cyan-200/50">
              <Image
                src={heroImage}
                alt="Fresh, clean laundry being professionally folded"
                fill
                className="object-cover"
                priority
              />
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Eco-Friendly</div>
                    <div className="text-sm text-slate-500">Biodegradable detergents</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-400 rounded-2xl -z-10 opacity-50" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-sky-300 rounded-2xl -z-10 opacity-40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}