import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-gray-900 mb-4"
          >
            What Our Clients Say
          </motion.h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {WEBSITE_CONTENT.testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-xl shadow-gray-200/50 relative group border border-gray-100"
            >
              <div className="absolute -top-6 left-10 w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <Quote className="w-6 h-6" />
              </div>
              <p className="text-xl md:text-2xl text-gray-600 italic mb-10 leading-relaxed font-medium">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4 border-t border-gray-50 pt-8">
                <div className="w-14 h-14 rounded-full bg-blue-100 overflow-hidden border-2 border-white shadow-md">
                  <img src={`https://i.pravatar.cc/100?u=${t.name}`} alt={t.name} />
                </div>
                <div>
                  <h4 className="text-lg font-black text-gray-900">{t.name}</h4>
                  <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-24 border-t border-gray-200 pt-16">
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {WEBSITE_CONTENT.trustBadges.map((badge) => (
              <span key={badge} className="text-xl font-black text-gray-900 tracking-tighter">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
