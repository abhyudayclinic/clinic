import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest border-t border-outline-variant pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ujDmVfrs3ZteBZCSlQvkF0Q3dCUpNQLAWCTiZ6acgfJCgsRYPansQdFNpcuZEH8VB44-kUpo2Af5A1XhHtWzZB0pD2JYNXq4cZVLWL0U-xzdcuRwcrAd2xhJwoNTMakAl816hZFh9BC3TEKMT_hzXWoL-grae2NnDPymkw31_iwCepRgQHq1bPzshX8ddlf_Q_vXBnd5DRnO5dnq4R-oT3IJjMmgoCRdPk24Avn4LwuRGH4KC0fMOmQU1CzrkQaxjlQHtJGPcF_bQ" 
                alt="Logo" 
                className="h-10 w-auto"
              />
              <span className="font-heading font-bold text-2xl text-primary uppercase">Abhyuday Clinic</span>
            </div>
            <p className="text-on-surface-variant font-serif max-w-xs">
              Holistic care blending modern science with ancient prenatal wisdom.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-heading font-medium text-on-surface-variant">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
            <Link to="/disclaimer" className="hover:text-primary transition-colors">Medical Disclaimer</Link>
          </div>
        </div>

        <div className="border-t border-outline-variant/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-on-surface-variant/60 font-serif">
            © {new Date().getFullYear()} ABHYUDAY CLINIC. Holistic Care for Mother & Child.
          </p>
        </div>
      </div>
    </footer>
  );
}
