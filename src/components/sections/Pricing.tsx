'use client';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Wash & Fold',
    description: 'Perfect for everyday laundry',
    price: '2,000',
    unit: 'per kg',
    features: [
      'Professional washing',
      'Careful drying',
      'Neat folding',
      'Color separation',
      'Fabric softener',
    ],
    cta: 'Book Now',
    popular: false,
  },
  {
    name: 'Dry Cleaning',
    description: 'For delicate & formal wear',
    price: '15,000',
    unit: 'per item',
    features: [
      'Professional dry clean',
      'Stain treatment',
      'Expert pressing',
      'Garment bag',
      'Priority service',
    ],
    cta: 'Get Quote',
    popular: true,
  },
  {
    name: 'Ironing Only',
    description: 'Crisp pressed clothes',
    price: '1,500',
    unit: 'per item',
    features: [
      'Steam ironing',
      'Professional finish',
      'Hang or fold',
      'No wrinkles guaranteed',
    ],
    cta: 'Book Ironing',
    popular: false,
  },
];

const extraServices = [
  { name: 'Pickup & Delivery', price: 'Free', note: 'Orders above UGX 30,000' },
  { name: 'Express Service', price: '+50%', note: 'Same-day turnaround' },
  { name: 'Bleaching', price: 'UGX 500', note: 'Per kg' },
  { name: 'Starch', price: 'UGX 1,000', note: 'Per kg' },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">Pricing</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Transparent Pricing
          </h2>
          <p className="text-lg text-slate-600">
            No hidden fees. Quality laundry service at honest prices. Volume discounts available.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 ${
                tier.popular
                  ? 'bg-gradient-to-br from-cyan-600 to-cyan-700 text-white shadow-2xl shadow-cyan-300/50 scale-105'
                  : 'bg-sky-50 border border-sky-200'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <p className={`text-sm ${tier.popular ? 'text-cyan-100' : 'text-slate-500'}`}>
                  {tier.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold">UGX {tier.price}</span>
                <span className={`text-sm ${tier.popular ? 'text-cyan-200' : 'text-slate-500'}`}>
                  {' '}{tier.unit}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className={`w-5 h-5 ${tier.popular ? 'text-cyan-200' : 'text-cyan-500'}`} />
                    <span className={tier.popular ? 'text-cyan-50' : 'text-slate-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full py-3 px-6 text-center font-semibold rounded-xl transition-all ${
                  tier.popular
                    ? 'bg-white text-cyan-700 hover:bg-cyan-50'
                    : 'bg-cyan-600 text-white hover:bg-cyan-700'
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Extra Services */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-3xl p-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold text-cyan-900 mb-6 text-center" style={{ fontFamily: 'var(--font-heading)' }}>
            Additional Services
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {extraServices.map((service) => (
              <div key={service.name} className="bg-white rounded-xl p-4 text-center">
                <div className="font-bold text-cyan-900">{service.name}</div>
                <div className="text-lg font-bold text-cyan-600 mt-1">{service.price}</div>
                <div className="text-xs text-slate-500 mt-1">{service.note}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}