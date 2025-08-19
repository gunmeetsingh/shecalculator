import { Link } from 'wouter';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface CalculatorCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  slug: string;
  iconColor?: string;
}

export default function CalculatorCard({ 
  name, 
  description, 
  icon: Icon, 
  slug, 
  iconColor = 'text-primary-500' 
}: CalculatorCardProps) {
  return (
    <Link href={`/calculators/${slug}`}>
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 group hover:border-primary-200 dark:hover:border-primary-400 cursor-pointer">
        <CardContent className="p-6 text-center h-full flex flex-col">
          <div className={`w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors duration-300`}>
            <Icon className={`h-8 w-8 ${iconColor}`} />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 flex-grow">
            {name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
