import { useState } from "react";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import hotelFacade from "@/assets/hotel-facade.jpg";
import lobby from "@/assets/lobby.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import roomTwin from "@/assets/room-twin.jpg";
import roomSuperior from "@/assets/room-superior.jpg";
import roomFamily from "@/assets/room-family.jpg";
import beach from "@/assets/beach.jpg";
import city from "@/assets/city.jpg";

const categories = ["All", "Architecture", "Interiors", "Comfort", "Dining Nearby", "Explore Singkawang"];

const images = [
  { src: hotelFacade, cat: "Architecture", caption: "Iconic curved facade with vertical gardens" },
  { src: lobby, cat: "Architecture", caption: "Grand reception with glass and greenery" },
  { src: roomDeluxe, cat: "Interiors", caption: "Deluxe room with premium furnishings" },
  { src: roomSuperior, cat: "Interiors", caption: "Superior suite with elegant en-suite" },
  { src: roomTwin, cat: "Comfort", caption: "Twin room for shared comfort" },
  { src: roomFamily, cat: "Comfort", caption: "Family room — space for everyone" },
  { src: city, cat: "Dining Nearby", caption: "Local flavors steps from the hotel" },
  { src: beach, cat: "Explore Singkawang", caption: "Coastal escapes 30 minutes away" },
  { src: lobby, cat: "Interiors", caption: "Shared lounge for relaxation" },
  { src: city, cat: "Explore Singkawang", caption: "Singkawang cultural heritage" },
  { src: hotelFacade, cat: "Architecture", caption: "Bold red curves meet lush greenery" },
  { src: beach, cat: "Explore Singkawang", caption: "Pristine beaches of West Kalimantan" },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? images : images.filter((img) => img.cat === active);

  return (
    <Layout>
      <section className="relative h-[50vh] overflow-hidden bg-foreground flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 to-foreground/90" />
        <div className="relative z-10 text-center px-6">
          <p className="text-secondary text-sm tracking-[0.3em] uppercase mb-4">Visual Journey</p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-background">Gallery & Experience</h1>
          <p className="text-background/60 mt-4">Discover the world of Hongkong Inn</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Filter */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent text-accent-foreground hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </AnimatedSection>

          {/* Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((img, i) => (
              <AnimatedSection key={`${active}-${i}`} delay={i * 80}>
                <div className="group relative overflow-hidden rounded-2xl break-inside-avoid">
                  <img
                    src={img.src}
                    alt={img.caption}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      i % 3 === 0 ? "h-80" : i % 3 === 1 ? "h-64" : "h-96"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-background text-sm font-medium">{img.caption}</p>
                    <p className="text-background/60 text-xs mt-1">{img.cat}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Video/Promo section */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <AnimatedSection>
            <p className="text-primary text-sm tracking-[0.3em] uppercase font-medium mb-4">Watch</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">Experience Hongkong Inn</h2>
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-foreground/5 border border-border">
              <div className="absolute inset-0 flex items-center justify-center">
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center hover:bg-primary transition-colors hover:scale-110 transform duration-300">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary-foreground ml-1">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </a>
              </div>
              <img src={hotelFacade} alt="Video preview" className="w-full h-full object-cover opacity-40" loading="lazy" />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
