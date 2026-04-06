import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background">
    {/* Curved separator */}
    <div className="relative -mt-px">
      <svg viewBox="0 0 1440 80" className="w-full text-foreground" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,80 C360,0 720,60 1440,20 L1440,80 Z" />
      </svg>
    </div>

    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-2xl font-bold mb-2">
            <span className="text-primary">HONGKONG</span>{" "}
            <span className="italic text-secondary">Inn</span>
          </h3>
          <p className="text-background/60 text-sm leading-relaxed mt-4">
            Bold Design. Refined Stay.<br />
            Premium Comfort in the Heart of Singkawang.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-background/40 hover:text-primary transition-colors"><Facebook size={20} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-background/40 hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-background/40 hover:text-primary transition-colors"><Youtube size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-6">Explore</h4>
          <nav className="flex flex-col gap-3">
            {[
              { label: "About", path: "/about" },
              { label: "Rooms", path: "/rooms" },
              { label: "Gallery & Experience", path: "/gallery" },
              { label: "Location", path: "/location" },
              { label: "Book Now", path: "/book" },
            ].map((l) => (
              <Link key={l.path} to={l.path} className="text-background/60 hover:text-primary transition-colors text-sm">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-6">Contact</h4>
          <div className="flex flex-col gap-4 text-sm text-background/60">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
              <span>Singkawang City Center,<br />West Kalimantan, Indonesia</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-primary" />
              <span>+62 812 XXXX XXXX</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-primary" />
              <span>info@hongkonginn.com</span>
            </div>
          </div>
        </div>

        {/* Map */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-6">Find Us</h4>
          <div className="rounded-lg overflow-hidden h-40">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.5!2d108.9875!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3155e3e7d3b49ccf%3A0x3030bfbcaf770b0!2sSingkawang!5e0!3m2!1sen!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.3) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              title="Hongkong Inn location"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-background/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-background/40 text-xs">© 2026 Hongkong Inn. All rights reserved.</p>
        <p className="text-background/40 text-xs">24-hour front desk • Free parking • Free WiFi</p>
      </div>
    </div>
  </footer>
);

export default Footer;
