import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const roomTypes = ["Standard Twin", "Deluxe Single", "Deluxe Twin", "Superior Single", "Superior Twin", "Family Room"];

const BookNow = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", checkin: "", checkout: "", guests: "1", roomType: roomTypes[0], message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText = `Hi, I'd like to book at Hongkong Inn.%0AName: ${form.name}%0ACheck-in: ${form.checkin}%0ACheck-out: ${form.checkout}%0AGuests: ${form.guests}%0ARoom: ${form.roomType}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/6281200000000?text=${waText}`, "_blank");
  };

  return (
    <Layout>
      <section className="relative h-[50vh] overflow-hidden bg-foreground flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-foreground/90" />
        <div className="relative z-10 text-center px-6">
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-4">Reservations</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-background">Book Your Stay</h1>
          <p className="text-background/60 mt-4">Reserve your room at Singkawang's most distinctive hotel</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <h2 className="font-heading text-2xl font-bold mb-8">Reservation Details</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Full Name</label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="you@email.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Check-in</label>
                      <input type="date" required value={form.checkin} onChange={(e) => setForm({ ...form, checkin: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Check-out</label>
                      <input type="date" required value={form.checkout} onChange={(e) => setForm({ ...form, checkout: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Guests</label>
                      <select value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                        {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Room Type</label>
                      <select value={form.roomType} onChange={(e) => setForm({ ...form, roomType: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                        {roomTypes.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Special Requests</label>
                    <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none" placeholder="Any special requests..." />
                  </div>
                  <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium tracking-wider uppercase text-sm hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20">
                    Request Booking via WhatsApp
                  </button>
                </form>
              </AnimatedSection>
            </div>

            {/* Contact sidebar */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={200}>
                <div className="bg-card p-8 rounded-2xl border border-border/50 space-y-8">
                  <h3 className="font-heading text-xl font-bold">Contact Us Directly</h3>
                  <div className="space-y-6">
                    <a href="https://wa.me/6281200000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-secondary/10 hover:bg-secondary/20 transition-colors group">
                      <div className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                        <MessageCircle size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">WhatsApp</p>
                        <p className="text-muted-foreground text-xs">+62 812 XXXX XXXX</p>
                      </div>
                    </a>
                    <a href="tel:+6281200000000" className="flex items-center gap-4 p-4 rounded-xl hover:bg-accent transition-colors">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Phone</p>
                        <p className="text-muted-foreground text-xs">+62 812 XXXX XXXX</p>
                      </div>
                    </a>
                    <a href="mailto:info@hongkonginn.com" className="flex items-center gap-4 p-4 rounded-xl hover:bg-accent transition-colors">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Email</p>
                        <p className="text-muted-foreground text-xs">info@hongkonginn.com</p>
                      </div>
                    </a>
                    <div className="flex items-start gap-4 p-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Address</p>
                        <p className="text-muted-foreground text-xs">Singkawang City Center,<br />West Kalimantan, Indonesia</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Front Desk</p>
                        <p className="text-muted-foreground text-xs">Open 24 hours, 7 days a week</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini map */}
                <div className="mt-6 rounded-2xl overflow-hidden h-48 border border-border/50">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.5!2d108.9875!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3155e3e7d3b49ccf%3A0x3030bfbcaf770b0!2sSingkawang!5e0!3m2!1sen!2sid!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Hongkong Inn"
                  />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BookNow;
