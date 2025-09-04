import { Link, useLocation } from "wouter";
import { Calculator, Moon, Sun, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { useState } from "react";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      {/* Adsense Header */}
      <div className="bg-gray-100 dark:bg-gray-800 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gray-200 dark:bg-gray-700 rounded p-2 text-xs text-gray-500">
            Advertisement Space (728x90)
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <h1 className="text-2xl font-bold text-primary flex items-center">
                <Calculator className="mr-2" size={24} />
                SheCalculator
              </h1>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="relative">
              <button 
                className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary transition-colors duration-200"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                All Calculators
                <ChevronDown className="ml-1" size={16} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Health & Fitness</h3>
                      <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <li><Link href="/calculators/bmi" className="hover:text-primary transition-colors">BMI Calculator</Link></li>
                        <li><Link href="/calculators/bmr" className="hover:text-primary transition-colors">BMR Calculator</Link></li>
                        <li><Link href="/calculators/body-fat" className="hover:text-primary transition-colors">Body Fat Calculator</Link></li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Pregnancy & Fertility</h3>
                      <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <li><Link href="/calculators/ovulation" className="hover:text-primary transition-colors">Ovulation Calculator</Link></li>
                        <li><Link href="/calculators/due-date" className="hover:text-primary transition-colors">Due Date Calculator</Link></li>
                        <li><Link href="/calculators/conception" className="hover:text-primary transition-colors">Conception Calculator</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                    <Link href="/calculators" className="text-primary hover:text-primary-600 font-medium text-sm">
                      View All Calculators →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link 
              href="/blog" 
              className={`transition-colors duration-200 ${
                isActive('/blog') ? 'text-primary' : 'text-gray-700 dark:text-gray-300 hover:text-primary'
              }`}
            >
              Blog
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors duration-200 ${
                isActive('/about') ? 'text-primary' : 'text-gray-700 dark:text-gray-300 hover:text-primary'
              }`}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors duration-200 ${
                isActive('/contact') ? 'text-primary' : 'text-gray-700 dark:text-gray-300 hover:text-primary'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Dark Mode Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <nav className="flex flex-col space-y-2">
              <Link href="/calculators" className="text-gray-700 dark:text-gray-300 hover:text-primary py-2">All Calculators</Link>
              <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-primary py-2">Blog</Link>
              <Link href="/about" className="text-gray-700 dark:text-gray-300 hover:text-primary py-2">About</Link>
              <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-primary py-2">Contact</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
