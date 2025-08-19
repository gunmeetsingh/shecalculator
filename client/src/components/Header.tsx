import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Calculator, Menu, X, Moon, Sun, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/components/ThemeProvider";
import { getAllCalculators } from "@/config/calculators";
import AdSenseSlot from "@/components/AdSenseSlot";

export default function Header() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const calculators = getAllCalculators();
  const categories = [
    { name: "Health & Fitness", href: "/category/health-fitness" },
    { name: "Pregnancy & Fertility", href: "/category/pregnancy-fertility" },
    { name: "Period & Cycle", href: "/category/period-cycle" },
    { name: "Nutrition & Diet", href: "/category/nutrition-diet" },
    { name: "Beauty & Body", href: "/category/beauty-body" },
    { name: "Finance", href: "/category/finance" },
  ];

  const navigation = [
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <Calculator className="h-8 w-8 text-primary mr-2" />
                <h1 className="text-2xl font-bold text-primary">SheCalculator</h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {/* All Calculators Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center">
                    All Calculators
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80" align="start">
                  <div className="grid grid-cols-2 gap-4 p-4">
                    {categories.map((category) => (
                      <div key={category.name}>
                        <Link href={category.href}>
                          <DropdownMenuItem className="font-semibold cursor-pointer">
                            {category.name}
                          </DropdownMenuItem>
                        </Link>
                      </div>
                    ))}
                  </div>
                  <DropdownMenuSeparator />
                  <div className="p-4">
                    <Link href="/calculators">
                      <DropdownMenuItem className="text-primary font-medium cursor-pointer">
                        View All Calculators →
                      </DropdownMenuItem>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant="ghost"
                    className={`transition-colors duration-200 ${
                      location === item.href ? "text-primary" : "text-gray-700 dark:text-gray-300 hover:text-primary"
                    }`}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
            </nav>

            {/* Dark Mode Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="rounded-lg"
              >
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>

              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col space-y-4 mt-8">
                    <Link href="/calculators">
                      <Button variant="ghost" className="w-full justify-start" onClick={() => setMobileMenuOpen(false)}>
                        All Calculators
                      </Button>
                    </Link>
                    
                    {navigation.map((item) => (
                      <Link key={item.name} href={item.href}>
                        <Button
                          variant="ghost"
                          className="w-full justify-start"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Button>
                      </Link>
                    ))}

                    <div className="border-t pt-4">
                      <h3 className="font-semibold mb-2">Categories</h3>
                      {categories.map((category) => (
                        <Link key={category.name} href={category.href}>
                          <Button
                            variant="ghost"
                            className="w-full justify-start"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {category.name}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* AdSense Header Banner */}
        <div className="bg-gray-100 dark:bg-gray-800 py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
            <AdSenseSlot slot="header" />
          </div>
        </div>
      </header>
    </>
  );
}
