import { Link } from "wouter";
import { Sun, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg">
                <Sun className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold font-display">{siteConfig.name}</span>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex space-x-4 pt-2">
              {[
                { icon: Facebook, href: siteConfig.contact.social.facebook },
                { icon: Twitter, href: siteConfig.contact.social.twitter },
                { icon: Instagram, href: siteConfig.contact.social.instagram },
                { icon: Linkedin, href: siteConfig.contact.social.linkedin }
              ].map((social, i) => (
                <a key={i} href={social.href} className="text-blue-200 hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold font-display mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "Our Services", href: "/services" },
                { name: "Projects Gallery", href: "/projects" },
                { name: "Savings Calculator", href: "/calculator" },
                { name: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-blue-100 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold font-display mb-6">Our Services</h3>
            <ul className="space-y-3">
              {[
                "Residential Installation",
                "Commercial Solutions",
                "Industrial Solar Farms",
                "Maintenance & Repair",
                "Battery Storage",
                "Energy Consulting",
              ].map((service) => (
                <li key={service} className="text-blue-100 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold font-display mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-blue-100 text-sm">
                  {siteConfig.contact.address.line1}<br />
                  {siteConfig.contact.address.line2}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-blue-100 text-sm">{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-blue-100 text-sm">{siteConfig.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-12 pt-8 text-center text-blue-300 text-sm">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
