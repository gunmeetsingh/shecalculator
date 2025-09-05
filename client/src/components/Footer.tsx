import { Link } from "wouter";
import { Calculator } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <Calculator className="mr-2 text-primary" size={24} />
                SheCalculator
              </h3>
            </div>
            <p className="text-gray-400">
              Empowering women with smart calculators for health, lifestyle, and
              financial decisions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/calculators"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  All Calculators
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/health-fitness"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Health & Fitness
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/pregnancy-fertility"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Pregnancy & Fertility
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/period-cycle"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Period & Cycle
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/nutrition-diet"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Nutrition & Diet
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/blog"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/health-guides"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Health Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  FAQ
                </Link>
              </li>
              {/* <li>
                <Link
                  href="/support"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Support
                </Link>
              </li> */}
              {/*
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors duration-200">Contact</Link></li> */}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 SheCalculator. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0 flex items-center">
            Made with <span className="text-primary mx-1">♥</span> for women's
            wellness
          </p>
        </div>
      </div>
    </footer>
  );
}
