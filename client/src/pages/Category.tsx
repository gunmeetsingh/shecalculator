import { useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CalculatorCard from "@/components/CalculatorCard";
import { categories } from "@/config/categories";
import { Helmet } from "react-helmet";
import NotFound from "./not-found";

export default function Category() {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find(cat => cat.slug === slug);

  if (!category) {
    return <NotFound />;
  }

  return (
    <>
      <Helmet>
        <title>{category.name} Calculators - SheCalculator</title>
        <meta name="description" content={`${category.description}. Free, accurate calculators designed specifically for women.`} />
        <meta name="keywords" content={`${category.name.toLowerCase()}, women calculators, ${category.calculators.map(c => c.name).join(', ')}`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Card className="mb-12 overflow-hidden">
            <CardHeader className={`${category.bgColor} p-12`}>
              <div className="flex items-center justify-center text-center">
                <div>
                  <category.icon className={`${category.iconColor} h-16 w-16 mx-auto mb-4`} />
                  <CardTitle className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    {category.name}
                  </CardTitle>
                  <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
                    {category.description}
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Calculators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {category.calculators.map((calculator) => (
              <CalculatorCard
                key={calculator.slug}
                name={calculator.name}
                description={calculator.description}
                path={calculator.path}
                icon={calculator.icon}
              />
            ))}
          </div>

          {category.calculators.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 dark:text-gray-400">
                No calculators available in this category yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
