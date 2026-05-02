import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { ShoppingBag, ArrowUpRight, Star } from "lucide-react";

export default function AffiliateStore() {
  return (
    <section id="affiliate" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] overflow-hidden shadow-xl mb-12 border border-gray-100"
          >
            <img 
              src="/input_file_4.png" 
              alt="Grow Your Business Banner" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-gray-900 mb-4"
              >
                Recommended Products
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg text-gray-600"
              >
                Curated gear and products we trust for creativity and lifestyle.
              </motion.p>
            </div>
            <div className="mt-8 md:mt-0 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {WEBSITE_CONTENT.affiliate.categories.map((cat) => (
                <button
                  key={cat}
                  className="px-5 py-2 rounded-full border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-blue-200 transition-all whitespace-nowrap"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {WEBSITE_CONTENT.affiliate.products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-gray-100 mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 py-1 px-3 bg-white/90 backdrop-blur rounded-full text-xs font-bold shadow-sm">
                  {product.category}
                </div>
              </div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                  <div className="flex items-center text-yellow-500 gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="text-xs text-gray-400 ml-2 font-medium">4.9 / 5.0</span>
                  </div>
                </div>
                <p className="text-xl font-black text-blue-600">{product.price}</p>
              </div>
              <a
                href={product.link}
                className="w-full py-4 border-2 border-gray-100 rounded-2xl flex items-center justify-center font-bold text-gray-900 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all"
              >
                View on Amazon <ArrowUpRight className="ml-2 w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-gradient-to-tr from-gray-900 to-blue-900 rounded-[3rem] relative overflow-hidden text-center text-white">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Looking for more?</h3>
            <p className="text-blue-100/80 mb-8 max-w-xl mx-auto">
              Check out our complete curated collection on Meesho and global stores for exclusive bridal and tech deals.
            </p>
            <a
              href="#"
              className="inline-flex items-center px-10 py-4 bg-white text-gray-900 rounded-full font-bold hover:bg-blue-50 transition-all shadow-xl"
            >
              Browse Full Store <ShoppingBag className="ml-2 w-5 h-5" />
            </a>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]"></div>
        </div>
      </div>
    </section>
  );
}
