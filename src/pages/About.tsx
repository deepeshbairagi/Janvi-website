import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import designerImg from "@/assets/designer.jpg";

const About = () => {
  return (
    <Layout>
      <section className="py-16 sm:py-20 relative bg-noise">
        <div className="container mx-auto px-4">
          <SectionHeading cursiveLabel="Our Story" title="About the Designer" subtitle="The creative mind behind RJ Fashion Creation" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[3/4] overflow-hidden border border-border shadow-luxury rounded-sm">
                <img src={designerImg} alt="Janvi Sahu - Fashion Designer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-3 sm:-bottom-4 -right-2 sm:-right-4 bg-gradient-gold text-primary-foreground px-5 sm:px-6 py-2 sm:py-3 font-display text-base sm:text-lg rounded-sm">
                5+ Years
              </div>
              <div className="absolute -top-3 -left-3 border border-primary/20 w-full h-full -z-10 rounded-sm" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4 sm:space-y-6"
            >
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-gradient-gold">Janvi Sahu</h3>
              <div className="gold-line-thick w-16" />
              <p className="font-accent text-lg sm:text-xl text-primary tracking-wider">Fashion Designer & Founder</p>
              <p className="text-muted-foreground font-body text-xs sm:text-sm leading-relaxed">
                With over 5 years of experience in the fashion industry, Janvi Sahu is a passionate fashion designer who specializes in creating custom, bridal, ethnic, and western wear. Every piece is crafted with meticulous attention to detail, combining traditional artistry with modern aesthetics.
              </p>
              <p className="text-muted-foreground font-body text-xs sm:text-sm leading-relaxed">
                From intricate embroidery to handmade crochet, each creation reflects a deep love for fashion and a commitment to making every client feel special. RJ Fashion Creation is not just a brand — it's a promise of quality, elegance, and individuality.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
                {[
                  { label: "Experience", value: "5+ Years" },
                  { label: "Happy Clients", value: "500+" },
                  { label: "Custom Designs", value: "1000+" },
                  { label: "Specialties", value: "8+" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card p-3 sm:p-4 text-center rounded-sm">
                    <p className="font-display text-lg sm:text-xl text-primary">{stat.value}</p>
                    <p className="text-muted-foreground font-body text-[10px] sm:text-xs tracking-wider uppercase mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
