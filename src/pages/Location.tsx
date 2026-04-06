import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { MapPin, Clock, Car, Plane, ShoppingBag, Utensils } from "lucide-react";
import beach from "@/assets/beach.jpg";
import city from "@/assets/city.jpg";

const attractions = [
  { icon: <MapPin size={20} />, name: "Singkawang Cultural Center", distance: "~3 min by car" },
  { icon: <ShoppingBag size={20} />, name: "Singkawang Grand Mall", distance: "~8 min by car" },
  { icon: <Utensils size={20} />, name: "Pasar Hongkong (Food Market)", distance: "Walking distance" },
  { icon: <MapPin size={20} />, name: "Pasir Panjang Beach", distance: "~30 min by car" },
  { icon: <MapPin size={20} />, name: "Kura-Kura Beach", distance: "~30 min by car" },
  { icon: <MapPin size={20} />, name: "Sinka Island Park", distance: "11.4 km" },
  { icon: <Plane size={20} />, name: "Supadio International Airport", distance: "~3.5 hours by car" },
  { icon: <ShoppingBag size={20} />, name: "Nearby ATMs & Minimarkets", distance: "Walking distance" },
];

const Location = () => (
  <Layout>
    <section className="relative h-[50vh] overflow-hidden bg-foreground flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/15 to-foreground/90" />
      <div className="relative z-10 text-center px-6">
        <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-4">Find Us</p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-background">Location</h1>
        <p className="text-background/60 mt-4">Singkawang City Center, West Kalimantan</p>
      </div>
    </section>

    {/* Map */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection>
          <div className="rounded-2xl overflow-hidden h-96 shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.5!2d108.9875!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3155e3e7d3b49ccf%3A0x3030bfbcaf770b0!2sSingkawang!5e0!3m2!1sen!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Hongkong Inn on Google Maps"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Nearby */}
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Explore the Area</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Nearby Attractions & Distances</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {attractions.map((a, i) => (
            <AnimatedSection key={i} delay={i * 80}>
              <div className="flex items-center gap-4 p-6 rounded-xl bg-background border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  {a.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{a.name}</h3>
                  <p className="text-muted-foreground text-sm">{a.distance}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Transport */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Getting Here</p>
            <h2 className="font-heading text-3xl font-bold mb-6">Travel Convenience</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <div className="flex items-start gap-3">
                <Car size={20} className="text-primary mt-1 shrink-0" />
                <p>Free parking is available on-site for guests arriving by private vehicle.</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-primary mt-1 shrink-0" />
                <p>Our 24-hour front desk can assist with local transport arrangements and directions.</p>
              </div>
              <div className="flex items-start gap-3">
                <Plane size={20} className="text-primary mt-1 shrink-0" />
                <p>Supadio International Airport is approximately 3.5 hours by car. We can help arrange airport transfers upon request.</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-2 gap-4">
              <img src={beach} alt="Beach nearby" loading="lazy" className="rounded-2xl h-48 w-full object-cover" />
              <img src={city} alt="Singkawang city" loading="lazy" className="rounded-2xl h-48 w-full object-cover" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  </Layout>
);

export default Location;
