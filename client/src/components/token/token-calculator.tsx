import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateTokenSavings, formatCurrency, type TokenCalculationResult } from "@/lib/token-calculations";

interface TokenCalculatorProps {
  onCalculationComplete?: (result: TokenCalculationResult) => void;
}

export function TokenCalculator({ onCalculationComplete }: TokenCalculatorProps) {
  const [inputs, setInputs] = useState({
    inputTokensOriginal: '',
    outputTokensOriginal: '',
    inputTokensOptimized: '',
    outputTokensOptimized: ''
  });
  
  const [result, setResult] = useState<TokenCalculationResult | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handleCalculate = () => {
    const values = {
      inputTokensOriginal: parseInt(inputs.inputTokensOriginal) || 0,
      outputTokensOriginal: parseInt(inputs.outputTokensOriginal) || 0,
      inputTokensOptimized: parseInt(inputs.inputTokensOptimized) || 0,
      outputTokensOptimized: parseInt(inputs.outputTokensOptimized) || 0,
    };

    const calculation = calculateTokenSavings(
      values.inputTokensOriginal,
      values.outputTokensOriginal,
      values.inputTokensOptimized,
      values.outputTokensOptimized
    );

    setResult(calculation);
    onCalculationComplete?.(calculation);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Token Savings Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <h4 className="font-medium text-card-foreground">Original Prompt</h4>
            <div>
              <Label htmlFor="input-tokens-original">Input Tokens</Label>
              <Input
                id="input-tokens-original"
                type="number"
                value={inputs.inputTokensOriginal}
                onChange={(e) => handleInputChange('inputTokensOriginal', e.target.value)}
                placeholder="e.g., 1250"
                data-testid="input-tokens-original"
              />
            </div>
            <div>
              <Label htmlFor="output-tokens-original">Output Tokens</Label>
              <Input
                id="output-tokens-original"
                type="number"
                value={inputs.outputTokensOriginal}
                onChange={(e) => handleInputChange('outputTokensOriginal', e.target.value)}
                placeholder="e.g., 2800"
                data-testid="output-tokens-original"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-card-foreground">Optimized Prompt</h4>
            <div>
              <Label htmlFor="input-tokens-optimized">Input Tokens</Label>
              <Input
                id="input-tokens-optimized"
                type="number"
                value={inputs.inputTokensOptimized}
                onChange={(e) => handleInputChange('inputTokensOptimized', e.target.value)}
                placeholder="e.g., 890"
                data-testid="input-tokens-optimized"
              />
            </div>
            <div>
              <Label htmlFor="output-tokens-optimized">Output Tokens</Label>
              <Input
                id="output-tokens-optimized"
                type="number"
                value={inputs.outputTokensOptimized}
                onChange={(e) => handleInputChange('outputTokensOptimized', e.target.value)}
                placeholder="e.g., 1980"
                data-testid="output-tokens-optimized"
              />
            </div>
          </div>
        </div>

        <Button 
          onClick={handleCalculate} 
          className="w-full"
          data-testid="calculate-savings-btn"
        >
          Calculate Savings
        </Button>

        {result && (
          <div className="mt-6 space-y-4">
            <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
              <h4 className="font-medium text-card-foreground mb-3">Savings Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tokens Saved</span>
                  <span className="font-semibold text-primary" data-testid="calculated-tokens-saved">
                    {result.tokensSaved}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Money Saved (USD)</span>
                  <span className="font-semibold text-primary" data-testid="calculated-money-saved-usd">
                    {formatCurrency(result.moneySavedUSD, 'USD')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Money Saved (INR)</span>
                  <span className="font-semibold text-primary" data-testid="calculated-money-saved-inr">
                    {formatCurrency(result.moneySavedINR, 'INR')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Efficiency Ratio</span>
                  <span className="font-semibold text-primary" data-testid="calculated-efficiency-ratio">
                    {Math.round(result.efficiencyRatio)} tokens/$
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
