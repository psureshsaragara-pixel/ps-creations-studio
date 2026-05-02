import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Common Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600"
          >
            Everything you need to know about working with PS Creations Studio.
          </motion.p>
        </div>

        <div className="space-y-4">
          {WEBSITE_CONTENT.faq.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-100 rounded-3xl overflow-hidden shadow-sm shadow-gray-200/50"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-bold text-gray-900">{item.question}</span>
                <div className={`p-2 rounded-full transition-all ${openIndex === index ? "bg-blue-600 text-white rotate-180" : "bg-gray-100 text-gray-500"}`}>
                  {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="px-6 md:px-8 pb-8 text-gray-600 leading-relaxed"
                >
                  <p className="pt-2 border-t border-gray-50">{item.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center p-12 bg-blue-50 rounded-[3rem] border border-blue-100">
          <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-6 font-medium">We're here to help you 24/7.</p>
          <a
            href={`https://wa.me/${WEBSITE_CONTENT.owner.whatsapp.replace('+', '')}`}
            className="text-blue-600 font-black uppercase tracking-widest text-sm hover:underline"
          >
            Chat with Suresh on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
