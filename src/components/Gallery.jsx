import React, { useState } from 'react';
import { Camera, ExternalLink, Plus, X } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null); // Lightbox-er jonno state

  const categories = ['All', 'Engine', 'Detailing', 'AC Service', 'Body Work'];

  // Tip: Tomar chobi gulo public/images/ folder-e rakho
  // Example: public/images/engine1.jpg
  const projects = [
    { id: 1, category: 'Engine', title: 'V8 Engine Overhaul', image: '/images/galley1.jpg' },
    { id: 2, category: 'Detailing', title: 'Ceramic Coating', image: '/images/galley2.jpg' },
    { id: 3, category: 'AC Service', title: 'AC Gas Refill', image: '/images/gallery3.jpg' },
    { id: 4, category: 'Body Work', title: 'Full Body Paint', image: '/images/gallery4.jpg' },
    { id: 5, category: 'Engine', title: 'Turbo Tuning', image: '/images/engine2.jpg' },
    { id: 6, category: 'Detailing', title: 'Interior Deep Clean', image: '/images/detailing2.jpg' },
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h4 className="text-blue-600 font-black tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-2">
              <Camera size={18} /> Our Portfolio
            </h4>
            <h2 className="text-5xl font-black text-slate-900 leading-tight">
              Quality Work <br />
              <span className="text-blue-600">Visualized.</span>
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all ${
                  filter === cat 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                  : 'bg-white text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedImg(project)} // Click korle chobi select hobe
              className="relative group overflow-hidden rounded-[30px] bg-slate-200 break-inside-avoid cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg mb-3 inline-block">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-4">{project.title}</h3>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
                    <Plus size={24} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- LIGHTBOX MODAL --- */}
        {selectedImg && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-sm" onClick={() => setSelectedImg(null)}>
            <button className="absolute top-8 right-8 text-white hover:text-blue-500 transition-colors">
              <X size={40} />
            </button>
            <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <img 
                src={selectedImg.image} 
                alt="" 
                className="w-full h-auto rounded-3xl shadow-2xl animate-in zoom-in duration-300" 
              />
              <div className="mt-6 text-center text-white">
                <h3 className="text-2xl font-black">{selectedImg.title}</h3>
                <p className="text-blue-500 font-bold uppercase tracking-widest text-sm">{selectedImg.category}</p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-20 bg-slate-900 rounded-[40px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-black text-white mb-4">Your car deserves this quality.</h3>
            <p className="text-slate-400 font-medium">Book a session today and see the magic happen.</p>
          </div>
          <button className="relative z-10 bg-white text-slate-900 px-10 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-blue-600 hover:text-white transition-all shadow-2xl">
            Book Appointment <ExternalLink size={20} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Gallery;