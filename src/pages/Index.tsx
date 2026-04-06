import { Link } from "react-router-dom";
import { ArrowRight, Wifi, Car, Clock, MapPin, Star, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import HeroParticles from "@/components/HeroParticles";
import hotelFacade from "@/assets/hotel-facade.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomSuperior from "@/assets/room-superior.jpg";
import roomFamily from "@/assets/room-family.jpg";
import lobby from "@/assets/lobby.jpg";
import beach from "@/assets/beach.jpg";
import city from "@/assets/city.jpg";

const Index = () => (
  <Layout>
    {/* HERO */}
    <section className="relative h-screen overflow-hidden">
      <img src={hotelFacade} alt="Hongkong Inn facade" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/80" />
      
      {/* Animated curves SVG */}
      <svg className="absolute inset-0 w-full h-full z-[5] pointer-events-none opacity-20" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path d="M-100,400 Q300,200 600,450 T1200,350 T1600,500" fill="none" stroke="hsl(0,72%,38%)" strokeWidth="2" className="animate-glow-pulse" />
        <path d="M-100,500 Q400,300 700,550 T1300,400 T1600,600" fill="none" stroke="hsl(152,55%,28%)" strokeWidth="1.5" className="animate-glow-pulse" style={{ animationDelay: "1s" }} />
        <path d="M-100,600 Q200,400 500,600 T1100,450 T1600,650" fill="none" stroke="hsl(0,0%,100%)" strokeWidth="1" className="animate-glow-pulse" style={{ animationDelay: "2s" }} />
      </svg>

      <HeroParticles />

      {/* Gradient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float pointer-events-none z-[5]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/15 rounded-full blur-[100px] animate-float-slow pointer-events-none z-[5]" />

      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="animate-slide-up">
          <p className="text-secondary font-body text-sm tracking-[0.3em] uppercase mb-4">Singkawang, Indonesia</p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-background mb-2 tracking-tight">
            HONGKONG <em className="text-primary">Inn</em>
          </h1>
          <p className="font-heading text-lg md:text-2xl text-background/80 italic mt-4 max-w-2xl mx-auto">
            Where Bold Architecture Meets Premium Comfort
          </p>
          <p className="text-background/60 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            A distinctive urban stay with elegant rooms, modern comfort, and easy access to Singkawang's culture, dining, and coastal escapes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center">
            <Link to="/book" className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium tracking-wider uppercase text-sm hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/25 hover:scale-105">
              Book Now
            </Link>
            <Link to="/rooms" className="border border-background/30 text-background px-8 py-4 rounded-full font-medium tracking-wider uppercase text-sm hover:bg-background/10 transition-all backdrop-blur-sm">
              Explore Rooms
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 100" className="w-full text-background" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,100 C480,20 960,80 1440,40 L1440,100 Z" />
        </svg>
      </div>
    </section>

    {/* BRAND INTRO */}
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Welcome</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Architectural Elegance,<br />
            <em className="text-secondary">Natural Warmth</em>
          </h2>
          <p className="text-muted-foreground mt-6 leading-relaxed text-lg">
            Hongkong Inn redefines the city-stay experience in Singkawang. Our distinctive facade — a symphony of flowing curves, bold red accents, and lush vertical greenery — sets the tone for an unforgettable stay where modern architecture embraces natural beauty.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {[
            { icon: <Clock size={28} />, title: "24/7 Hospitality", desc: "Our dedicated front desk team is ready around the clock to make your stay seamless." },
            { icon: <Wifi size={28} />, title: "Complimentary WiFi", desc: "Stay connected with high-speed wireless internet throughout the property." },
            { icon: <Car size={28} />, title: "Free Parking", desc: "Convenient on-site parking for guests arriving by private vehicle." },
          ].map((item, i) => (
            <AnimatedSection key={i} delay={i * 200} className="text-center p-8 rounded-2xl bg-card border border-border/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                {item.icon}
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* SIGNATURE ROOMS */}
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Accommodations</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">Signature Rooms</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { img: roomDeluxe, name: "Deluxe Room", desc: "Spacious elegance with premium amenities and city views." },
            { img: roomSuperior, name: "Superior Room", desc: "Enhanced comfort with premium furnishings and refined details." },
            { img: roomFamily, name: "Family Room", desc: "Generous space designed for families seeking premium comfort." },
          ].map((room, i) => (
            <AnimatedSection key={i} delay={i * 200}>
              <div className="group relative overflow-hidden rounded-2xl cursor-pointer">
                <img src={room.img} alt={room.name} loading="lazy" width={1280} height={832} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-xl font-semibold text-background">{room.name}</h3>
                  <p className="text-background/70 text-sm mt-1">{room.desc}</p>
                </div>
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link to="/rooms" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all">
            View All Rooms <ArrowRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </section>

    {/* WHY STAY */}
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Why Hongkong Inn</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">A Distinctive City Stay, Reimagined</h2>
            <div className="space-y-6">
              {[
                "Strategic city-center location near dining, shopping, and cultural sites",
                "Iconic architectural design with flowing curves and vertical gardens",
                "Modern amenities including AC, flat-screen TV, and free WiFi in every room",
                "Friendly 24-hour front desk service and free parking",
                "Easy access to Pasir Panjang Beach, Kura-Kura Beach, and Sinka Island Park",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <ChevronRight size={16} className="text-secondary" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={300} className="relative">
            <img src={lobby} alt="Hongkong Inn lobby" loading="lazy" width={1280} height={832} className="rounded-2xl shadow-2xl" />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
              <p className="font-heading text-3xl font-bold">4.5</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < 4 ? "fill-current" : "opacity-30"} />
                ))}
              </div>
              <p className="text-xs mt-1 opacity-80">Guest Rating</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* FACILITIES */}
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Amenities</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">Hotel Facilities</h2>
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Free WiFi", "Free Parking", "24h Front Desk", "Air Conditioning",
            "Flat-screen TV", "Shared Lounge", "Tea & Coffee Maker", "Work Desk",
          ].map((f, i) => (
            <AnimatedSection key={i} delay={i * 100} className="bg-background p-6 rounded-xl border border-border/50 text-center hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <p className="font-medium text-sm">{f}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* NEARBY ATTRACTIONS */}
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Explore</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">Nearby Attractions</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden group">
              <img src={beach} alt="Beaches near Singkawang" loading="lazy" width={1280} height={832} className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-heading text-2xl font-bold text-background">Coastal Escapes</h3>
                <p className="text-background/70 text-sm mt-1">Pasir Panjang & Kura-Kura Beach — 30 min drive</p>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="relative rounded-2xl overflow-hidden group">
              <img src={city} alt="Singkawang city" loading="lazy" width={1280} height={832} className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-heading text-2xl font-bold text-background">Cultural Singkawang</h3>
                <p className="text-background/70 text-sm mt-1">Markets, temples & local cuisine — walking distance</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* SOCIAL PROOF */}
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Guest Highlights</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold">What Our Guests Say</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Sarah T.", text: "The architecture is breathtaking! Every corner of this hotel is Instagram-worthy. Best hotel experience in Singkawang.", rating: 5 },
            { name: "Budi K.", text: "Perfect location, friendly staff, and the rooms are so comfortable. Will definitely come back with my family.", rating: 5 },
            { name: "Michelle L.", text: "A hidden gem! The design is unique and the proximity to local food stalls and attractions is unbeatable.", rating: 4 },
          ].map((r, i) => (
            <AnimatedSection key={i} delay={i * 200} className="bg-background p-8 rounded-2xl border border-border/50">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} className={`text-primary ${j < r.rating ? "fill-current" : "opacity-20"}`} />
                ))}
              </div>
              <p className="text-muted-foreground italic leading-relaxed mb-6">"{r.text}"</p>
              <p className="font-heading font-semibold text-sm">{r.name}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* INSTAGRAM STRIP */}
    <section className="py-16">
      <AnimatedSection className="text-center mb-10">
        <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-2">@hongkonginn</p>
        <h2 className="font-heading text-2xl font-bold">Follow Our Journey</h2>
      </AnimatedSection>
      <div className="flex overflow-hidden">
        {[hotelFacade, roomDeluxe, lobby, roomSuperior, beach, roomFamily, city].map((img, i) => (
          <div key={i} className="shrink-0 w-1/3 md:w-1/5 lg:w-1/7 aspect-square overflow-hidden group cursor-pointer">
            <img src={img} alt={`Instagram ${i + 1}`} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
          </div>
        ))}
      </div>
    </section>

    {/* MAP PREVIEW */}
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center mb-12">
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Location</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">In the Heart of Singkawang</h2>
        </AnimatedSection>
        <AnimatedSection>
          <div className="rounded-2xl overflow-hidden h-80 shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.5!2d108.9875!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3155e3e7d3b49ccf%3A0x3030bfbcaf770b0!2sSingkawang!5e0!3m2!1sen!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Hongkong Inn location"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* FINAL CTA */}
    <section className="relative py-32 overflow-hidden">
      <img src={hotelFacade} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/70" />
      <div className="relative z-10 text-center px-6">
        <AnimatedSection>
          <p className="text-secondary text-sm tracking-[0.3em] uppercase font-medium mb-4">Your Stay Awaits</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-background mb-6">
            Begin Your <em className="text-primary">Experience</em>
          </h2>
          <p className="text-background/70 max-w-xl mx-auto mb-10">
            Reserve your room at Hongkong Inn and discover Singkawang's most distinctive city stay.
          </p>
          <Link to="/book" className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-medium tracking-wider uppercase text-sm hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/25 hover:scale-105">
            Book Your Stay
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Index;
