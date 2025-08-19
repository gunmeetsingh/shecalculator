export interface CalculatorResult {
  value: number | string;
  unit?: string;
  category?: string;
  interpretation?: string;
  recommendations?: string[];
}

export interface FormField {
  name: string;
  label: string;
  type: 'number' | 'select' | 'date' | 'text';
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: { value: string | number; label: string }[];
  required?: boolean;
  description?: string;
}

export interface CalculatorConfig {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
  calculateFn: (values: Record<string, any>) => CalculatorResult;
  seoContent?: {
    title: string;
    description: string;
    keywords: string;
    content: string;
  };
}
