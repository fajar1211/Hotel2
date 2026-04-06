import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomTwin from "@/assets/room-twin.jpg";
import roomSuperior from "@/assets/room-superior.jpg";
import roomFamily from "@/assets/room-family.jpg";
import { Wifi, Tv, Coffee, Wind, Droplets, Monitor, Refrigerator, Users } from "lucide-react";

const rooms = [
  {
    name: "Standard Twin",
    desc: "A comfortable retreat with two single beds, ideal for friends or colleagues traveling together. Features modern amenities in a clean, well-appointed space.",
    img: roomTwin,
    occupancy: "2 Guests",
    amenities: ["AC", "TV", "WiFi", "Desk", "Shower"],
  },
  {
    name: "Deluxe Single",
    desc: "Elevated comfort with a premium king bed, city views, and refined interiors. Perfect for the discerning solo traveler seeking a luxurious retreat.",
    img: roomDeluxe,
    occupancy: "1–2 Guests",
    amenities: ["AC", "TV", "WiFi", "Desk", "Coffee", "Shower"],
  },
  {
    name: "Deluxe Twin",
    desc: "Spacious twin accommodation with deluxe furnishings, panoramic windows, and premium linens for an elevated shared stay.",
    img: roomTwin,
    occupancy: "2 Guests",
    amenities: ["AC", "TV", "WiFi", "Desk", "Coffee", "Shower"],
  },
  {
    name: "Superior Single",
    desc: "Our finest single room with premium king bed, elegant en-suite bathroom with bathtub, and curated design details throughout.",
    img: roomSuperior,
    occupancy: "1–2 Guests",
    amenities: ["AC", "TV", "WiFi", "Desk", "Coffee", "Shower", "Fridge"],
  },
  {
    name: "Superior Twin",
    desc: "Premium twin room with superior furnishings, mini refrigerator, and enhanced amenities for the most comfortable twin stay.",
    img: roomTwin,
    occupancy: "2 Guests",
    amenities: ["AC", "TV", "WiFi", "Desk", "Coffee", "Shower", "Fridge"],
  },
  {
    name: "Family Room",
    desc: "Generously designed for families, with multiple beds, ample space, and family-friendly amenities for a worry-free stay with loved ones.",
    img: roomFamily,
    occupancy: "3–4 Guests",
    amenities: ["AC", "TV", "WiFi", "Desk", "Coffee", "Shower", "Fridge", "Family"],
  },
];

const amenityIcons: Record<string, JSX.Element> = {
  AC: <Wind size={14} />,
  TV: <Tv size={14} />,
  WiFi: <Wifi size={14} />,
  Desk: <Monitor size={14} />,
  Coffee: <Coffee size={14} />,
  Shower: <Droplets size={14} />,
  Fridge: <Refrigerator size={14} />,
  Family: <Users size={14} />,
};

const Rooms = () => (
  <Layout>
    <section className="relative h-[50vh] overflow-hidden bg-foreground flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-foreground/90" />
      <div className="relative z-10 text-center px-6">
        <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-4">Accommodations</p>
        <h1 className="font-heading text-4xl md:text-6xl font-bold text-background">Our Rooms</h1>
        <p className="text-background/60 mt-4 max-w-md mx-auto">Each room blends modern comfort with architectural elegance.</p>
      </div>
    </section>

    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="space-y-20">
          {rooms.map((room, i) => (
            <AnimatedSection key={i}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "" : ""}`}>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative rounded-2xl overflow-hidden group">
                    <img src={room.img} alt={room.name} loading="lazy" width={1280} height={832} className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="text-primary text-xs tracking-[0.3em] uppercase font-medium mb-2">{room.occupancy}</p>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">{room.name}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{room.desc}</p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {room.amenities.map((a) => (
                      <span key={a} className="inline-flex items-center gap-1.5 bg-accent px-3 py-1.5 rounded-full text-xs font-medium text-accent-foreground">
                        {amenityIcons[a]} {a}
                      </span>
                    ))}
                  </div>
                  <Link to="/book" className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-sm font-medium tracking-wider uppercase hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20">
                    Book This Room
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* All amenities */}
    <section className="py-24 bg-card">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <AnimatedSection>
          <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">In Every Room</p>
          <h2 className="font-heading text-3xl font-bold mb-12">Standard Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Air Conditioning", "Flat-screen TV", "Tea & Coffee Maker",
              "Work Desk", "Complimentary Mineral Water", "Private Bathroom",
              "Shower & Toiletries", "Free WiFi", "Daily Housekeeping",
            ].map((a, i) => (
              <div key={i} className="p-4 rounded-xl border border-border/50 bg-background text-sm font-medium">{a}</div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Rooms;
