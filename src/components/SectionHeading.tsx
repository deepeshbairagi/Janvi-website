import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  cursiveLabel?: string;
}

const SectionHeading = ({ title, subtitle, cursiveLabel }: SectionHeadingProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      {cursiveLabel && <p className="font-cursive text-2xl md:text-3xl text-primary mb-2">{cursiveLabel}</p>}
      <h2 className="font-display text-3xl md:text-4xl text-gradient-gold mb-3">{title}</h2>
      {subtitle && <p className="text-muted-foreground font-body text-sm tracking-wide max-w-xl mx-auto">{subtitle}</p>}
      <div className="gold-line w-24 mx-auto mt-4" />
    </motion.div>
  );
};

export default SectionHeading;
