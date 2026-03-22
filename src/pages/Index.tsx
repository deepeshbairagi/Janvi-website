import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Scissors, Star, Heart, Award, Palette, Gem, HandHeart, ThumbsUp, Clock, Mail, Phone, MapPin, ShoppingBag, Crown, Flower2 } from "lucide-react";
import Layout from "@/components/Layout";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import designerImg from "@/assets/designer.jpg";
import lehengaImg from "@/assets/products/lehenga.jpg";
import coupleImg from "@/assets/products/couple-dress.jpg";
import kurtiImg from "@/assets/products/kurti-salwar.jpg";
import gownImg from "@/assets/products/gown.jpg";
import westernImg from "@/assets/products/western.jpg";
import bridalImg from "@/assets/products/bridal-lehenga.jpg";
import sareeImg from "@/assets/products/saree.jpg";
import indoWesternImg from "@/assets/products/indo-western.jpg";
import couple1 from "@/assets/products/couple1.png";
import couple2 from "@/assets/products/couple2.png";
import couple3 from "@/assets/products/couple3.png";

const WA_LINK = "https://wa.link/5dja70";

const featuredProducts = [
  { name: "Bridal Lehenga", image: bridalImg, tag: "Bestseller", price: "₹15,999" },
  { name: "Designer Saree", image: sareeImg, tag: "New", price: "₹8,499" },
  { name: "Couple Dresses", image: coupleImg, tag: "Trending", price: "₹6,999" },
  { name: "Kurti Salwar", image: kurtiImg, tag: "Popular", price: "₹3,499" },
  { name: "Designer Gown", image: gownImg, tag: "Premium", price: "₹12,999" },
  { name: "Indo-Western", image: indoWesternImg, tag: "Exclusive", price: "₹9,999" },
  { name: "Festive Lehenga", image: lehengaImg, tag: "Festive", price: "₹11,499" },
  { name: "Western Wear", image: westernImg, tag: "Chic", price: "₹4,999" },
];

const coupleCollection = [
  { name: "Maroon Couple Set", image: couple1, desc: "Elegant maroon anarkali with matching shirt" },
  { name: "Black & Gold Couple", image: couple2, desc: "Classic black kurta-lehenga couple outfit" },
  { name: "Blue Printed Couple", image: couple3, desc: "Trendy blue printed matching couple dress" },
];

const services = [
  { icon: Scissors, title: "Custom Tailoring", desc: "Perfectly fitted designs crafted to your measurements" },
  { icon: Crown, title: "Bridal Couture", desc: "Exquisite bridal wear for your special day" },
  { icon: Heart, title: "Handmade Crochet", desc: "Unique artisan crochet pieces with love" },
  { icon: Flower2, title: "Embroidery Art", desc: "Intricate embroidery and zari work" },
];

const reasons = [
  { icon: Clock, title: "5+ Years Experience", desc: "Half a decade of fashion expertise" },
  { icon: Palette, title: "Custom Designs", desc: "Uniquely crafted to your vision" },
  { icon: Gem, title: "Premium Quality", desc: "Finest fabrics and materials" },
  { icon: HandHeart, title: "Handmade Work", desc: "Crochet & embroidery with love" },
  { icon: ThumbsUp, title: "500+ Happy Clients", desc: "Trust built through satisfaction" },
  { icon: Award, title: "Attention to Detail", desc: "Perfection in every stitch" },
];

const GoldParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 rounded-full bg-primary/30"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -30, 0],
          opacity: [0, 0.8, 0],
          scale: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3 + Math.random() * 4,
          repeat: Infinity,
          delay: Math.random() * 3,
        }}
      />
    ))}
  </div>
);

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
        </div>
        <GoldParticles />
        {/* Decorative corners */}
        <div className="absolute top-8 left-8 w-20 h-20 border-t-2 border-l-2 border-primary/20 hidden md:block" />
        <div className="absolute top-8 right-8 w-20 h-20 border-t-2 border-r-2 border-primary/20 hidden md:block" />
        <div className="absolute bottom-8 left-8 w-20 h-20 border-b-2 border-l-2 border-primary/20 hidden md:block" />
        <div className="absolute bottom-8 right-8 w-20 h-20 border-b-2 border-r-2 border-primary/20 hidden md:block" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.img
            src={logo}
            alt="RJ Fashion Creation"
            className="h-36 sm:h-44 md:h-64 mx-auto mb-6 md:mb-8 drop-shadow-2xl glow-gold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />
          <motion.p
            className="font-elegant text-4xl sm:text-5xl md:text-7xl text-primary mb-3 md:mb-4 animate-glow-pulse"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Design That Defines You
          </motion.p>
          <motion.p
            className="font-accent text-base sm:text-lg md:text-xl text-muted-foreground tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 md:mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            by Janvi Sahu
          </motion.p>
          <motion.div
            className="gold-line-thick w-32 sm:w-40 mx-auto mb-6 md:mb-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
          <motion.p
            className="text-muted-foreground font-body text-xs sm:text-sm md:text-base max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Premium custom fashion specializing in bridal, ethnic, western wear & handmade crochet creations.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Link
              to="/products"
              className="bg-gradient-gold text-primary-foreground px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity shadow-gold text-center"
            >
              Explore Collection
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary text-primary px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:bg-primary/10 transition-colors text-center"
            >
              Contact Us
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-primary/60" />
          </div>
        </motion.div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-primary/5 border-y border-primary/10 py-3 overflow-hidden">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...Array(3)].map((_, j) => (
            <div key={j} className="flex gap-8">
              {["✦ Bridal Lehenga", "✦ Custom Tailoring", "✦ Designer Saree", "✦ Couple Dresses", "✦ Crochet Art", "✦ Embroidery", "✦ Western Wear", "✦ Indo-Western"].map((t) => (
                <span key={t} className="font-accent text-sm text-primary/60 tracking-widest uppercase">{t}</span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Services Preview */}
      <section className="py-16 md:py-24 relative bg-noise">
        <GoldParticles />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="font-cursive text-xl sm:text-2xl md:text-3xl text-primary mb-2">What We Offer</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-gradient-gold mb-3">Our Services</h2>
            <p className="text-muted-foreground font-body text-xs sm:text-sm tracking-wide max-w-xl mx-auto">Crafting elegance with every stitch</p>
            <div className="gold-line-thick w-24 mx-auto mt-4" />
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-5 sm:p-8 text-center hover:border-primary/50 hover:shadow-gold transition-all group rounded-sm"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-5 rounded-full border border-primary/30 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/60 transition-all">
                  <s.icon className="text-primary group-hover:scale-110 transition-transform" size={24} />
                </div>
                <h3 className="font-display text-sm sm:text-lg text-foreground mb-1 sm:mb-2">{s.title}</h3>
                <p className="text-muted-foreground font-body text-[10px] sm:text-sm hidden sm:block">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.02] via-transparent to-primary/[0.02]" />
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-[3/4] overflow-hidden border border-border shadow-luxury rounded-sm">
                <img src={designerImg} alt="Janvi Sahu - Fashion Designer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 sm:-bottom-6 -right-2 sm:-right-6 bg-gradient-gold text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 shadow-gold">
                <p className="font-display text-xl sm:text-2xl">5+</p>
                <p className="font-body text-[10px] sm:text-xs tracking-widest uppercase">Years</p>
              </div>
              <div className="absolute -top-3 sm:-top-4 -left-3 sm:-left-4 border border-primary/20 w-full h-full -z-10 rounded-sm" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4 md:space-y-6"
            >
              <p className="font-cursive text-xl sm:text-2xl md:text-3xl text-primary">Meet the Designer</p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-gradient-gold">Janvi Sahu</h2>
              <div className="gold-line-thick w-20" />
              <p className="font-accent text-lg sm:text-xl text-primary/80 tracking-wider italic">Fashion Designer & Founder</p>
              <p className="text-muted-foreground font-body text-xs sm:text-sm leading-relaxed">
                With over 5 years of experience, Janvi Sahu is a passionate fashion designer specializing in custom, bridal, ethnic, and western wear. Every piece is crafted with meticulous attention to detail, blending traditional artistry with modern aesthetics.
              </p>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
                {[
                  { value: "500+", label: "Happy Clients" },
                  { value: "1000+", label: "Designs" },
                  { value: "8+", label: "Specialties" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card p-3 sm:p-4 text-center hover:border-primary/40 transition-colors rounded-sm">
                    <p className="font-display text-lg sm:text-xl text-primary">{stat.value}</p>
                    <p className="text-muted-foreground font-body text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary font-body text-xs sm:text-sm tracking-widest uppercase hover:gap-3 transition-all mt-4 group"
              >
                View More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Couple Collection */}
      <section className="py-16 md:py-24 relative bg-noise">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/80 to-secondary" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="font-elegant text-2xl sm:text-3xl md:text-4xl text-primary mb-2">Together in Style</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-gradient-gold mb-3">Couple Collection</h2>
            <p className="text-muted-foreground font-body text-xs sm:text-sm tracking-wide max-w-xl mx-auto">Matching outfits that make moments unforgettable</p>
            <div className="gold-line-thick w-24 mx-auto mt-4" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-6xl mx-auto">
            {coupleCollection.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group relative overflow-hidden glass-card hover:border-primary/50 hover:shadow-gold transition-all rounded-sm"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <h3 className="font-display text-base sm:text-xl text-foreground mb-1">{item.name}</h3>
                  <p className="text-muted-foreground font-body text-[10px] sm:text-xs mb-3">{item.desc}</p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-4 sm:px-5 py-2 font-body text-[10px] sm:text-xs font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity rounded-sm"
                  >
                    <ShoppingBag size={12} /> Order Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 relative">
        <GoldParticles />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="font-cursive text-xl sm:text-2xl md:text-3xl text-primary mb-2">Handpicked for You</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-gradient-gold mb-3">Featured Collection</h2>
            <p className="text-muted-foreground font-body text-xs sm:text-sm tracking-wide max-w-xl mx-auto">Exquisite designs for every occasion</p>
            <div className="gold-line-thick w-24 mx-auto mt-4" />
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {featuredProducts.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative overflow-hidden glass-card hover:border-primary/40 transition-all hover:shadow-gold rounded-sm"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <span className="bg-gradient-gold text-primary-foreground font-body text-[8px] sm:text-[10px] font-bold tracking-wider uppercase px-2 sm:px-3 py-0.5 sm:py-1 rounded-sm">
                    {p.tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background/80 to-transparent p-3 sm:p-5">
                  <h3 className="font-display text-sm sm:text-lg text-foreground">{p.name}</h3>
                  <p className="font-cursive text-base sm:text-lg text-primary mt-0.5 sm:mt-1">{p.price}</p>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-gold text-primary-foreground px-3 sm:px-4 py-1.5 sm:py-2 font-body text-[9px] sm:text-xs font-semibold tracking-widest uppercase mt-1.5 sm:mt-2 hover:opacity-90 transition-opacity rounded-sm"
                  >
                    <ShoppingBag size={10} /> Order Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity shadow-gold group rounded-sm"
            >
              View All Products <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Preview */}
      <section className="py-16 md:py-24 relative bg-noise">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/80 to-secondary" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="font-cursive text-xl sm:text-2xl md:text-3xl text-primary mb-2">The RJ Difference</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-gradient-gold mb-3">Why Choose Us</h2>
            <p className="text-muted-foreground font-body text-xs sm:text-sm tracking-wide max-w-xl mx-auto">What makes us your perfect fashion partner</p>
            <div className="gold-line-thick w-24 mx-auto mt-4" />
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 max-w-5xl mx-auto">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-4 sm:p-8 text-center hover:border-primary/50 hover:shadow-gold transition-all group rounded-sm"
              >
                <div className="w-10 h-10 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full border border-primary/30 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/60 transition-all">
                  <r.icon className="text-primary" size={20} />
                </div>
                <h3 className="font-display text-xs sm:text-lg text-foreground mb-1 sm:mb-2">{r.title}</h3>
                <p className="text-muted-foreground font-body text-[10px] sm:text-sm leading-relaxed hidden sm:block">{r.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8 sm:mt-10">
            <Link
              to="/why-choose-us"
              className="inline-flex items-center gap-2 border border-primary text-primary px-6 sm:px-8 py-2.5 sm:py-3 font-body text-xs sm:text-sm tracking-widest uppercase hover:bg-primary/10 transition-colors group rounded-sm"
            >
              View More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-16 md:py-24 relative">
        <GoldParticles />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="font-cursive text-xl sm:text-2xl md:text-3xl text-primary mb-2">Let's Connect</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-gradient-gold mb-3">Get in Touch</h2>
            <p className="text-muted-foreground font-body text-xs sm:text-sm tracking-wide max-w-xl mx-auto">We'd love to hear from you</p>
            <div className="gold-line-thick w-24 mx-auto mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto mb-8 sm:mb-10">
            {[
              { icon: Mail, label: "Email Us", value: "rjfashioncreation01@gmail.com", href: "mailto:rjfashioncreation01@gmail.com" },
              { icon: Phone, label: "Call Us", value: "+91 8305718309", href: "tel:+918305718309" },
              { icon: MapPin, label: "Visit Us", value: "Virandavan Choraha, Indore", href: "#" },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-6 sm:p-8 text-center hover:border-primary/50 hover:shadow-gold transition-all group block rounded-sm"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full border border-primary/30 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/60 transition-all">
                  <item.icon className="text-primary" size={20} />
                </div>
                <p className="font-cursive text-lg sm:text-xl text-primary mb-1">{item.label}</p>
                <p className="text-muted-foreground font-body text-[10px] sm:text-xs break-all sm:break-normal">{item.value}</p>
              </motion.a>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity shadow-gold group rounded-sm"
            >
              Send a Message <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-background to-secondary" />
        <GoldParticles />
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles className="text-primary mx-auto mb-4 animate-float" size={32} />
            <p className="font-elegant text-3xl sm:text-4xl md:text-5xl text-primary mb-4">Ready to Create Your Dream Outfit?</p>
            <p className="text-muted-foreground font-body text-xs sm:text-sm mb-6 sm:mb-8">Let's bring your vision to life with custom-crafted elegance</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Link
                to="/contact"
                className="bg-gradient-gold text-primary-foreground px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity shadow-gold rounded-sm text-center"
              >
                Get in Touch
              </Link>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-primary text-primary px-8 sm:px-10 py-3 sm:py-3.5 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:bg-primary/10 transition-colors rounded-sm text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
