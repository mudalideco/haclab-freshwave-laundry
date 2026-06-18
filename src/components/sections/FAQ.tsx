'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What are your business hours?',
    answer: 'We are open Monday to Saturday from 7:00 AM to 8:00 PM, and Sunday from 9:00 AM to 5:00 PM. For urgent requests outside these hours, please contact us via WhatsApp.',
  },
  {
    question: 'How long does a typical order take?',
    answer: 'Standard turnaround is 24 hours. Same-day service is available for orders placed before 10 AM. Dry cleaning typically takes 48 hours for delicate items.',
  },
  {
    question: 'Do you offer pickup and delivery?',
    answer: 'Yes! We offer free pickup and delivery for orders above UGX 30,000 within Kyanja and surrounding areas. A small delivery fee applies for orders below this amount in extended areas.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept Mobile Money (MTN and Airtel), cash on delivery, and bank transfers. Payment is collected upon delivery of your clean laundry.',
  },
  {
    question: 'Are your cleaning products safe for sensitive skin?',
    answer: 'Absolutely. We use eco-friendly, biodegradable detergents that are gentle on fabrics and suitable for sensitive skin. Let us know if you have specific requirements.',
  },
  {
    question: 'Can you handle delicate garments and special fabrics?',
    answer: 'Yes, we specialize in caring for delicate items including silk, wool, linen, and formal wear. Our dry cleaning service uses professional techniques to protect your garments.',
  },
  {
    question: 'What happens if my clothes are damaged?',
    answer: 'We take utmost care of your garments. In the rare event of damage, please inform us within 24 hours of delivery and we will work to resolve the issue fairly.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">FAQ</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Common Questions
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about our laundry services.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-sky-50 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-cyan-900 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-cyan-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          className="mt-12 text-center bg-cyan-50 rounded-2xl p-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <HelpCircle className="w-10 h-10 text-cyan-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-cyan-900 mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Still have questions?
          </h3>
          <p className="text-slate-600 mb-6">
            We&apos;re happy to help with any other questions you might have.
          </p>
          <a
            href="https://wa.me/256786354577?text=Hi! I have a question about your laundry services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cyan-600 px-8 text-base font-semibold text-white shadow-lg shadow-cyan-200 transition-all hover:bg-cyan-700"
          >
            Ask on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}