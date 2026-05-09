import { motion } from 'motion/react';
import { Beaker, Scroll, Heart, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 space-y-8 text-center md:text-left"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary leading-tight">
              Nurturing Life,<br />Guided by Expertise.
            </h1>
            <p className="text-xl text-on-surface-variant font-serif leading-relaxed max-w-xl">
              At Abhyuday Clinic, we blend advanced medical science with the timeless wisdom of Garbhsanskar. Our team of dedicated professionals is here to support your holistic journey into parenthood with compassion and clinical excellence.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa3RaJkjWgB55_B79ypHDXClaxPrwJ7Hsbdf7ak_o4Ydxmr68_LP29kTc83nBuzio7QeaS4FQNSw5UqauEm1ZRLUp26SkbAo4g22ncG26YLI7BLsIaKhiQ-BUjHyu0lWeM7rTmdZvlBAHN4qKnujMjIzR_h4pGgZpZOJQP-EsVMviTiYhXmi2GELRNSCRf6rgKHHs-saypgW18oa19cya5Y5XDNIYiCGVHmLnQEg-ONzZ4Ka8CkGY3OSBxp9wtfwxFfuFOb9rhBO4" 
              alt="Professional Consultation" 
              className="w-full rounded-2xl shadow-xl aspect-video object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Meet Our Expert */}
      <section className="bg-surface-container-low py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-heading font-bold text-primary">Meet Our Expert</h2>
            <p className="text-lg text-on-surface-variant font-serif max-w-2xl mx-auto italic">
              Committed to your physical, emotional, and spiritual well-being during your most important milestones.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2rem] p-8 md:p-16 border border-outline-variant flex flex-col md:flex-row gap-12 items-center ambient-shadow relative overflow-hidden group"
            >
              {/* Decorative background circle */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/5 rounded-full -mr-20 -mt-20 blur-3xl transition-transform group-hover:scale-110" />
              
              <div className="relative z-10 w-48 h-48 md:w-80 md:h-80 shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida/ADBb0ujqwfrvoHQ03fEp-3cjPZDAZyNKKaRq4P0DI6xdSVNIFmM-ZUqgPbR0sl4Y0fnCAG2I71hHNJobZ35sg8bKwUuSwmTN0AH2ne8dEB6wtECJwbALUoTIDm23SR-Isi_6wrFxYLT4FvTu7HhoKDyCmtnmPUGG2OOmJR6yJGXiAJk7kxHYqQs02FuXPqEwKOSop9XJlEVB2CjfopExspEqE5PvcfDA7ERQLXJUm0I0NnWAQnHeClDPqxgXLw" 
                  alt="Dr. Nirali Sorathiya" 
                  className="w-full h-full rounded-full object-cover border-8 border-surface-container shadow-inner"
                />
              </div>

              <div className="relative z-10 space-y-6 flex-1">
                <div>
                  <h3 className="text-3xl font-heading font-bold text-primary mb-2">Dr. Nirali Sorathiya</h3>
                  <p className="text-lg font-heading font-semibold text-secondary flex items-center gap-2 italic">
                    Founder & Chief Medical Officer | Consultant Physician
                  </p>
                </div>

                <p className="text-lg text-on-surface-variant font-serif leading-relaxed">
                  With a visionary approach to holistic maternal care, Dr. Nirali Sorathiya seamlessly blends the ancient wisdom of Ayurveda with modern Allopathic practices (Integrated Medicine). As a pioneering leader in Garbhsanskar, she ensures that every mother and child receives balanced, deeply nurturing, and scientifically grounded support throughout their journey to parenthood.
                </p>

                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 bg-primary/5 rounded-full flex items-center gap-2 text-primary font-heading text-sm font-bold">
                    <Sparkles className="w-4 h-4" /> Ayurveda & Allopathy
                  </div>
                  <div className="px-4 py-2 bg-secondary/5 rounded-full flex items-center gap-2 text-secondary font-heading text-sm font-bold">
                    <Heart className="w-4 h-4" /> Garbhsanskar Leadership
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Holistic Philosophy */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-primary mb-4">Our Holistic Philosophy</h2>
            <div className="w-24 h-1 bg-secondary inline-block rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-secondary-container flex items-center justify-center rounded-full mx-auto mb-4 transition-transform group-hover:scale-110">
                <Beaker className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary">Clinical Precision</h3>
              <p className="text-on-surface-variant font-serif leading-relaxed">
                We utilize state-of-the-art medical technology and evidence-based practices to ensure the highest level of safety and care for both mother and child.
              </p>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-tertiary-container flex items-center justify-center rounded-full mx-auto mb-4 transition-transform group-hover:scale-110">
                <Scroll className="w-8 h-8 text-tertiary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary">Vedic Wisdom</h3>
              <p className="text-on-surface-variant font-serif leading-relaxed">
                Through Garbhsanskar, we weave ancient traditions into modern pregnancy, fostering cognitive and emotional development in the womb.
              </p>
            </div>

            <div className="text-center space-y-6 group">
              <div className="w-20 h-20 bg-primary-container flex items-center justify-center rounded-full mx-auto mb-4 transition-transform group-hover:scale-110">
                <Heart className="w-8 h-8 text-on-primary-container" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary">Compassionate Care</h3>
              <p className="text-on-surface-variant font-serif leading-relaxed">
                Every patient is treated as family. We prioritize creating a safe, nurturing, and emotionally supportive environment throughout your journey.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
