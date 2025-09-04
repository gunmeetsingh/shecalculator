import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/types/calculator";

interface CalculatorFormProps {
  fields: FormField[];
  onSubmit: (values: Record<string, any>) => void;
  isLoading?: boolean;
}

export default function CalculatorForm({ fields, onSubmit, isLoading }: CalculatorFormProps) {
  const [values, setValues] = useState<Record<string, any>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  const handleChange = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {fields.map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </Label>
              
              {field.description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{field.description}</p>
              )}

              {field.type === 'select' ? (
                <Select onValueChange={(value) => handleChange(field.name, value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={field.placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options?.map((option) => (
                      <SelectItem key={option.value} value={String(option.value)}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === 'date' ? (
                <Input
                  type="date"
                  id={field.name}
                  name={field.name}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-full"
                  required={field.required}
                />
              ) : (
                <Input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  placeholder={field.placeholder}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  onChange={(e) => handleChange(field.name, field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
                  className="w-full"
                  required={field.required}
                />
              )}
            </div>
          ))}
          
          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary-600 text-white py-3 font-semibold"
            disabled={isLoading}
          >
            {isLoading ? 'Calculating...' : 'Calculate'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
