import { WEBSITE_CONTENT } from "../data/websiteContent";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, ExternalLink, ChevronRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <span className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-900 font-black text-xl mr-3">
                PS
              </span>
              <span className="text-2xl font-black tracking-tight">{WEBSITE_CONTENT.brand.logoText}</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Elevating brands through premium digital solutions. Numerology optimized for growth and success.
            </p>
            <div className="flex gap-4">
              <a href={WEBSITE_CONTENT.socialLinks.facebook} className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={WEBSITE_CONTENT.socialLinks.instagram} className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-purple-600 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={WEBSITE_CONTENT.socialLinks.youtube} className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Services", "Portfolio", "Affiliate Store", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(" ", "")}`} className="text-gray-400 hover:text-white flex items-center group transition-colors">
                    <ChevronRight className="w-4 h-4 mr-2 text-blue-500 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-blue-500 mt-1" />
                <span className="text-gray-400">{WEBSITE_CONTENT.owner.phone}</span>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-blue-500 mt-1" />
                <span className="text-gray-400 break-all">{WEBSITE_CONTENT.owner.email}</span>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-blue-500 mt-1" />
                <span className="text-gray-400">{WEBSITE_CONTENT.owner.location}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-8">Newsletter</h4>
            <p className="text-gray-400 mb-6 italic text-sm">Stay updated with latest design trends and offers.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-gray-800 border-0 rounded-2xl py-4 px-6 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-blue-600 px-4 rounded-xl hover:bg-blue-700 transition-colors">
                <ExternalLink className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {currentYear} {WEBSITE_CONTENT.brand.name}. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-bold text-gray-500 uppercase tracking-widest leading-loose">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
