import { motion } from "framer-motion";
import { Award, Palette, Gem, HandHeart, ThumbsUp, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const reasons = [
  { icon: Clock, title: "5+ Years Experience", desc: "Half a decade of expertise in fashion design and tailoring" },
  { icon: Palette, title: "Custom Designs", desc: "Every piece is uniquely designed to match your vision and personality" },
  { icon: Gem, title: "Premium Quality", desc: "We use only the finest fabrics and materials for lasting elegance" },
  { icon: HandHeart, title: "Handmade Work", desc: "Unique handmade crochet and embroidery crafted with love" },
  { icon: ThumbsUp, title: "Client Satisfaction", desc: "500+ happy clients who trust us with their most special occasions" },
  { icon: Award, title: "Attention to Detail", desc: "Every stitch, every pattern is crafted to perfection" },
];

const WhyChooseUs = () => {
  return (
    <Layout>
      <section className="py-16 sm:py-20 relative bg-noise">
        <div className="container mx-auto px-4">
          <SectionHeading cursiveLabel="The RJ Promise" title="Why Choose Us" subtitle="What makes RJ Fashion Creation your perfect fashion partner" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-6 sm:p-8 text-center hover:border-primary/50 hover:shadow-gold transition-all group rounded-sm"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-full border border-primary/30 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/60 transition-all">
                  <r.icon className="text-primary" size={22} />
                </div>
                <h3 className="font-display text-sm sm:text-lg text-foreground mb-2">{r.title}</h3>
                <p className="text-muted-foreground font-body text-xs sm:text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyChooseUs;
