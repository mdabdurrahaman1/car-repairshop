import React, { useState } from 'react';
import { 
  Check, ArrowRight, Settings, ShieldAlert, 
  Wind, Disc, Zap, Truck, Droplets, Gauge,
  Plus, Minus, HelpCircle, X, Clock, ShieldCheck
} from 'lucide-react';

const Services = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedService, setSelectedService] = useState(null); 
  const [bookingStep, setBookingStep] = useState(1); // Step control korar jonno (1: Details, 2: Form, 3: Success)

  const serviceCategories = [
    {
      name: "General Servicing",
      icon: <Settings className="w-6 h-6 text-white" />,
      iconBg: "bg-blue-600",
      desc: "Complete vehicle maintenance and inspection.",
      features: ["Engine Oil Change", "Oil Filter Change", "Air Filter Cleaning", "Fuel Filter Change", "Full Vehicle Inspection"],
      color: "border-blue-200",
      hover: "hover:border-blue-500 hover:shadow-blue-100",
      details: "Our general service ensures your car runs like new. We use premium synthetic oil and perform a 50-point safety check.",
      time: "3-4 Hours"
    },
    {
      name: "Engine & Transmission",
      icon: <Zap className="w-6 h-6 text-white" />,
      iconBg: "bg-purple-600",
      desc: "Performance tuning and gear system repairs.",
      features: ["Engine Diagnosis (Scanner)", "Engine Tuning", "Gear Oil Change", "Clutch Repair", "Automatic Gear Service"],
      color: "border-purple-200",
      hover: "hover:border-purple-500 hover:shadow-purple-100",
      isPopular: true,
      details: "Expert diagnostics using modern OBD scanners to identify and fix engine misfires, gear slipping, or power loss.",
      time: "1-2 Days"
    },
    {
      name: "Brake & Suspension",
      icon: <Disc className="w-6 h-6 text-white" />,
      iconBg: "bg-emerald-600",
      desc: "Ensuring your safety and ride comfort.",
      features: ["Brake Pad Change", "Brake Oil Change", "Shock Absorber Repair", "Wheel Alignment", "Power Steering Repair"],
      color: "border-emerald-200",
      hover: "hover:border-emerald-500 hover:shadow-emerald-100",
      details: "Avoid vibrations and squeaky noises. We specialize in air suspension and high-performance braking systems.",
      time: "4-6 Hours"
    },
    {
      name: "AC & Electrical",
      icon: <Wind className="w-6 h-6 text-white" />,
      iconBg: "bg-orange-600",
      desc: "Cooling system and advanced electronics.",
      features: ["AC Gas Refill", "Radiator Cleaning", "Battery Check/Replace", "Wiring Repair", "ECU Scan and Reset"],
      color: "border-orange-200",
      hover: "hover:border-orange-500 hover:shadow-orange-100",
      details: "Complete AC charging and leak detection. We also fix complex wiring issues and ECU programming.",
      time: "3-5 Hours"
    },
    {
      name: "Body & Detailing",
      icon: <Droplets className="w-6 h-6 text-white" />,
      iconBg: "bg-pink-600",
      desc: "Keep your car looking brand new.",
      features: ["Denting and Painting", "Normal/Engine Wash", "Interior Cleaning", "Exterior Polish", "Glass Replace"],
      color: "border-pink-200",
      hover: "hover:border-pink-500 hover:shadow-pink-100",
      details: "Premium paint matching technology and deep interior detailing to restore your car's factory shine.",
      time: "Varies"
    },
    {
      name: "Emergency Support",
      icon: <Truck className="w-6 h-6 text-white" />,
      iconBg: "bg-red-600",
      desc: "On-site support when you need it most.",
      features: ["Breakdown Service", "Towing Service", "On-Site Repair", "Jump Start Service", "24/7 Assistance"],
      color: "border-red-200",
      hover: "hover:border-red-500 hover:shadow-red-100",
      details: "Stranded on the road? Our mobile unit arrives within 30-60 minutes to get you moving again.",
      time: "Immediate"
    }
  ];

  const faqs = [
    {
      question: "Do you provide home pick-up and drop service?",
      answer: "Yes, we offer convenient pick-up and drop-off services for major repairs within a 10km radius of our garage."
    },
    {
      question: "How often should I get a full car service?",
      answer: "We recommend a full service every 6 months or every 10,000 km, whichever comes first."
    },
    {
      question: "Do you use genuine parts for replacements?",
      answer: "Absolutely! We only use OEM or high-quality certified parts with warranty."
    }
  ];

  // Form handle kora
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingStep(3); // Success step-e jaoa
  };

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Our Professional <span className="text-blue-600">Auto Services</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Providing top-quality car repair and maintenance services with certified experts.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {serviceCategories.map((service, index) => (
            <div 
              key={index} 
              className={`group relative bg-white rounded-3xl p-8 border-2 transition-all duration-500 flex flex-col ${service.color} ${service.hover} hover:-translate-y-2 shadow-sm`}
            >
              {service.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  Most Requested
                </div>
              )}

              <div className="flex mb-6">
                <div className={`${service.iconBg} p-4 rounded-2xl shadow-lg transform group-hover:rotate-12 transition-transform duration-300`}>
                  {service.icon}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-black text-slate-800 text-xl mb-2">{service.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                {service.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-3">
                    <div className="bg-slate-50 p-1 rounded-full">
                      <Check className="text-blue-600" size={12} />
                    </div>
                    <span className="text-[13px] font-semibold text-slate-600">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => {
                  setSelectedService(service);
                  setBookingStep(1); // Modal open holei step 1 thakbe
                }}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all group-hover:bg-blue-600 shadow-md"
              >
                View Details
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* FAQ SECTION */}
        <div className="max-w-3xl mx-auto mt-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 mb-2">Service FAQ</h2>
            <p className="text-slate-500 italic">Common questions about our services</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300">
                <button onClick={() => setOpenIndex(openIndex === index ? null : index)} className="w-full px-6 py-5 flex items-center justify-between text-left">
                  <div className="flex items-center gap-4">
                    <HelpCircle className={openIndex === index ? 'text-blue-600' : 'text-slate-400'} size={20} />
                    <span className="font-bold text-[15px]">{faq.question}</span>
                  </div>
                  {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <div className={`px-16 transition-all duration-300 overflow-hidden ${openIndex === index ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                  <p className="text-slate-500 text-sm">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- SERVICE DETAILS MODAL & BOOKING FORM --- */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className={`${selectedService.iconBg} p-8 text-white`}>
              <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                {selectedService.icon}
              </div>
              <h2 className="text-2xl font-black">{selectedService.name}</h2>
              <p className="text-white/80 text-sm mt-1">Professional Automotive Care</p>
            </div>

            {/* Modal Body */}
            <div className="p-8">
              {/* Step 1: Service Details */}
              {bookingStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Service Overview</h4>
                    <p className="text-slate-600 leading-relaxed text-[15px]">{selectedService.details}</p>
                  </div>
                  <div className="flex items-center gap-6 py-4 border-y border-slate-50">
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-blue-600" />
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Estimated Time</p>
                        <p className="text-sm font-bold text-slate-800">{selectedService.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={18} className="text-emerald-600" />
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Warranty</p>
                        <p className="text-sm font-bold text-slate-800">Available</p>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setBookingStep(2)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2"
                  >
                    Book Appointment Now <ArrowRight size={18} />
                  </button>
                </div>
              )}

              {/* Step 2: Booking Form */}
              {bookingStep === 2 && (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <h4 className="font-bold text-slate-800 text-center mb-2">Complete Your Booking</h4>
                  <div className="space-y-3">
                    <input required type="text" placeholder="Full Name" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-all text-sm" />
                    <input required type="tel" placeholder="Phone Number" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-all text-sm" />
                    <div className="grid grid-cols-2 gap-3">
                      <input required type="date" className="p-3 rounded-xl border border-slate-200 outline-none text-sm" />
                      <input required type="text" placeholder="Car Model" className="p-3 rounded-xl border border-slate-200 outline-none text-sm" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button type="button" onClick={() => setBookingStep(1)} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm">Back</button>
                    <button type="submit" className="flex-[2] py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg">Confirm Now</button>
                  </div>
                </form>
              )}

              {/* Step 3: Success Message */}
              {bookingStep === 3 && (
                <div className="text-center space-y-4 py-4 animate-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check size={32} strokeWidth={3} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">Appointment Requested!</h3>
                  <p className="text-slate-500 text-sm">We will contact you shortly to confirm your schedule.</p>
                  <button onClick={() => setSelectedService(null)} className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold mt-4">Close</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;