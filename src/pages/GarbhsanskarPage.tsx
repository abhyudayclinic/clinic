import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Flower2 as Lotus, Leaf, Activity, Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

export default function Garbhsanskar() {
  return (
    <div className="pt-20">
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
             <div className="inline-flex items-center gap-2 bg-tertiary-container/10 px-4 py-1.5 rounded-full border border-tertiary-container/20">
              <Sparkles className="w-4 h-4 text-tertiary" />
              <span className="text-tertiary font-heading text-[12px] font-bold uppercase tracking-wider">Nurturing from Within</span>
            </div>
            
            <h1 className="text-6xl font-heading font-bold text-primary leading-tight">
              The Sacred Journey of <span className="text-tertiary">Garbhsanskar</span>
            </h1>
            
            <p className="text-xl text-on-surface-variant font-serif leading-relaxed max-w-xl">
              Experience holistic prenatal coaching that bridges ancient wisdom with modern medical science. Prepare your mind, body, and spirit to welcome your child into a sanctuary of peace.
            </p>

            <div className="flex gap-4">
              <Button variant="primary" className="bg-tertiary hover:opacity-90 border-none">Enroll in Program</Button>
              <Button variant="outline">Download Syllabus</Button>
            </div>
          </div>

          <div className="flex-1">
            <div className="relative p-4">
               <div className="absolute inset-0 bg-tertiary/5 rounded-[3rem] rotate-3" />
               <img 
                src="https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2670&auto=format&fit=crop" 
                alt="Garbhsanskar Session" 
                className="w-full rounded-[2.5rem] relative z-10 ambient-shadow"
               />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container py-32 overflow-hidden">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-1 space-y-4">
                <h2 className="text-3xl font-heading font-bold text-primary underline decoration-tertiary/30 decoration-4 underline-offset-4">Program Pillars</h2>
                <p className="font-serif text-on-surface-variant italic">Rooted in tradition, validated by science.</p>
              </div>
              
              <PillarCard 
                icon={<Lotus className="w-6 h-6" />}
                title="Prenatal Yoga"
                desc="Gentle movements to ease physical discomfort and prepare for childbirth."
              />
               <PillarCard 
                icon={<Activity className="w-6 h-6" />}
                title="Mantra Meditation"
                desc="Positive audio-sensory experiences for healthy fetal brain development."
              />
               <PillarCard 
                icon={<Leaf className="w-6 h-6" />}
                title="Sattvic Diet"
                desc="Nutritional guidance focusing on purity and vitality for the mother."
              />
           </div>
        </div>
      </section>
    </div>
  );
}

function PillarCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-outline-variant/30 ambient-shadow transition-all hover:bg-tertiary/5 group">
      <div className="text-tertiary mb-6">{icon}</div>
      <h3 className="text-xl font-heading font-bold text-primary mb-2">{title}</h3>
      <p className="text-on-surface-variant font-serif text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
