import { motion } from "motion/react";
import { WEBSITE_CONTENT } from "../data/websiteContent";
import { QrCode, CreditCard, SendHorizontal } from "lucide-react";

export default function Payment() {
  return (
    <section id="payment" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-500/10 overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
                  <CreditCard className="w-8 h-8" />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Easy & Secure Payments</h2>
                <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                  We accept online payments via all major UPI applications. Whether you're in India or abroad, paying for your digital solutions is just a scan away.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center p-6 bg-blue-50 rounded-2xl border border-blue-100">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-600 mr-4">
                      <QrCode className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-600">UPI ID</p>
                      <p className="text-xl font-bold text-gray-900 tracking-wide">{WEBSITE_CONTENT.payment.upiId}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-gray-500">
                    <SendHorizontal className="w-5 h-5 flex-shrink-0 mt-1" />
                    <p className="text-sm">{WEBSITE_CONTENT.payment.qrNote}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-purple-700 p-12 lg:p-16 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl relative z-10 w-full max-w-sm">
                  <img
                    src="https://picsum.photos/seed/paymentqr/600/600"
                    alt="Google Pay QR Code"
                    className="w-full aspect-square rounded-2xl mb-6 shadow-inner border border-gray-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-center">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Scan to Pay</p>
                    <p className="text-lg font-bold text-gray-900">Suresh Saragara</p>
                    <p className="text-sm text-gray-500">PS Creations Studio</p>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/10 blur-[100px] rounded-full"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
