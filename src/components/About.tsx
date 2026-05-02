import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { User, Target, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl bg-white p-4 group">
              <img
                src={WEBSITE_CONTENT.owner.image}
                alt={WEBSITE_CONTENT.owner.name}
                className="w-full h-auto rounded-[1.5rem] object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="mt-6 text-center">
                <p className="text-xl font-bold text-gray-900">{(WEBSITE_CONTENT.owner as any).caption}</p>
                <p className="text-blue-600 font-medium tracking-wide text-sm mt-1">Founder & Creative Director</p>
              </div>
            </div>
            {/* Decorative background shape */}
            <div className="absolute -top-10 -left-10 w-full h-full bg-blue-600/5 rounded-[3.5rem] -rotate-3 -z-10"></div>
            <div className="absolute -bottom-10 -right-10 w-full h-full bg-purple-600/5 rounded-[3.5rem] rotate-3 -z-10"></div>
          </motion.div>

          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <User className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">About the Founder</span>
              </div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Crafting Digital Masterpieces with Passion
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {WEBSITE_CONTENT.owner.bio}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold">Our Mission</h3>
              </div>
              <p className="text-gray-600">{WEBSITE_CONTENT.owner.mission}</p>
            </motion.div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold">Core Capabilities</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {WEBSITE_CONTENT.owner.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-2xl hover:bg-blue-600 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
