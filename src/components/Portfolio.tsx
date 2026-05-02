import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { ExternalLink, Layers, Play, Pen } from "lucide-react";

export default function Portfolio() {
  const samples = [
    { type: "Logo", image: "https://picsum.photos/seed/logo1/800/800", icon: Layers },
    { type: "Thumbnail", image: "https://picsum.photos/seed/thumb/800/800", icon: Play },
    { type: "Branding", image: "https://picsum.photos/seed/brand/800/800", icon: Pen },
    { type: "Reels", image: "https://picsum.photos/seed/reels/800/800", icon: Play },
    { type: "Business Card", image: "https://picsum.photos/seed/card/800/800", icon: ExternalLink },
    { type: "Poster", image: "https://picsum.photos/seed/poster/800/800", icon: Layers },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Portfolio Spotlight
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            A glimpse into the creative work we've done for brands across various industries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {samples.map((sample, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-[2.5rem] overflow-hidden aspect-square bg-gray-100 shadow-xl shadow-gray-200/50"
            >
              <img
                src={sample.image}
                alt={sample.type}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center gap-3 text-white mb-2">
                  <sample.icon className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-bold uppercase tracking-widest">{sample.type}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Branding Excellence</h3>
                <button className="flex items-center text-blue-400 font-bold hover:text-white transition-colors">
                  View Case Study <ExternalLink className="ml-2 w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 font-medium mb-6">Want to see more of our work?</p>
          <div className="flex justify-center gap-6">
            <a href={WEBSITE_CONTENT.socialLinks.instagram} className="text-gray-400 hover:text-blue-600 transition-colors">
              Instagram Showcase
            </a>
            <span className="text-gray-200">•</span>
            <a href={WEBSITE_CONTENT.socialLinks.facebook} className="text-gray-400 hover:text-blue-600 transition-colors">
              Facebook Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
