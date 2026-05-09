import React from 'react';
import { motion } from 'motion/react';
import { Activity, Beaker, ShieldCheck, Microscope, Heart } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export default function Services() {
  return (
    <div className="pt-20">
       <section className="bg-gradient-to-b from-surface-container-low to-background py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-block px-4 py-1 bg-primary/5 rounded-full border border-primary/20 text-primary font-heading text-xs font-bold uppercase tracking-widest">
                 INTEGRATED CARE
              </div>
              <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary leading-tight">
                Holistic Healing Through Integrated Medicine
              </h1>
              <p className="text-xl font-serif text-on-surface-variant leading-relaxed italic">
                We bridge the gap between ancient wisdom and modern clinical precision. Experience maternal care that combines the gentle, nurturing approach of Ayurveda with the rigorous, diagnostic certainty of Allopathy.
              </p>
              <div className="flex gap-4">
                <Button>Explore Treatments</Button>
                <Button variant="outline">Consult an Expert</Button>
              </div>
            </div>
            <div className="flex-1">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2680&auto=format&fit=crop" 
                alt="Modern Medical Consultation" 
                className="w-full rounded-[2.5rem] shadow-2xl skew-y-1 transform transition-transform hover:skew-y-0 duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl font-heading font-bold text-primary">Our Diagnostic Approach</h2>
            <p className="font-serif text-on-surface-variant text-lg italic">
               A comprehensive view of your health, utilizing both traditional assessments and modern technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceInfoCard 
              icon={<Microscope className="w-10 h-10" />}
              title="Modern Allopathy"
              desc="Utilizing state-of-the-art diagnostic tools, blood work, and ultrasound imaging to ensure clinical safety and precise monitoring of maternal health."
            />
            <ServiceInfoCard 
              icon={<Heart className="w-10 h-10" />}
              title="Traditional Ayurveda"
              desc="Nadi Pariksha (Pulse Diagnosis) and Prakriti analysis to understand your unique constitutional balance and prescribe natural, safe support."
              featured
            />
            <ServiceInfoCard 
              icon={<ShieldCheck className="w-10 h-10" />}
              title="Integrated Synthesis"
              desc="By correlating ancient diagnostic insights with modern medical reports, our expert panel creates a cohesive, unerring picture of your holistic health."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceInfoCard({ icon, title, desc, featured }: { icon: React.ReactNode, title: string, desc: string, featured?: boolean }) {
  return (
    <div className={`p-10 rounded-[2rem] border transition-all duration-500 hover:-translate-y-2 ambient-shadow-hover ${featured ? 'bg-secondary-container border-secondary/20' : 'bg-white border-outline-variant'}`}>
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${featured ? 'bg-white text-secondary' : 'bg-surface-container text-primary'}`}>
        {icon}
      </div>
      <h3 className={`text-2xl font-heading font-bold mb-4 ${featured ? 'text-on-secondary-container' : 'text-primary'}`}>{title}</h3>
      <p className={`font-serif text-lg leading-relaxed ${featured ? 'text-on-secondary-container/80' : 'text-on-surface-variant'}`}>{desc}</p>
    </div>
  );
}
