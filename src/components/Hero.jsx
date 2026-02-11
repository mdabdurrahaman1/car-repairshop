import React from 'react';
import { Settings, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import carImg from '../assets/hero.jpg';

const Hero = () => {
  return (
    <div className="relative bg-[#f8fafc] overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Decorative Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-100 rounded-full blur-[120px] opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] bg-purple-100 rounded-full blur-[100px] opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left Side: Content */}
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase">
              <Settings size={14} className="animate-spin-slow" />
              শহরের সেরা গাড়ি পরিষেবা।
            </div>
            
           <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              KEEP YOUR CAR <br />
              <span className="text-blue-600">PERFORMING</span> AT <br />
              ITS BEST
            </h1>
            
            <p className="text-slate-600 text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
            বিশ্বমানের অটোমোটিভ ইঞ্জিনিয়ারিং এবং মেরামত পরিষেবার অভিজ্ঞতা অর্জন করুন। আমরা নিশ্চিত করি যে আপনার গাড়িটি নির্ভুলতা এবং যত্ন সহকারে সর্বোচ্চ অবস্থায় থাকে।
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
              <button className="group w-full sm:w-auto bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-200">
                Book Service <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-3 text-slate-700 font-bold">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200"></div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex text-yellow-500">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="text-xs">4.9/5 from 2k+ reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Image & Stats Card */}
          <div className="lg:w-1/2 relative">
            {/* Main Car Image */}
            <img 
              src={carImg} 
              alt="Professional Car Repair" 
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] transform hover:scale-105 transition-transform duration-700"
            />

            {/* Floating Stats Card 1 */}
            <div className="absolute top-10 -left-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 hidden md:flex items-center gap-4 animate-bounce-slow">
              <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Warranty</p>
                <p className="text-sm font-black text-slate-800">100% Guaranteed</p>
              </div>
            </div>

            {/* Floating Stats Card 2 */}
            <div className="absolute bottom-10 -right-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 hidden md:flex items-center gap-4">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <Settings size={24} className="animate-spin-slow" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Expertise</p>
                <p className="text-sm font-black text-slate-800">25+ Tech Experts</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;