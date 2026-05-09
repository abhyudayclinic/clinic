import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Activity, Sprout, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Link } from 'react-router';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-surface to-surface-container-low" />
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-secondary-container/30 px-4 py-1.5 rounded-full border border-secondary-container">
              <Sprout className="w-4 h-4 text-secondary" />
              <span className="text-secondary font-heading text-[12px] font-bold uppercase tracking-wider">Nurturing Life, Holistically</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-primary leading-[1.1] tracking-tight">
              Where Medical Expertise Meets <span className="italic font-serif font-semibold text-secondary">Warmth.</span>
            </h1>
            
            <p className="text-xl text-on-surface-variant max-w-xl font-serif">
              At Abhyuday Clinic, we blend modern clinical precision with traditional nurturing practices. Experience comprehensive maternal care designed to bring peace, safety, and joy to your journey.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="primary">Explore Medical Services</Button>
              <Button variant="outline">Discover Garbhsanskar</Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden group ambient-shadow">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa3RaJkjWgB55_B79ypHDXClaxPrwJ7Hsbdf7ak_o4Ydxmr68_LP29kTc83nBuzio7QeaS4FQNSw5UqauEm1ZRLUp26SkbAo4g22ncG26YLI7BLsIaKhiQ-BUjHyu0lWeM7rTmdZvlBAHN4qKnujMjIzR_h4pGgZpZOJQP-EsVMviTiYhXmi2GELRNSCRf6rgKHHs-saypgW18oa19cya5Y5XDNIYiCGVHmLnQEg-ONzZ4Ka8CkGY3OSBxp9wtfwxFfuFOb9rhBO4" 
                alt="Clinic Care" 
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-tertiary/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-primary mb-6">Our Approach</h2>
            <p className="text-lg text-on-surface-variant font-serif">
              A unified path combining state-of-the-art medicine with ancient wisdom for total well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {/* Advanced Medical Care */}
            <ApproachCard 
              icon={<Activity className="w-5 h-5" />}
              title="Advanced Medical Care"
              testimonial="The prenatal yoga and Garbhsanskar sessions at Abhyuday were life-changing. I felt so much more connected to my baby."
              color="surface-container-low"
            />
            {/* Garbhsanskar */}
            <div className="lg:row-span-2">
              <ApproachCard 
                icon={<Sprout className="w-5 h-5" />}
                title="Garbhsanskar"
                testimonial="Dr. Sharma's approach combining modern medicine with Ayurvedic wisdom gave me immense confidence during my high-risk pregnancy."
                color="secondary-container/50"
                fullHeight
              />
            </div>
            {/* Holistic Nutrition */}
            <ApproachCard 
              icon={<Heart className="w-5 h-5" />}
              title="Holistic Nutrition"
              testimonial="Excellent postnatal care. The personalized nutrition plan helped me recover so much faster."
              color="surface-container"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl p-8 border border-outline-variant flex flex-col md:flex-row gap-8 items-center ambient-shadow-hover transition-all group">
                <img 
                  src="https://images.unsplash.com/photo-1629197520635-16570f074495?q=80&w=2670&auto=format&fit=crop" 
                  alt="Clinic Interior" 
                  className="w-full md:w-1/2 aspect-video object-cover rounded-lg"
                />
                <div className="space-y-4">
                  <h3 className="text-2xl font-heading font-bold text-primary">A Healing Environment</h3>
                  <p className="text-on-surface-variant font-serif">
                    Designed to feel like an extension of your home, reducing anxiety and promoting a calm state of mind during every visit.
                  </p>
                  <Button variant="ghost">Take a Tour <ArrowRight className="w-4 h-4 ml-1" /></Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-surface-container-low border-y border-outline-variant/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Heart className="w-4 h-4" />
                <span className="font-heading text-xs font-bold uppercase tracking-widest">Testimonials</span>
              </div>
              <h2 className="text-4xl font-heading font-bold text-primary">Mother's Voice</h2>
            </div>
            <div className="flex gap-4">
              <button className="p-3 rounded-full border border-outline hover:bg-surface-container-high transition-colors"><ChevronLeft className="w-5 h-5" /></button>
              <button className="p-3 rounded-full border border-outline hover:bg-surface-container-high transition-colors"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Sneha Patel"
              role="First-time Mother"
              quote="The prenatal yoga and Garbhsanskar sessions at Abhyuday were life-changing. I felt so much more connected to my baby."
            />
            <TestimonialCard 
              name="Meera Sharma"
              role="Mother of two"
              active
              quote="Dr. Sharma's approach combining modern medicine with Ayurvedic wisdom gave me immense confidence during my high-risk pregnancy."
            />
            <TestimonialCard 
              name="Riya Desai"
              role="Postpartum Care"
              quote="Excellent postnatal care. The personalized nutrition plan helped me recover so much faster."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ApproachCard({ icon, title, testimonial, color, fullHeight }: { icon: React.ReactNode, title: string, testimonial: string, color: string, fullHeight?: boolean }) {
  return (
    <div className={`p-8 rounded-xl border border-outline-variant transition-all hover:border-primary/20 ambient-shadow-hover group flex flex-col h-full bg-${color}`}>
      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-primary mb-6 shadow-sm">
        {icon}
      </div>
      <h3 className="text-2xl font-heading font-bold text-primary mb-4">{title}</h3>
      <p className="font-serif italic text-on-surface-variant flex-grow leading-relaxed">
        "{testimonial}"
      </p>
      <Link to="/services" className="inline-flex items-center gap-2 text-sm font-heading font-bold text-primary mt-8 hover:gap-3 transition-all">
        Learn More <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function TestimonialCard({ name, role, quote, active }: { name: string, role: string, quote: string, active?: boolean }) {
  return (
    <div className={`p-8 rounded-xl bg-white border ${active ? 'border-primary' : 'border-outline-variant'} ambient-shadow transition-transform hover:-translate-y-1`}>
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
        ))}
      </div>
      <p className="font-serif italic text-on-surface leading-relaxed mb-8">
        "{quote}"
      </p>
      <div className="flex items-center gap-4 pt-6 border-t border-outline-variant/30">
        <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-heading font-bold text-lg">
          {name[0]}
        </div>
        <div>
          <h4 className="font-heading font-bold text-primary leading-tight">{name}</h4>
          <p className="text-xs font-heading font-medium text-on-surface-variant uppercase tracking-wider">{role}</p>
        </div>
      </div>
    </div>
  );
}
