import { motion } from 'motion/react';
import { Button } from '@/src/components/ui/Button';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function BookAppointment() {
  return (
    <div className="pt-20 bg-surface-container-low">
      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-heading font-bold text-primary underline decoration-secondary/30 decoration-8 underline-offset-8">Book Your Journey</h1>
          <p className="text-lg text-on-surface-variant font-serif max-w-2xl mx-auto">
            Schedule a medical consultation or inquire about our holistic Garbhsanskar program. We are here to support your maternal care journey with expertise and warmth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-[2rem] p-8 md:p-12 ambient-shadow border border-outline-variant"
          >
            <h2 className="text-3xl font-heading font-bold text-primary mb-8">Appointment Request</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">First Name</label>
                  <input type="text" placeholder="e.g. Priya" className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">Last Name</label>
                  <input type="text" placeholder="e.g. Sharma" className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">Email Address</label>
                  <input type="email" placeholder="priya@example.com" className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">Service Type</label>
                <select className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest appearance-none">
                  <option>Medical Consultation</option>
                  <option>Garbhsanskar Program</option>
                  <option>Postnatal Care</option>
                  <option>Nutritional Guidance</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">Preferred Date (Optional)</label>
                <input type="date" className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-heading font-bold text-on-surface-variant ml-1 uppercase tracking-wider">Message or Special Requirements</label>
                <textarea rows={4} placeholder="How can we help you prepare?" className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:border-primary focus:ring-0 outline-none transition-all font-serif bg-surface-container-lowest"></textarea>
              </div>

              <Button className="w-full md:w-auto h-14 px-12 group">
                Submit Request <Send className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </motion.div>

          {/* Info Side */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-secondary-container/50 p-8 rounded-[2rem] border border-secondary-container space-y-8"
            >
              <h2 className="text-2xl font-heading font-bold text-secondary">Contact Information</h2>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-on-secondary-container">Clinic Address</h4>
                  <p className="font-serif text-secondary/80 text-sm leading-relaxed mt-1">
                    GF-12, Mayur 44, Near Samanvay Westfields Flats, behind Nilamber Palms, TP-2, Bhayli, Vadodara, Gujarat 391410.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-on-secondary-container">Phone</h4>
                  <p className="font-serif text-secondary/80 text-sm mt-1">091063 64643</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-on-secondary-container">Email</h4>
                  <p className="font-serif text-secondary/80 text-sm mt-1">care@abhyudayclinic.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-on-secondary-container">Operating Hours</h4>
                  <p className="font-serif text-secondary/80 text-sm mt-1">
                    Mon - Sat: 9:30 AM - 1:00 PM, 5:00 PM - 8:00 PM<br />
                    Sun: 10:00 AM - 1:00 PM
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="rounded-[2rem] overflow-hidden bg-surface shadow-lg border border-outline-variant aspect-square bg-[url('https://images.unsplash.com/photo-1524660988542-c440de9c0fde?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center">
              <div className="w-full h-full bg-primary/20 backdrop-blur-[2px] flex items-center justify-center">
                 <div className="bg-white/90 p-4 rounded-xl shadow-xl animate-bounce">
                    <MapPin className="w-8 h-8 text-primary" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
