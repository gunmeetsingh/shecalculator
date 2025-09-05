import { Link, useLocation } from "wouter";
import { Calculator, Moon, Sun, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ThemeProvider";
import { useState, useEffect, useRef } from "react";
import { categories } from "@/config/categories";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location === path;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isDropdownOpen]);

  // Close dropdown when route changes
  useEffect(() => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  }, [location]);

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
            <div className="relative" ref={dropdownRef}>
              <button 
                className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary transition-colors duration-200"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                All Calculators
                <ChevronDown className={`ml-1 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} size={16} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-[900px] bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 max-h-[80vh] overflow-y-auto">
                  {/* Header */}
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      All Calculator Categories
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Choose from our comprehensive collection of women's health and lifestyle calculators
                    </p>
                  </div>

                  {/* Categories Grid */}
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => {
                      const IconComponent = category.icon;
                      return (
                        <div key={category.slug} className="space-y-3">
                          {/* Category Header */}
                          <div className="flex items-center mb-3">
                            <div className={`p-2 rounded-lg ${category.bgColor} mr-3`}>
                              <IconComponent className={`h-5 w-5 ${category.iconColor}`} />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                                {category.name}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                                {category.description}
                              </p>
                            </div>
                          </div>

                          {/* Calculators */}
                          <div className="space-y-1">
                            {category.calculators.slice(0, 4).map((calc) => {
                              const CalcIcon = calc.icon;
                              return (
                                <Link 
                                  key={calc.slug} 
                                  href={calc.path.replace('/calculator/', '/calculators/')}
                                  className="flex items-center p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 group"
                                  onClick={() => setIsDropdownOpen(false)}
                                >
                                  <CalcIcon className={`h-4 w-4 ${calc.iconColor} mr-2 flex-shrink-0`} />
                                  <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors line-clamp-1">
                                    {calc.name}
                                  </span>
                                </Link>
                              );
                            })}
                            
                            {category.calculators.length > 4 && (
                              <Link 
                                href={`/categories/${category.slug}`}
                                className="flex items-center p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150 text-primary"
                                onClick={() => setIsDropdownOpen(false)}
                              >
                                <span className="text-sm font-medium">
                                  +{category.calculators.length - 4} more calculators →
                                </span>
                              </Link>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Footer */}
                  <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-750">
                    <Link 
                      href="/calculators" 
                      className="flex items-center justify-center w-full text-primary hover:text-primary-600 font-medium text-sm py-2 px-4 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-150"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      View All {categories.reduce((total, cat) => total + cat.calculators.length, 0)} Calculators →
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