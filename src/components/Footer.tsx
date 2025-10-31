import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground/5 border-t border-border">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">CTS</span>
              </div>
              <h3 className="font-bold text-foreground">Capital Testing Service</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Building standards in educational and professional testing with transparency and merit.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a>
              </li>
              <li>
                <a href="#tests" className="text-muted-foreground hover:text-primary transition-colors">Tests & Products</a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a>
              </li>
              <li>
                <a href="#results" className="text-muted-foreground hover:text-primary transition-colors">Results</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+92-51-9266701-4</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@cts.org.pk</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>Plot # 96, Street # 4, H-8/1, Islamabad, Pakistan</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Follow Us</h3>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" className="hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Capital Testing Service. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
