import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, ChevronDown } from 'lucide-react';

const Contact = () => {
  // WhatsApp Number (Change this to your actual number)
  const whatsappNumber = "8801700000000"; 

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'General Checkup',
    message: ''
  });

  const services = [
    "General Checkup",
    "Engine Repair",
    "AC Servicing",
    "Body Work / Paint",
    "Electrical Issue",
    "Oil Change"
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h4 className="text-blue-600 font-black tracking-[0.2em] uppercase text-sm mb-4">Contact Us</h4>
          <h2 className="text-5xl font-black text-slate-900 mb-6 leading-tight">
            Ready to Fix Your <span className="text-blue-600">Ride?</span>
          </h2>
          <p className="text-slate-500 font-medium">
            Book an appointment or send us a message. Our experts are ready to provide the best care for your vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* --- Professional Contact Form --- */}
          <div className="bg-slate-900 rounded-[50px] p-10 md:p-14 relative overflow-hidden shadow-2xl shadow-blue-900/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -mr-16 -mt-16"></div>
            
            <h3 className="text-3xl font-black text-white mb-8">Quick Booking</h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2">Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="+880..." 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                  />
                </div>
              </div>

              {/* Service Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2">Select Service</label>
                <div className="relative">
                  <select 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    {services.map((service, index) => (
                      <option key={index} value={service} className="bg-slate-900 text-white">{service}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase ml-2">Message</label>
                <textarea rows="3" placeholder="Explain your car's problem..." className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button type="submit" className="bg-blue-600 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
                  Send Message <Send size={18} />
                </button>
                <a 
                  href={`https://wa.me/${whatsappNumber}?text=Hi, I want to book a ${formData.service} for my car.`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-500 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
                >
                  WhatsApp Us <MessageCircle size={20} />
                </a>
              </div>
            </form>
          </div>

          {/* --- Right Side: Map & Info --- */}
          <div className="flex flex-col gap-8">
            {/* Info Box */}
            <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm"><Phone className="text-blue-600" size={20} /></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</p>
                  <p className="text-sm font-bold text-slate-900">+880 1700-000000</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm"><Clock className="text-orange-600" size={20} /></div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hours</p>
                  <p className="text-sm font-bold text-slate-900">Sat-Thu: 9am - 8pm</p>
                </div>
              </div>
            </div>

            {/* Map Area */}
            <div className="flex-grow bg-slate-100 rounded-[50px] overflow-hidden relative group border-4 border-white shadow-xl">
              <iframe 
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.90244243014!2d90.3910801!3d23.7508665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ1JzAzLjEiTiA5MMKwMjMnMjcuOSJF!5e0!3m2!1sen!2sbd!4v1645000000000!5m2!1sen!2sbd"
                className="w-full h-full border-none grayscale group-hover:grayscale-0 transition-all duration-700"
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
              <div className="absolute top-6 left-6 bg-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3">
                <MapPin className="text-red-500" size={18} />
                <span className="text-xs font-black text-slate-800 uppercase tracking-tighter">Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- Floating WhatsApp Button --- */}
      <a 
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-emerald-500 text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center animate-bounce"
      >
        <MessageCircle size={30} fill="white" className="text-emerald-500" />
      </a>
    </section>
  );
};

export default Contact;