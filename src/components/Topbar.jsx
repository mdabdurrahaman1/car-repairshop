import React from 'react';
import { Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

const Topbar = () => {
  return (
    <div className="bg-slate-900 text-white py-2 px-10 flex justify-between items-center text-xs">
      {/* Contact Info */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-blue-400" />
          <span>+880 1818 013960</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail size={14} className="text-blue-400" />
          <span>ms.sunrisemotorworks@gmail.com</span>
        </div>
      </div>

      {/* Social Icons & Opening Hours */}
      <div className="flex items-center gap-6">
        <span className="hidden sm:block text-slate-400">Sat - Tue: 9:00 AM - 10:00 PM</span>
        <div className="flex items-center gap-4 border-l border-slate-700 pl-4">
          <Facebook size={14} className="hover:text-blue-400 cursor-pointer transition-colors" />
          <Twitter size={14} className="hover:text-blue-400 cursor-pointer transition-colors" />
          <Instagram size={14} className="hover:text-blue-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default Topbar;