import { useParams } from 'wouter';
import SEO from '@/components/SEO';
import CalculatorCard from '@/components/CalculatorCard';
import AdSenseSlot from '@/components/AdSenseSlot';
import NotFound from './not-found';
import categories from '@/config/categories.json';
import calculators from '@/config/calculators.json';

export default function CategoryPage() {
  const { category: categorySlug } = useParams();
  
  const category = categories.find(cat => cat.slug === categorySlug);
  if (!category) {
    return <NotFound />;
  }

  const categoryCalculators = calculators.filter(calc => calc.category === category.slug);

  return (
    <>
      <SEO
        title={`${category.name} Calculators - SheCalculator`}
        description={category.description}
        keywords={`${category.name.toLowerCase()} calculators, women's ${category.name.toLowerCase()}, ${category.keywords}`}
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <div className={`w-16 h-16 ${category.iconBg} rounded-full flex items-center justify-center mr-4`}>
                <i className={`${category.icon} ${category.iconColor} text-3xl`}></i>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
                {category.name}
              </h1>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {category.description}
            </p>
          </div>

          {/* Calculators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {categoryCalculators.map((calculator) => (
              <CalculatorCard
                key={calculator.id}
                name={calculator.name}
                description={calculator.description}
                icon={calculator.icon as any}
                slug={calculator.slug}
              />
            ))}
          </div>

          {/* Category Information */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              About {category.name}
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {category.longDescription}
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Why Use Our {category.name} Calculators?
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                {category.benefits?.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fas fa-check text-green-500 mr-2 mt-1"></i>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ad Space */}
          <AdSenseSlot slot="results" />
        </div>
      </div>
    </>
  );
}
