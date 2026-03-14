import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "Freelance Designer",
    content: "This blueprint completely shifted my perspective. I stopped trading hours for dollars and finally broke through my earning ceiling. Best $7 I've ever spent.",
  },
  {
    name: "Michael Chen",
    role: "Software Engineer",
    content: "The Law of Capital section alone is worth 100x the price. It gave me the exact framework I needed to acquire high-income skills without burning out.",
  },
  {
    name: "David Rodriguez",
    role: "Agency Owner",
    content: "I was stuck in the 'Comfort Zone Plateau' for years. This guide provided the clarity and velocity I needed to scale my business to the top 20%.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Don't Just Take Our Word For It
          </h2>
          <p className="text-lg text-slate-600">
            Join 12,400+ others who have shattered their earning ceilings.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-8 rounded-custom shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-8 leading-relaxed">"{review.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brandBlue/10 flex items-center justify-center text-brandBlue font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{review.name}</p>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
