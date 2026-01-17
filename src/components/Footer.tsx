import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-ocean flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">
                  G
                </span>
              </div>
              <span className="font-display font-bold text-xl">
                Goa Beach Run
              </span>
            </div>
            <p className="text-background/70 max-w-md mb-6">
              Feel the Sand. Find Your Stride. A sunrise race along Goa's iconic
              shoreline, organized by Vasco Sports Club since 2023.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/event"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Event Details
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Contact US
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  FAQ
                </Link>
              </li>

              <li>
                <Link
                  to="/prizes"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  Prizes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/70">
                <MapPin size={16} />
                <span>Colva Beach, Goa, India</span>
              </li>
              <li className="flex items-center gap-2 text-background/70">
                <Mail size={16} />
                <a
                  href="mailto:info@goabeachrun.com"
                  className="hover:text-background transition-colors"
                >
                  info@goabeachrun.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © 2025 Goa Beach Run. Organized by Vasco Sports Club.
          </p>
          <p className="text-background/60 text-sm">
            3rd Year | 1000+ Runners | 12 Countries
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
