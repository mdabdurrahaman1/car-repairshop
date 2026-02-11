import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white italic">
              SUNRISE MOTOR<span className="text-blue-500 underline decoration-blue-500/30">WORKS</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              বিশেষজ্ঞ গাড়ির যত্নের জন্য আপনার প্রিমিয়াম গন্তব্য। আপনার গাড়িকে সর্বোচ্চ অবস্থায় রাখার জন্য আমরা ঐতিহ্যবাহী কারুশিল্পের সাথে উচ্চ প্রযুক্তির ডায়াগনস্টিকসের সমন্বয় করি।
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Facebook size={20} /></a>
              <a href="#" className="bg-slate-800 p-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="#" className="bg-slate-800 p-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-[0.2em] mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#" className="hover:text-blue-500 flex items-center gap-2 group"><ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> Our Services</a></li>
              <li><a href="#" className="hover:text-blue-500 flex items-center gap-2 group"><ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> Book Appointment</a></li>
              <li><a href="#" className="hover:text-blue-500 flex items-center gap-2 group"><ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> Real Customer Reviews</a></li>
              <li><a href="#" className="hover:text-blue-500 flex items-center gap-2 group"><ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-[0.2em] mb-8">Our Location</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="text-blue-500 shrink-0" size={20} />
                <span className="text-sm leading-relaxed">৬৩,আছিয়া কলোনী মুরাদপুর,<br /> পাঁচলাইশ,চট্টগ্রাম</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-blue-500 shrink-0" size={20} />
                <span className="text-sm font-bold">+880 1818 013960</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-blue-500 shrink-0" size={20} />
                <span className="text-sm font-bold">ms.sunrisemotorworks@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Trusted Badge */}
          <div className="bg-slate-800/50 p-8 rounded-[40px] border border-slate-700/50">
            <div className="bg-blue-600/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="text-blue-500" size={28} />
            </div>
            <h4 className="text-white font-black mb-3">Verified Service</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Authorized repair center for major car brands with 20+ years of excellence.
            </p>
            <button className="text-xs font-black text-blue-500 uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors">
              Read Certifications <ArrowRight size={14} />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-slate-500">
            © {currentYear} Sunrise Motor Works. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-black text-slate-500 hover:text-blue-500 transition-colors uppercase tracking-widest">Terms</a>
            <a href="#" className="text-xs font-black text-slate-500 hover:text-blue-500 transition-colors uppercase tracking-widest">Sitemap</a>
            <a href="#" className="text-xs font-black text-slate-500 hover:text-blue-500 transition-colors uppercase tracking-widest">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;