import React, { useState, useEffect } from 'react'; // useEffect add kora hoyeche
import { Star, Quote, CheckCircle2, Plus, X, Send, Filter, ThumbsUp } from 'lucide-react';

const Reviews = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  // --- LOCAL STORAGE LOGIC ---
  const initialData = [
    {
      id: 1,
      name: "Ariful Islam",
      role: "Toyota Premio Owner",
      text: "Engine diagnostics was spot on. They used genuine parts and the car feels like new again.",
      rating: 5,
      likes: 12,
      isVerified: true,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arif",
      date: "Feb 05, 2026"
    },
    {
      id: 2,
      name: "Sumiya Akter",
      role: "Honda Civic Owner",
      text: "Fastest AC gas refill service I've ever experienced. Staff is very well-behaved.",
      rating: 5,
      likes: 8,
      isVerified: true,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sumiya",
      date: "Jan 28, 2026"
    }
  ];

  // State load korbe storage theke
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('garage_reviews');
    return saved ? JSON.parse(saved) : initialData;
  });

  // Jakhon-i reviews update hobe (Like dile ba new add korle), storage-e save hobe
  useEffect(() => {
    localStorage.setItem('garage_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const [newReview, setNewReview] = useState({ name: '', role: '', text: '', rating: 5 });

  // --- LIKE FUNCTIONALITY ---
  const handleLike = (id) => {
    setReviews(reviews.map(review => 
      review.id === id ? { ...review, likes: review.likes + 1 } : review
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const reviewToAdd = {
      ...newReview,
      id: Date.now(),
      likes: 0,
      isVerified: false,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newReview.name}`,
    };
    setReviews([reviewToAdd, ...reviews]);
    setIsFormOpen(false);
    setNewReview({ name: '', role: '', text: '', rating: 5 });
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* --- Top Statistics Bar --- */}
        <div className="bg-white rounded-[40px] p-8 md:p-12 mb-16 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-12">
          <div className="text-center md:text-left border-b md:border-b-0 md:border-r border-slate-100 pb-8 md:pb-0 md:pr-12">
            <h2 className="text-6xl font-black text-slate-900">4.9</h2>
            <div className="flex gap-1 my-2 justify-center md:justify-start">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-slate-500 font-medium italic">Based on 1,240 reviews</p>
          </div>

          <div className="flex-grow space-y-3 w-full max-w-md">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="flex items-center gap-4">
                <span className="text-sm font-bold text-slate-600 w-4">{star}</span>
                <div className="flex-grow h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full" 
                    style={{ width: star === 5 ? '85%' : star === 4 ? '10%' : '5%' }}
                  ></div>
                </div>
                <span className="text-xs font-bold text-slate-400 w-8">{star === 5 ? '85%' : star === 4 ? '10%' : '5%'}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-sm hover:bg-slate-900 transition-all shadow-xl shadow-blue-100 flex items-center gap-3"
            >
              <Plus size={20} /> Write A Review
            </button>
          </div>
        </div>

        {/* --- Filter Bar --- */}
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
            User Experiences <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded-md">{reviews.length}</span>
          </h3>
          <button className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">
            <Filter size={16} /> Newest First
          </button>
        </div>

        {/* --- Reviews Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-[35px] border border-slate-100 hover:border-blue-200 transition-all group relative">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <img src={review.image} className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100" alt="" />
                  <div>
                    <h4 className="font-bold text-slate-900 flex items-center gap-1">
                      {review.name}
                      {review.isVerified && <CheckCircle2 size={14} className="text-blue-500" />}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{review.role}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">{review.date}</span>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-200 fill-slate-200"} />
                ))}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-8 min-h-[60px]">"{review.text}"</p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <button 
                  onClick={() => handleLike(review.id)}
                  className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors active:scale-95"
                >
                  <ThumbsUp size={14} className={review.likes > 0 ? "fill-blue-100 text-blue-600" : ""} /> 
                  Helpful ({review.likes})
                </button>
                <Quote size={24} className="text-slate-100 group-hover:text-blue-50 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- REVIEW MODAL WITH STAR SELECTOR --- */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl p-10 relative animate-in fade-in zoom-in duration-200">
             
             <button onClick={() => setIsFormOpen(false)} className="absolute top-8 right-8 text-slate-400 hover:text-red-500 transition-colors">
                <X size={24} />
             </button>

             <h3 className="text-2xl font-black mb-6 text-slate-900">Share Your Experience</h3>
             
             <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* INTERACTIVE STAR SELECTOR */}
                <div className="bg-slate-50 p-6 rounded-[25px] flex flex-col items-center">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Your Rating</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        className="transition-transform active:scale-90"
                        onMouseEnter={() => setHoverRating(num)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setNewReview({ ...newReview, rating: num })}
                      >
                        <Star 
                          size={32} 
                          className={`transition-colors duration-200 ${
                            num <= (hoverRating || newReview.rating) 
                            ? "fill-yellow-400 text-yellow-400" 
                            : "text-slate-200 fill-slate-200"
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <input required placeholder="Your Name" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-blue-600/20 text-sm font-medium" onChange={(e) => setNewReview({...newReview, name: e.target.value})} />
                <input required placeholder="Car Model (e.g. Toyota Corolla)" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-blue-600/20 text-sm font-medium" onChange={(e) => setNewReview({...newReview, role: e.target.value})} />
                <textarea required rows="4" placeholder="Describe your experience..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none outline-none focus:ring-2 focus:ring-blue-600/20 text-sm font-medium resize-none" onChange={(e) => setNewReview({...newReview, text: e.target.value})}></textarea>

                <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black shadow-lg shadow-blue-200 hover:bg-slate-900 transition-all flex items-center justify-center gap-2">
                  Submit Review <Send size={18} />
                </button>
             </form>
           </div>
        </div>
      )}
    </section>
  );
};

export default Reviews;