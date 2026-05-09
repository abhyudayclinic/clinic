import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0ujDmVfrs3ZteBZCSlQvkF0Q3dCUpNQLAWCTiZ6acgfJCgsRYPansQdFNpcuZEH8VB44-kUpo2Af5A1XhHtWzZB0pD2JYNXq4cZVLWL0U-xzdcuRwcrAd2xhJwoNTMakAl816hZFh9BC3TEKMT_hzXWoL-grae2NnDPymkw31_iwCepRgQHq1bPzshX8ddlf_Q_vXBnd5DRnO5dnq4R-oT3IJjMmgoCRdPk24Avn4LwuRGH4KC0fMOmQU1CzrkQaxjlQHtJGPcF_bQ" 
            alt="Abhyuday Clinic Logo" 
            className="h-10 w-auto"
          />
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl text-primary leading-tight tracking-tight">ABHYUDAY CLINIC</span>
            <span className="font-heading text-[10px] text-secondary font-semibold tracking-[0.2em] uppercase leading-none">Holistic Maternal Care</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/garbhsanskar">Garbhsanskar</NavLink>
          <NavLink to="/about">About Us</NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/book">
            <Button variant="primary">Book Appointment</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link 
      to={to} 
      className="font-heading text-sm font-medium text-on-surface-variant hover:text-primary transition-colors relative group py-2"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
    </Link>
  );
}
