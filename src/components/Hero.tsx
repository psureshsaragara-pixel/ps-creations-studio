import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { CheckCircle2, Award, Zap, ShieldCheck } from "lucide-react";

export default function Hero() {
  const trustIcons = [Award, ShieldCheck, Zap, CheckCircle2];

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[80vh] flex items-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={WEBSITE_CONTENT.brand.heroImage} 
          alt="Background" 
          className="w-full h-full object-cover opacity-20 blur-sm scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-100 rounded-full">
              Numerology Optimized
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              {WEBSITE_CONTENT.brand.tagline}
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              {WEBSITE_CONTENT.brand.subTagline}. We bring your creative vision to life with precision and digital excellence.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Contact Now
              </a>
              <a
                href="#services"
                className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-full font-bold hover:bg-gray-50 transition-all"
              >
                View Services
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Client" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-gray-900">Trusted by 500+ clients</p>
                <p className="text-gray-500">around the world</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/creativity/800/600"
                alt="Creative Workspace"
                className="w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Trust Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Freelancer Verified</p>
                  <p className="text-sm font-bold text-gray-900">100% Satisfaction</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
