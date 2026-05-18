import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Dr. Sarah Chen",
      role: "Security Director @ SecureNet",
      text: "Mohammad's attention to detail during the infrastructure audit was exceptional. He identified critical bottlenecks that our senior team had overlooked.",
      stars: 5
    },
    {
      name: "James Wilson",
      role: "CTO @ InnovateAI",
      text: "The threat detection model Farhan developed is both robust and efficient. His ability to translate complex security concepts into functional code is rare.",
      stars: 5
    },
    {
      name: "Amanda Righetti",
      role: "Founder @ CyberCore",
      text: "Working with Farhan on our web authentication protocol was a game changer. His knowledge of modern crypto standards is impressive for a student.",
      stars: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-black/40 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <div className="inline-block px-4 py-1 rounded-sm bg-white/5 border-l-2 border-cyan-blue font-mono text-[10px] tracking-widest text-white/60 mb-4 uppercase">
            05_VALIDATION_STREAMS
          </div>
          <h2 className="font-orbitron font-bold text-4xl text-center uppercase tracking-tight">
            TRUSTED <span className="text-cyan-blue">ECHOES</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-10 border-white/5 bg-gradient-to-br from-white/5 to-transparent relative group"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 group-hover:text-cyan-blue/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-cyan-blue text-cyan-blue" />
                ))}
              </div>

              <p className="text-white/70 italic font-space leading-relaxed mb-8 relative z-10 text-lg">
                "{review.text}"
              </p>

              <div>
                <h4 className="font-orbitron font-bold text-white group-hover:text-cyan-blue transition-colors">
                  {review.name}
                </h4>
                <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                  {review.role}
                </p>
              </div>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 h-[2px] bg-cyan-blue w-0 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
