import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Layout from "@/components/Layout";

import lehengaImg from "@/assets/products/lehenga.jpg";
import coupleImg from "@/assets/products/couple-dress.jpg";
import kurtiImg from "@/assets/products/kurti-salwar.jpg";
import gownImg from "@/assets/products/gown.jpg";
import westernImg from "@/assets/products/western.jpg";
import readymadeImg from "@/assets/products/readymade.jpg";
import crochetImg from "@/assets/products/crochet.jpg";
import embroideryImg from "@/assets/products/embroidery.jpg";
import bridalImg from "@/assets/products/bridal-lehenga.jpg";
import anarkaliImg from "@/assets/products/anarkali.jpg";
import sareeImg from "@/assets/products/saree.jpg";
import indoWesternImg from "@/assets/products/indo-western.jpg";
import crochetCollImg from "@/assets/products/crochet-collection.jpg";
import shararaImg from "@/assets/products/sharara.jpg";
import couple1 from "@/assets/products/couple1.png";
import couple2 from "@/assets/products/couple2.png";
import couple3 from "@/assets/products/couple3.png";

const WA_LINK = "https://wa.link/5dja70";

const categories = [
  { name: "Bridal Lehenga", image: bridalImg, desc: "Royal bridal lehengas with heavy embroidery", tag: "Bestseller", price: "₹15,999" },
  { name: "Festive Lehenga", image: lehengaImg, desc: "Stunning festive & wedding lehengas", tag: "Festive", price: "₹11,499" },
  { name: "Designer Saree", image: sareeImg, desc: "Silk sarees with golden borders", tag: "New", price: "₹8,499" },
  { name: "Anarkali Suit", image: anarkaliImg, desc: "Flowing anarkali suits in pastel tones", tag: "Elegant", price: "₹7,999" },
  { name: "Sharara Set", image: shararaImg, desc: "Embroidered sharara sets for celebrations", tag: "Premium", price: "₹9,499" },
  { name: "Maroon Couple Set", image: couple1, desc: "Elegant maroon anarkali with matching shirt", tag: "Couple", price: "₹6,999" },
  { name: "Black & Gold Couple", image: couple2, desc: "Classic black kurta-lehenga couple outfit", tag: "Couple", price: "₹7,499" },
  { name: "Blue Printed Couple", image: couple3, desc: "Trendy blue printed matching couple dress", tag: "Couple", price: "₹5,499" },
  { name: "Couple Dresses", image: coupleImg, desc: "Matching outfits for couples", tag: "Trending", price: "₹6,499" },
  { name: "Kurti Salwar", image: kurtiImg, desc: "Elegant everyday & festive wear", tag: "Popular", price: "₹3,499" },
  { name: "Designer Gown", image: gownImg, desc: "Designer gowns for special occasions", tag: "Luxury", price: "₹12,999" },
  { name: "Indo-Western", image: indoWesternImg, desc: "Fusion crop top and lehenga sets", tag: "Exclusive", price: "₹9,999" },
  { name: "Western Dresses", image: westernImg, desc: "Modern & trendy western wear", tag: "Chic", price: "₹4,999" },
  { name: "Readymade Items", image: readymadeImg, desc: "Ready-to-wear fashion pieces", tag: "Quick", price: "₹2,999" },
  { name: "Handmade Crochet", image: crochetImg, desc: "Unique artisan crochet designs", tag: "Artisan", price: "₹1,999" },
  { name: "Crochet Collection", image: crochetCollImg, desc: "Bags, tops & accessories in crochet", tag: "Handmade", price: "₹2,499" },
  { name: "Embroidery Products", image: embroideryImg, desc: "Intricate hand embroidery work", tag: "Heritage", price: "₹5,999" },
];

const Products = () => {
  return (
    <Layout>
      <section className="py-16 sm:py-24 relative bg-noise">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-14"
          >
            <p className="font-cursive text-xl sm:text-2xl md:text-3xl text-primary mb-2">Explore Our Range</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-gradient-gold mb-3">Our Collections</h2>
            <p className="text-muted-foreground font-body text-xs sm:text-sm tracking-wide max-w-xl mx-auto">Discover fashion crafted with passion and precision</p>
            <div className="gold-line-thick w-24 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className="group relative overflow-hidden glass-card hover:border-primary/40 hover:shadow-gold transition-all rounded-sm"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <span className="bg-gradient-gold text-primary-foreground font-body text-[8px] sm:text-[10px] font-bold tracking-wider uppercase px-2 sm:px-3 py-0.5 sm:py-1 rounded-sm">
                    {cat.tag}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                  <h3 className="font-display text-xs sm:text-lg text-foreground">{cat.name}</h3>
                  <p className="font-cursive text-sm sm:text-lg text-primary mt-0.5">{cat.price}</p>
                  <p className="text-muted-foreground font-body text-[9px] sm:text-xs mt-0.5 hidden sm:block">{cat.desc}</p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-gradient-gold text-primary-foreground px-3 sm:px-4 py-1.5 sm:py-2 font-body text-[9px] sm:text-xs font-semibold tracking-widest uppercase mt-2 hover:opacity-90 transition-opacity rounded-sm"
                  >
                    <ShoppingBag size={10} /> Order Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-background to-secondary" />
        <div className="container mx-auto px-4 text-center max-w-2xl relative z-10">
          <p className="font-elegant text-2xl sm:text-3xl md:text-4xl text-primary mb-4">Can't Find What You're Looking For?</p>
          <p className="text-muted-foreground font-body text-xs sm:text-sm mb-6 sm:mb-8">Tell us your dream design and we'll make it happen</p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity shadow-gold rounded-sm"
          >
            Custom Order on WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
