import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border relative bg-noise">
      <div className="container mx-auto px-4 py-10 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <img src={logo} alt="RJ Fashion Creation" className="h-14 sm:h-16 w-auto glow-gold" />
            <p className="text-muted-foreground font-body text-xs sm:text-sm leading-relaxed">
              Design That Defines You. Premium custom fashion by designer Janvi Sahu.
            </p>
          </div>

          <div>
            <h4 className="font-display text-primary text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h4>
            <div className="gold-line mb-3 sm:mb-4 w-12" />
            <div className="flex flex-col gap-2 sm:gap-3">
              {["Home", "About", "Products", "Why Choose Us", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(/ /g, "-")}`}
                  className="text-muted-foreground hover:text-primary transition-colors font-body text-xs sm:text-sm"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-display text-primary text-base sm:text-lg mb-3 sm:mb-4">Contact</h4>
            <div className="gold-line mb-3 sm:mb-4 w-12" />
            <div className="flex flex-col gap-2 sm:gap-3 text-muted-foreground font-body text-xs sm:text-sm">
              <a href="mailto:rjfashioncreation01@gmail.com" className="flex items-start gap-2 hover:text-primary transition-colors">
                <Mail size={14} className="mt-0.5 shrink-0" />
                <span className="break-all">rjfashioncreation01@gmail.com</span>
              </a>
              <a href="tel:+918305718309" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={14} className="shrink-0" />
                +91 8305718309
              </a>
              <a href="tel:+917828933570" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={14} className="shrink-0" />
                +91 7828933570
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                Mari Mata Mehata Colony, Virandavan Choraha, Indore
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-primary text-base sm:text-lg mb-3 sm:mb-4">Follow Us</h4>
            <div className="gold-line mb-3 sm:mb-4 w-12" />
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-sm border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="gold-line-thick mt-8 sm:mt-12 mb-4 sm:mb-6" />
        <p className="text-center text-muted-foreground font-body text-[10px] sm:text-xs tracking-widest">
          © {new Date().getFullYear()} RJ Fashion Creation. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
