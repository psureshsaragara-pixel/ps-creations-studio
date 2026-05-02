import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import * as Icons from "lucide-react";

export default function Services() {
  const [currency, setCurrency] = useState<"india" | "international">("india");

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600"
          >
            Professional digital solutions tailored to your needs.
          </motion.p>

          <div className="mt-8 flex justify-center">
            <div className="p-1 bg-gray-200 rounded-full inline-flex">
              <button
                onClick={() => setCurrency("india")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  currency === "india"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                🇮🇳 India
              </button>
              <button
                onClick={() => setCurrency("international")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  currency === "international"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                🌍 International
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WEBSITE_CONTENT.services.map((service, index) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all group"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">{service.description}</p>
                <div className="pt-6 border-t border-gray-100">
                  <span className="text-sm font-medium text-blue-600 block mb-1">Pricing</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currency}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="text-2xl font-bold text-gray-900"
                    >
                      {currency === "india" ? service.pricing.india : service.pricing.international}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-500/10 border border-gray-100"
          >
            <img 
              src="/input_file_6.png" 
              alt="Digital Solutions Banner" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent pointer-events-none"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
