import React from 'react';
import { CheckCircle2, Award, Clock, Users } from 'lucide-react';
import aboutImg from '../assets/about.jpeg'; // Jekonno ekta image path thik rakho

const About = () => {
  const features = [
    "Certified Professional Mechanics",
    "Modern Diagnostic Equipment",
    "Reasonable and Transparent Pricing",
    "Quick and Reliable Service"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Image Section */}
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={aboutImg} 
                alt="Workshop" 
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <div className="absolute -bottom-10 -right-6 md:right-10 bg-blue-600 text-white p-8 rounded-2xl shadow-2xl border-4 border-white">
              <div className="text-center">
                <span className="text-4xl font-black block">33+</span>
                <span className="text-xs font-bold uppercase tracking-widest">Years Experience</span>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-block text-blue-600 font-bold text-sm tracking-widest uppercase border-b-2 border-blue-600 pb-1">
              About Our Company
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              We Are Highly Skilled <br />
              <span className="text-blue-600">Car Repair</span> Professionals
            </h2>
            
            <p className="text-slate-600 text-lg leading-relaxed">
            "বিগত ৩০ বছর ধরে আমি গাড়ির ইঞ্জিনসহ যাবতীয় মেকানিক্যাল সমস্যার সমাধান করছি। হাজার হাজার গাড়ির সার্ভিসিংয়ের অভিজ্ঞতা নিয়ে আমি নিশ্চিত করি আপনার বাহনটির সর্বোচ্চ সুরক্ষা ও পারফরম্যান্স। ইঞ্জিনের জটিল ওভারহোলিং থেকে শুরু করে পূর্ণাঙ্গ ফিটনেস—যেকোনো প্রয়োজনে আস্থা রাখুন তিন দশকের অভিজ্ঞতায়।"</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-blue-600" size={20} />
                  <span className="text-slate-800 font-semibold text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="flex items-center gap-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-3 rounded-full text-blue-600">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">5000+</h4>
                  <p className="text-xs text-slate-500 font-bold uppercase">Happy Clients</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-orange-50 p-3 rounded-full text-orange-600">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">15+</h4>
                  <p className="text-xs text-slate-500 font-bold uppercase">Awards Won</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;