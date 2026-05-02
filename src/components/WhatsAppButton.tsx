import { motion } from "motion/react";
import { MessageSquare } from "lucide-react";
import { WEBSITE_CONTENT } from "../data/websiteContent";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WEBSITE_CONTENT.owner.whatsapp.replace('+', '')}`}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all hover:scale-110 active:scale-95 group"
    >
      <MessageSquare className="w-8 h-8" />
      <span className="absolute right-20 bg-white text-gray-900 border px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl pointer-events-none">
        Chat with us!
      </span>
    </motion.a>
  );
}
