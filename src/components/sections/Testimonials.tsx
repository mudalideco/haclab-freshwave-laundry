'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah N.',
    location: 'Kyanja',
    rating: 5,
    text: 'Freshwave has been a lifesaver! Their pickup and delivery service is so convenient, and my clothes always come back perfectly clean and pressed. Highly recommend!',
  },
  {
    name: 'John M.',
    location: 'Kanyanya',
    rating: 5,
    text: 'I&apos;ve tried several laundry services in Kampala, and Freshwave is by far the best. Professional, reliable, and fair pricing. The eco-friendly approach is a bonus.',
  },
  {
    name: 'Grace K.',
    location: 'Ntinda',
    rating: 5,
    text: 'My husband&apos;s work suits have never looked better. The dry cleaning service is exceptional, and they always deliver on time. Worth every shilling!',
  },
  {
    name: 'David O.',
    location: 'Kisaasi',
    rating: 5,
    text: 'Great service and very friendly staff. They handled my delicate wedding guest dress with such care. Will definitely use again!',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-cyan-600 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-900 mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            What Our Customers Say
          </h2>
          <p className="text-lg text-slate-600">
            Don&apos;t just take our word for it. Here&apos;s what our happy customers in Kyanja have to say.
          </p>
        </motion.div>

        {/* Google Rating Badge */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold text-cyan-900">4.7</span>
              <div className="flex">
                {[1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
                <Star className="w-4 h-4 text-slate-300" />
              </div>
            </div>
            <span className="text-sm text-slate-500">47 reviews</span>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg shadow-sky-100 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-cyan-500" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 mb-6 leading-relaxed italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-cyan-600">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-cyan-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="https://g.page/r/freshwave-laundry/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-cyan-600 px-8 text-base font-semibold text-cyan-600 transition-all hover:bg-cyan-600 hover:text-white"
          >
            Leave a Google Review
          </a>
        </motion.div>
      </div>
    </section>
  );
}