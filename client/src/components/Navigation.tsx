import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { useTheme } from './ThemeProvider';
import { Calculator, Moon, Sun, Menu, ChevronDown } from 'lucide-react';
import { getCalculatorsByCategory } from '@/config/calculators';

export default function Navigation() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { id: 'health-fitness', name: 'Health & Fitness' },
    { id: 'pregnancy-fertility', name: 'Pregnancy & Fertility' },
    { id: 'period-cycle', name: 'Period & Cycle' },
    { id: 'nutrition-diet', name: 'Nutrition & Diet' },
    { id: 'beauty-body', name: 'Beauty & Body' },
    { id: 'finance', name: 'Finance' },
  ];

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <Calculator className="h-8 w-8 text-primary mr-2" />
              <h1 className="text-2xl font-bold text-primary">
                SheCalculator
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {/* All Calculators Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary">
                  All Calculators
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80 p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Health & Fitness</h3>
                    {getCalculatorsByCategory('health-fitness').slice(0, 3).map((calc) => (
                      <Link key={calc.id} href={calc.href}>
                        <DropdownMenuItem className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary cursor-pointer">
                          {calc.name}
                        </DropdownMenuItem>
                      </Link>
                    ))}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Pregnancy & Fertility</h3>
                    {getCalculatorsByCategory('pregnancy-fertility').slice(0, 3).map((calc) => (
                      <Link key={calc.id} href={calc.href}>
                        <DropdownMenuItem className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary cursor-pointer">
                          {calc.name}
                        </DropdownMenuItem>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                  <Link href="/calculators">
                    <DropdownMenuItem className="text-primary hover:text-primary-600 font-medium text-sm cursor-pointer">
                      View All Calculators →
                    </DropdownMenuItem>
                  </Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/blog">
              <Button variant="ghost" className="text-gray-700 dark:text-gray-300 hover:text-primary">
                Blog
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost" className="text-gray-700 dark:text-gray-300 hover:text-primary">
                About
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="ghost" className="text-gray-700 dark:text-gray-300 hover:text-primary">
                Contact
              </Button>
            </Link>
          </nav>

          {/* Dark Mode Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  <Link href="/calculators" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      All Calculators
                    </Button>
                  </Link>
                  {categories.map((category) => (
                    <Link key={category.id} href={`/categories/${category.id}`} onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-sm">
                        {category.name}
                      </Button>
                    </Link>
                  ))}
                  <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      Blog
                    </Button>
                  </Link>
                  <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      About
                    </Button>
                  </Link>
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      Contact
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
