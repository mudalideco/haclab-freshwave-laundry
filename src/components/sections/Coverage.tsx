'use client';
import { motion } from 'framer-motion';
import { MapPin, Truck, Clock } from 'lucide-react';

const areas = [
  'Kyanja',
  'Kanyanya',
  'Kisaasi',
  'Bukoto',
  'Ntinda',
  'Naguru',
  'Mbuya',
  'Kiswa',
];

export function Coverage() {
  return (
    <section id="coverage" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">Service Area</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              We Serve Kyanja & Surrounds
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Freshwave Laundry Service covers Kyanja and the wider Kampala area. We offer free pickup and delivery within our primary service zone, with flexible options for surrounding areas.
            </p>

            {/* Coverage Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-1">Primary Zone (Free Delivery)</h4>
                  <p className="text-slate-600 text-sm">Kyanja, Kanyanya, and immediate surroundings</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Truck className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-1">Extended Area</h4>
                  <p className="text-slate-600 text-sm">Kisaasi, Bukoto, Ntinda, Naguru - small delivery fee applies</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h4 className="font-bold text-cyan-900 mb-1">Same-Day Collection</h4>
                  <p className="text-slate-600 text-sm">Book by 10am for same-day pickup and delivery</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Areas List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-3xl p-8 lg:p-10">
              <h3 className="text-xl font-bold text-cyan-900 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                Areas We Cover
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {areas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm"
                  >
                    <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-cyan-600" />
                    </div>
                    <span className="font-medium text-slate-700">{area}</span>
                  </motion.div>
                ))}
              </div>

              <p className="text-sm text-slate-500 mt-6 text-center">
                Don&apos;t see your area? <a href="#contact" className="text-cyan-600 font-medium hover:underline">Contact us</a> - we likely cover it!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}