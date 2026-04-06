import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import hotelFacade from "@/assets/hotel-facade.jpg";
import lobby from "@/assets/lobby.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import beach from "@/assets/beach.jpg";
import city from "@/assets/city.jpg";
import { MapPin, Clock, Shield, Heart, Users, Coffee } from "lucide-react";

const sections = [
  {
    icon: <Heart size={24} />,
    title: "Our Story",
    text: "Hongkong Inn was born from a vision to create something truly different in Singkawang — a hotel that celebrates bold architecture, natural beauty, and genuine Indonesian hospitality. Our distinctive facade, with its flowing curves and lush vertical gardens, reflects our belief that great design enhances every stay.",
  },
  {
    icon: <Shield size={24} />,
    title: "Urban Comfort with Distinctive Design",
    text: "Every detail of Hongkong Inn has been thoughtfully crafted. From the dramatic curved entrance to the carefully appointed rooms, our hotel blends modern luxury with organic warmth. Glass, steel, greenery, and bold red accents create an atmosphere that is both invigorating and serene.",
  },
  {
    icon: <Coffee size={24} />,
    title: "Premium Hospitality",
    text: "Comfortable rooms are equipped with air conditioning, flat-screen TV, tea and coffee-making facilities, a work desk, and complimentary mineral water. Private bathrooms come with a shower and toiletries. Selected rooms include a mini refrigerator, and we offer family room options.",
  },
  {
    icon: <MapPin size={24} />,
    title: "Strategic Location",
    text: "Located in the center of Singkawang, Hongkong Inn is just a 3-minute drive from Singkawang Cultural Center and an 8-minute drive from Singkawang Grand Mall. Local food stalls and Indonesian restaurants are within walking distance, and nearby Pasar Hongkong offers even more dining choices.",
  },
  {
    icon: <Clock size={24} />,
    title: "Guest Convenience",
    text: "Our friendly staff at the 24-hour front desk are always ready to assist. Free parking is available for guests with private vehicles. ATMs and minimarkets are located nearby, ensuring you have everything you need during your stay.",
  },
  {
    icon: <Users size={24} />,
    title: "Nearby Attractions",
    text: "Pasir Panjang Beach and Kura-Kura Beach are about 30 minutes away by car. Sinka Island Park is 11.4 km from the hotel. For those traveling by air, Supadio International Airport can be reached in around 3.5 hours by car.",
  },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[60vh] overflow-hidden">
      <img src={hotelFacade} alt="Hongkong Inn" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 to-foreground/80" />
      <div className="relative z-10 flex items-center justify-center h-full text-center px-6">
        <div>
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-4">Our Story</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-background">About Hongkong Inn</h1>
          <p className="text-background/70 mt-4 max-w-xl mx-auto italic font-heading text-lg">Architectural Elegance, Natural Warmth</p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" className="w-full text-background" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,80 C480,20 960,60 1440,30 L1440,80 Z" />
        </svg>
      </div>
    </section>

    {/* Intro */}
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <AnimatedSection className="text-center">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Hongkong Inn offers accommodation in the center of Singkawang, just a 3-minute drive from Singkawang Cultural Center. The hotel features a shared lounge and free WiFi throughout the property, providing a comfortable and connected stay for every guest.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Sections */}
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="space-y-24">
          {sections.map((s, i) => (
            <AnimatedSection key={i} delay={100}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-6">
                    {s.icon}
                  </div>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">{s.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{s.text}</p>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={[lobby, hotelFacade, roomDeluxe, city, lobby, beach][i]}
                    alt={s.title}
                    loading="lazy"
                    width={1280}
                    height={832}
                    className="rounded-2xl shadow-xl w-full h-72 lg:h-80 object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
