import { useState } from "react";
import SEO from "@/components/SEO";
import CalculatorForm from "@/components/CalculatorForm";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Share2, FileText } from "lucide-react";
import { calculateMaternityLeavePay } from "@/lib/calculations";
import { FormField } from "@/types/calculator";

const fields: FormField[] = [
  {
    name: "annualSalary",
    label: "Annual Salary",
    type: "number",
    placeholder: "Enter your annual salary",
    min: 1,
    step: 1,
    required: true,
    description: "Your gross annual salary before taxes",
  },
  {
    name: "leaveWeeks",
    label: "Leave Duration (weeks)",
    type: "number",
    placeholder: "12",
    min: 1,
    max: 52,
    required: true,
    description: "How many weeks of maternity leave you plan to take",
  },
  {
    name: "employmentState",
    label: "Employment State",
    type: "select",
    options: [
      { value: "california", label: "California" },
      { value: "new york", label: "New York" },
      { value: "new jersey", label: "New Jersey" },
      { value: "rhode island", label: "Rhode Island" },
      { value: "massachusetts", label: "Massachusetts" },
      { value: "connecticut", label: "Connecticut" },
      { value: "maryland", label: "Maryland" },
      { value: "oregon", label: "Oregon" },
      { value: "washington", label: "Washington" },
      { value: "other", label: "Other State" },
    ],
    required: true,
    description: "State where you are employed (affects benefit eligibility)",
  },
  {
    name: "hasEmployerBenefits",
    label: "Does your employer provide maternity benefits?",
    type: "select",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "unsure", label: "Not sure" },
    ],
    required: true,
  },
  {
    name: "employerPayPercentage",
    label: "Employer Benefit Percentage (if known)",
    type: "number",
    placeholder: "50",
    min: 0,
    max: 100,
    required: false,
    description: "Percentage of salary your employer covers during leave",
  },
];

export default function MaternityLeavePayCalculator() {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Phase 4: Export functionality
  const exportToPDF = () => {
    if (!result) return;

    const printContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h1 style="color: #2563eb; margin-bottom: 20px;">Maternity Leave Pay Report</h1>
        <div style="margin-bottom: 20px;">
          <h2 style="color: #374151; font-size: 18px;">Basic Information</h2>
          <p><strong>Annual Salary:</strong> $${(result.weeklySalary * 52).toLocaleString()}</p>
          <p><strong>Leave Duration:</strong> ${result.leaveWeeks || Math.round(result.totalLeavePay / result.weeklySalary)} weeks</p>
          <p><strong>State:</strong> ${result.stateName}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
          <h2 style="color: #374151; font-size: 18px;">Benefits Summary</h2>
          <p><strong>Total Leave Pay:</strong> $${result.totalLeavePay.toLocaleString()}</p>
          <p><strong>Income Replacement Rate:</strong> ${result.replacementRate}%</p>
          <p><strong>Income Gap:</strong> $${result.incomeGap.toLocaleString()}</p>
        </div>

        ${
          result.taxImpact
            ? `
        <div style="margin-bottom: 20px;">
          <h2 style="color: #374151; font-size: 18px;">Tax Impact Analysis</h2>
          <p><strong>Estimated Taxes:</strong> $${result.taxImpact.estimatedTaxes.toLocaleString()}</p>
          <p><strong>After-Tax Benefits:</strong> $${result.taxImpact.afterTaxBenefits.toLocaleString()}</p>
          <p><strong>After-Tax Gap:</strong> $${result.taxImpact.afterTaxGap.toLocaleString()}</p>
        </div>
        `
            : ""
        }

        <div style="margin-top: 30px;">
          <h2 style="color: #374151; font-size: 18px;">Recommendations</h2>
          <ul>
            ${result.recommendations.map((rec: string) => `<li style="margin-bottom: 8px;">${rec}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const exportToText = () => {
    if (!result) return;

    const textContent = `
MATERNITY LEAVE PAY REPORT
==========================

Basic Information:
- Annual Salary: $${(result.weeklySalary * 52).toLocaleString()}
- Leave Duration: ${result.leaveWeeks || Math.round(result.totalLeavePay / result.weeklySalary)} weeks
- State: ${result.stateName}

Benefits Summary:
- Total Leave Pay: $${result.totalLeavePay.toLocaleString()}
- Income Replacement Rate: ${result.replacementRate}%
- Income Gap: $${result.incomeGap.toLocaleString()}

${
  result.taxImpact
    ? `
Tax Impact Analysis:
- Estimated Taxes: $${result.taxImpact.estimatedTaxes.toLocaleString()}
- After-Tax Benefits: $${result.taxImpact.afterTaxBenefits.toLocaleString()}
- After-Tax Gap: $${result.taxImpact.afterTaxGap.toLocaleString()}
`
    : ""
}

${
  result.savingsPlanning
    ? `
Savings Planning:
- Monthly Savings Needed: $${result.savingsPlanning.monthlySavingsNeeded.toLocaleString()}
- Emergency Fund Goal: $${result.savingsPlanning.emergencyFundNeeded.toLocaleString()}
`
    : ""
}

Recommendations:
${result.recommendations.map((rec: string, index: number) => `${index + 1}. ${rec}`).join("\n")}

Generated by SheCalculator
    `;

    const blob = new Blob([textContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "maternity-leave-report.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const shareResults = () => {
    if (!result) return;

    const shareText = `My Maternity Leave Financial Plan:\n- Total Leave Pay: $${result.totalLeavePay.toLocaleString()}\n- Income Replacement: ${result.replacementRate}%\n- Monthly Savings Needed: $${result.savingsPlanning?.monthlySavingsNeeded || 0}\n\nCalculated with SheCalculator`;

    if (navigator.share) {
      navigator.share({
        title: "My Maternity Leave Financial Plan",
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        alert("Results copied to clipboard!");
      });
    }
  };

  const handleCalculate = async (values: Record<string, any>) => {
    setIsLoading(true);

    try {
      const maternityResult = calculateMaternityLeavePay(
        values.annualSalary,
        values.leaveWeeks,
        values.employmentState,
        values.hasEmployerBenefits === "yes",
        values.employerPayPercentage || 0,
      );

      setResult(maternityResult);
    } catch (error) {
      console.error("Error calculating maternity leave pay:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Maternity Leave Pay Calculator for Women - Plan Your Benefits"
        description="Calculate your maternity leave benefits and expected income during pregnancy leave. Get personalized estimates for state benefits and employer coverage."
        keywords="maternity leave calculator, maternity pay, pregnancy benefits, state disability, family leave benefits"
      />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Maternity Leave Pay Calculator
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Calculate your maternity leave benefits and expected income to
              plan financially for your pregnancy leave period.
            </p>
          </div>

          <CalculatorForm
            fields={fields}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {result && (
            <div className="mt-8 space-y-6">
              {/* Phase 4: Export Actions Bar */}
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-100 dark:from-blue-900 dark:to-indigo-800 border-0">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-1">
                        Export Your Results
                      </h3>
                      <p className="text-sm text-blue-600 dark:text-blue-300">
                        Save or share your maternity leave financial plan
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button
                        onClick={exportToPDF}
                        variant="outline"
                        className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-800"
                        data-testid="button-export-pdf"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Print PDF
                      </Button>
                      <Button
                        onClick={exportToText}
                        variant="outline"
                        className="border-green-300 text-green-700 hover:bg-green-100 dark:border-green-600 dark:text-green-300 dark:hover:bg-green-800"
                        data-testid="button-export-text"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Report
                      </Button>
                      <Button
                        onClick={shareResults}
                        variant="outline"
                        className="border-purple-300 text-purple-700 hover:bg-purple-100 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-800"
                        data-testid="button-share"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
              {/* Eligibility Status */}
              {result.eligibilityIssues &&
                result.eligibilityIssues.length > 0 && (
                  <Card className="border-yellow-200 dark:border-yellow-700">
                    <CardContent className="p-6">
                      <h4 className="text-xl font-bold text-yellow-800 dark:text-yellow-200 mb-4 flex items-center">
                        <span className="mr-2">⚠️</span> Eligibility
                        Requirements
                      </h4>
                      <div className="bg-yellow-50 dark:bg-yellow-900 rounded-lg p-4">
                        <ul className="space-y-2">
                          {result.eligibilityIssues.map(
                            (issue: string, index: number) => (
                              <li
                                key={index}
                                className="text-yellow-700 dark:text-yellow-300 flex items-start"
                              >
                                <span className="mr-2">•</span>
                                <span>{issue}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                )}

              {/* State Program Details */}
              {result.programDetails && result.programDetails.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                      {result.stateName} Programs Available
                    </h4>
                    <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-4">
                      <ul className="space-y-2">
                        {result.programDetails.map(
                          (detail: string, index: number) => (
                            <li
                              key={index}
                              className="text-blue-700 dark:text-blue-300 flex items-start"
                            >
                              <span className="mr-2">•</span>
                              <span>{detail}</span>
                            </li>
                          ),
                        )}
                      </ul>
                      {result.waitingPeriod > 0 && (
                        <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-700">
                          <p className="text-sm text-blue-600 dark:text-blue-400">
                            <strong>Waiting Period:</strong>{" "}
                            {result.waitingPeriod} days after filing claim
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Main Benefits Summary */}
              <Card
                className={`bg-gradient-to-r ${result.isEligible ? "from-emerald-50 to-green-100 dark:from-emerald-900 dark:to-green-800" : "from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700"} border-0`}
              >
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 text-center mb-6">
                    Your Maternity Leave Benefits Summary
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Total Leave Pay
                      </h4>
                      <p
                        className={`text-3xl font-bold ${result.isEligible ? "text-emerald-600 dark:text-emerald-400" : "text-gray-600 dark:text-gray-400"}`}
                      >
                        ${result.totalLeavePay.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        For {result.leaveWeeks} weeks
                      </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Income Replacement
                      </h4>
                      <p
                        className={`text-3xl font-bold ${result.isEligible ? "text-blue-600 dark:text-blue-400" : "text-gray-600 dark:text-gray-400"}`}
                      >
                        {result.replacementRate}%
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        of your regular salary
                      </p>
                    </div>
                  </div>

                  {!result.isEligible && (
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Benefits shown assume eligibility requirements are met
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Weekly Breakdown */}
              <Card>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                    Weekly Benefit Breakdown
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Regular Weekly Pay
                      </h5>
                      <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                        ${result.weeklySalary.toLocaleString()}
                      </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        State Benefits
                      </h5>
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        ${result.stateWeeklyBenefit.toLocaleString()}
                      </p>
                      {result.stateBenefitRate > 0 && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {result.stateBenefitRate}% of wages
                        </p>
                      )}
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center">
                      <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Employer Benefits
                      </h5>
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        ${result.employerWeeklyBenefit.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Gap Analysis */}
              {result.incomeGap > 0 && (
                <Card>
                  <CardContent className="p-8">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                      Financial Planning
                    </h4>
                    <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
                      <h5 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                        Income Gap
                      </h5>
                      <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                        ${result.incomeGap.toLocaleString()}
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        This is the difference between your regular income and
                        maternity benefits during your leave period.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Phase 3: Tax Impact Analysis */}
              {result.taxImpact && (
                <Card className="border-orange-200 dark:border-orange-700">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-orange-800 dark:text-orange-200 mb-4 flex items-center">
                      <span className="mr-2">📊</span> Tax Impact Analysis
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-4 text-center">
                        <p className="text-sm text-orange-600 dark:text-orange-300 mb-1">
                          Estimated Taxes
                        </p>
                        <p className="text-2xl font-bold text-orange-800 dark:text-orange-200">
                          ${result.taxImpact.estimatedTaxes.toLocaleString()}
                        </p>
                        <p className="text-xs text-orange-500 dark:text-orange-400">
                          {result.taxImpact.taxRate}% tax rate
                        </p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4 text-center">
                        <p className="text-sm text-green-600 dark:text-green-300 mb-1">
                          After-Tax Benefits
                        </p>
                        <p className="text-2xl font-bold text-green-800 dark:text-green-200">
                          ${result.taxImpact.afterTaxBenefits.toLocaleString()}
                        </p>
                        <p className="text-xs text-green-500 dark:text-green-400">
                          Take-home amount
                        </p>
                      </div>
                      <div className="bg-red-50 dark:bg-red-900 rounded-lg p-4 text-center">
                        <p className="text-sm text-red-600 dark:text-red-300 mb-1">
                          After-Tax Gap
                        </p>
                        <p className="text-2xl font-bold text-red-800 dark:text-red-200">
                          ${result.taxImpact.afterTaxGap.toLocaleString()}
                        </p>
                        <p className="text-xs text-red-500 dark:text-red-400">
                          Need to save
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Phase 3: Savings Planning */}
              {result.savingsPlanning && (
                <Card className="border-green-200 dark:border-green-700">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-green-800 dark:text-green-200 mb-4 flex items-center">
                      <span className="mr-2">💰</span> Savings Planning
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                          Pre-Leave Savings Goals
                        </h5>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900 rounded">
                            <span className="text-green-700 dark:text-green-300">
                              Monthly Savings Needed
                            </span>
                            <span className="font-bold text-green-800 dark:text-green-200">
                              $
                              {result.savingsPlanning.monthlySavingsNeeded.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900 rounded">
                            <span className="text-blue-700 dark:text-blue-300">
                              Emergency Fund Goal
                            </span>
                            <span className="font-bold text-blue-800 dark:text-blue-200">
                              $
                              {result.savingsPlanning.emergencyFundNeeded.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                          Savings Timeline
                        </h5>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                          <p className="text-gray-600 dark:text-gray-400 mb-2">
                            Start saving{" "}
                            <strong>
                              {result.savingsPlanning.monthsToSave} months
                            </strong>{" "}
                            before your leave begins.
                          </p>
                          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: "100%" }}
                            ></div>
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                            Consistent monthly savings will ensure you're
                            financially prepared.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Phase 3: Scenario Comparison */}
              {result.scenarios && result.scenarios.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
                      <span className="mr-2">📈</span> Leave Duration Comparison
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b border-gray-200 dark:border-gray-700">
                            <th className="text-left p-3 font-semibold text-gray-900 dark:text-gray-100">
                              Leave Duration
                            </th>
                            <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">
                              Total Benefits
                            </th>
                            <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">
                              After-Tax Gap
                            </th>
                            <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">
                              Replacement Rate
                            </th>
                            <th className="text-right p-3 font-semibold text-gray-900 dark:text-gray-100">
                              Monthly Savings
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.scenarios.map(
                            (scenario: any, index: number) => (
                              <tr
                                key={index}
                                className="border-b border-gray-100 dark:border-gray-800"
                              >
                                <td className="p-3 font-medium text-gray-900 dark:text-gray-100">
                                  {scenario.weeks} weeks
                                </td>
                                <td className="p-3 text-right font-medium text-gray-900 dark:text-gray-100">
                                  ${scenario.totalBenefits.toLocaleString()}
                                </td>
                                <td className="p-3 text-right font-medium text-red-600 dark:text-red-400">
                                  ${scenario.afterTaxGap.toLocaleString()}
                                </td>
                                <td className="p-3 text-right font-medium text-green-600 dark:text-green-400">
                                  {scenario.replacementRate}%
                                </td>
                                <td className="p-3 text-right font-medium text-blue-600 dark:text-blue-400">
                                  $
                                  {scenario.monthlySavingsRequired.toLocaleString()}
                                </td>
                              </tr>
                            ),
                          )}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                      Compare different leave durations to find the right
                      balance for your family and finances.
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Recommendations */}
              {result.recommendations && (
                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                      Recommendations
                    </h4>
                    <ul className="space-y-2">
                      {result.recommendations.map(
                        (rec: string, index: number) => (
                          <li key={index} className="flex items-start">
                            <span className="text-emerald-500 mr-2 mt-1">
                              •
                            </span>
                            <span className="text-gray-600 dark:text-gray-400">
                              {rec}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          <div className="mt-16 prose prose-lg max-w-none dark:prose-invert">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Understanding Maternity Leave Benefits
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      State Programs
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Nine states plus D.C. currently offer paid family leave
                      programs with varying benefit structures:
                    </p>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2 text-sm">
                      <li>
                        <strong>California:</strong> SDI + PFL up to 60% of
                        wages
                      </li>
                      <li>
                        <strong>New York:</strong> PFL up to 67% of wages, 12
                        weeks
                      </li>
                      <li>
                        <strong>New Jersey:</strong> FLI up to 85% of wages, 12
                        weeks
                      </li>
                      <li>
                        <strong>Rhode Island:</strong> TDI + TCI up to 60% of
                        wages
                      </li>
                      <li>
                        <strong>Massachusetts:</strong> PFML up to 50% of wages
                      </li>
                      <li>
                        <strong>Connecticut:</strong> CTPFML up to 95% of wages
                      </li>
                      <li>
                        <strong>Maryland:</strong> PFML up to 90% of wages
                      </li>
                      <li>
                        <strong>Oregon:</strong> PFML up to 100% of wages
                      </li>
                      <li>
                        <strong>Washington:</strong> PFML up to 90% of wages
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Planning Tips
                    </h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-2">
                      <li>
                        • Verify eligibility requirements including minimum
                        earnings and work history
                      </li>
                      <li>
                        • Check if your employer coordinates with state benefits
                      </li>
                      <li>
                        • Apply early - some states require 30+ days advance
                        notice
                      </li>
                      <li>
                        • Understand waiting periods and when benefits begin
                      </li>
                      <li>
                        • Plan for both disability and family leave phases
                      </li>
                      <li>• Keep detailed records of wages and employment</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      <strong>Note:</strong> This calculator provides estimates
                      based on 2024 state program rules and includes eligibility
                      verification. Actual benefits depend on your specific
                      employment situation, wage history, and contribution to
                      state programs. Always verify details with your state's
                      department of labor and employer HR department before
                      making financial decisions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
