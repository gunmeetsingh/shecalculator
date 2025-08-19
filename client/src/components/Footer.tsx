import { Link } from "wouter";
import { Calculator, Heart, Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "All Calculators", href: "/calculators" },
    { name: "Health & Fitness", href: "/category/health-fitness" },
    { name: "Pregnancy & Fertility", href: "/category/pregnancy-fertility" },
    { name: "Period & Cycle", href: "/category/period-cycle" },
    { name: "Nutrition & Diet", href: "/category/nutrition-diet" },
  ];

  const resources = [
    { name: "Blog", href: "/blog" },
    { name: "Health Guides", href: "/blog" },
    { name: "FAQ", href: "/about" },
    { name: "Support", href: "/contact" },
    { name: "Contact", href: "/contact" },
  ];

  const legal = [
    { name: "About Us", href: "/about" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/privacy" },
    { name: "Disclaimer", href: "/terms" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <Calculator className="h-8 w-8 text-primary mr-2" />
              <h3 className="text-2xl font-bold text-white">SheCalculator</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering women with smart calculators for health, lifestyle, and financial decisions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <a className="text-gray-400 hover:text-white transition-colors duration-200">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <a className="text-gray-400 hover:text-white transition-colors duration-200">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <a className="text-gray-400 hover:text-white transition-colors duration-200">
                      {link.name}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 SheCalculator. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0 flex items-center">
            Made with <Heart className="h-4 w-4 text-primary mx-1" /> for women's wellness
          </p>
        </div>
      </div>
    </footer>
  );
}
