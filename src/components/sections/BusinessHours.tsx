'use client';
import { motion } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';

const schedule = [
  { day: 'Monday', hours: '7:00 AM - 8:00 PM', status: 'open' },
  { day: 'Tuesday', hours: '7:00 AM - 8:00 PM', status: 'open' },
  { day: 'Wednesday', hours: '7:00 AM - 8:00 PM', status: 'open' },
  { day: 'Thursday', hours: '7:00 AM - 8:00 PM', status: 'open' },
  { day: 'Friday', hours: '7:00 AM - 8:00 PM', status: 'open' },
  { day: 'Saturday', hours: '7:00 AM - 8:00 PM', status: 'open' },
  { day: 'Sunday', hours: '9:00 AM - 5:00 PM', status: 'limited' },
];

export function BusinessHours() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <section id="hours" className="py-20 lg:py-28 bg-cyan-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-300 font-semibold tracking-wider uppercase text-sm">Hours</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Business Hours
          </h2>
        </motion.div>

        {/* Schedule */}
        <motion.div
          className="bg-cyan-800/30 rounded-3xl p-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="space-y-3">
            {schedule.map((item, index) => (
              <motion.div
                key={item.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`flex items-center justify-between p-4 rounded-xl ${
                  item.day === today
                    ? 'bg-cyan-500/30 border border-cyan-400/30'
                    : 'bg-cyan-800/20'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-cyan-700/30 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-cyan-300" />
                  </div>
                  <span className="font-medium">
                    {item.day === today ? (
                      <span className="text-cyan-300">{item.day} (Today)</span>
                    ) : (
                      item.day
                    )}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-cyan-200">{item.hours}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.status === 'open'
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {item.status === 'open' ? 'Open' : 'Limited'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-6 p-4 bg-cyan-700/20 rounded-xl text-center">
            <p className="text-cyan-200 text-sm">
              <strong>Urgent requests?</strong> Contact us on WhatsApp for assistance outside regular hours.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}