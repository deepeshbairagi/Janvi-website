import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open("https://wa.link/5dja70", "_blank");
    toast({ title: "Redirecting to WhatsApp", description: "Your message is being sent via WhatsApp." });
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <section className="py-16 sm:py-20 relative bg-noise">
        <div className="container mx-auto px-4">
          <SectionHeading cursiveLabel="Let's Connect" title="Get in Touch" subtitle="We'd love to hear from you" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="space-y-4 sm:space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "rjfashioncreation01@gmail.com", href: "mailto:rjfashioncreation01@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+91 8305718309 / +91 7828933570", href: "tel:+918305718309" },
                  { icon: MapPin, label: "Address", value: "Mari Mata Mehata Colony, Virandavan Choraha, Indore", href: "#" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-3 sm:gap-4 group"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-sm border border-border flex items-center justify-center group-hover:border-primary transition-colors shrink-0">
                      <item.icon className="text-primary" size={18} />
                    </div>
                    <div>
                      <p className="font-body text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                      <p className="font-body text-xs sm:text-sm text-foreground mt-1 break-all sm:break-normal">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="aspect-video border border-border overflow-hidden rounded-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.123!2d75.857!3d22.719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzA4LjQiTiA3NcKwNTEnMjUuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="RJ Fashion Creation Location"
                />
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 sm:p-8 space-y-5 sm:space-y-6 rounded-sm"
            >
              <h3 className="font-display text-lg sm:text-xl text-gradient-gold">Send us a Message</h3>
              <div className="gold-line-thick w-12" />

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="font-body text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider block mb-1.5 sm:mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-input border border-border px-3 sm:px-4 py-2.5 sm:py-3 font-body text-xs sm:text-sm text-foreground focus:border-primary outline-none transition-colors rounded-sm"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="font-body text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider block mb-1.5 sm:mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-input border border-border px-3 sm:px-4 py-2.5 sm:py-3 font-body text-xs sm:text-sm text-foreground focus:border-primary outline-none transition-colors rounded-sm"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label className="font-body text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider block mb-1.5 sm:mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-input border border-border px-3 sm:px-4 py-2.5 sm:py-3 font-body text-xs sm:text-sm text-foreground focus:border-primary outline-none transition-colors resize-none rounded-sm"
                    placeholder="Tell us about your requirements"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-gold text-primary-foreground px-8 py-3 font-body text-xs sm:text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-2 rounded-sm"
              >
                <Send size={14} />
                Send via WhatsApp
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
