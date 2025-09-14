export interface TokenCalculationResult {
  tokensSaved: number;
  moneySavedUSD: number;
  moneySavedINR: number;
  efficiencyRatio: number;
  original: {
    inputTokens: number;
    outputTokens: number;
    inputCost: number;
    outputCost: number;
    totalCost: number;
  };
  optimized: {
    inputTokens: number;
    outputTokens: number;
    inputCost: number;
    outputCost: number;
    totalCost: number;
  };
}

export const PRICING = {
  INPUT_RATE: 0.005, // $0.005 per 1,000 tokens
  OUTPUT_RATE: 0.015, // $0.015 per 1,000 tokens
  USD_TO_INR: 83.5
};

export function calculateTokenSavings(
  inputTokensOriginal: number,
  outputTokensOriginal: number,
  inputTokensOptimized: number,
  outputTokensOptimized: number
): TokenCalculationResult {
  // Calculate original costs
  const inputCostOriginal = (inputTokensOriginal / 1000) * PRICING.INPUT_RATE;
  const outputCostOriginal = (outputTokensOriginal / 1000) * PRICING.OUTPUT_RATE;
  const totalCostOriginal = inputCostOriginal + outputCostOriginal;

  // Calculate optimized costs
  const inputCostOptimized = (inputTokensOptimized / 1000) * PRICING.INPUT_RATE;
  const outputCostOptimized = (outputTokensOptimized / 1000) * PRICING.OUTPUT_RATE;
  const totalCostOptimized = inputCostOptimized + outputCostOptimized;

  // Calculate savings
  const tokensSaved = (inputTokensOriginal + outputTokensOriginal) - (inputTokensOptimized + outputTokensOptimized);
  const moneySavedUSD = totalCostOriginal - totalCostOptimized;
  const moneySavedINR = moneySavedUSD * PRICING.USD_TO_INR;
  const efficiencyRatio = moneySavedUSD > 0 ? tokensSaved / moneySavedUSD : 0;

  return {
    tokensSaved,
    moneySavedUSD,
    moneySavedINR,
    efficiencyRatio,
    original: {
      inputTokens: inputTokensOriginal,
      outputTokens: outputTokensOriginal,
      inputCost: inputCostOriginal,
      outputCost: outputCostOriginal,
      totalCost: totalCostOriginal
    },
    optimized: {
      inputTokens: inputTokensOptimized,
      outputTokens: outputTokensOptimized,
      inputCost: inputCostOptimized,
      outputCost: outputCostOptimized,
      totalCost: totalCostOptimized
    }
  };
}

export function estimateTokenCount(text: string): number {
  // Simple token estimation: roughly 4 characters per token
  return Math.ceil(text.length / 4);
}

export function formatCurrency(amount: number, currency: 'USD' | 'INR' = 'USD'): string {
  const symbol = currency === 'USD' ? '$' : '₹';
  return `${symbol}${amount.toFixed(currency === 'USD' ? 4 : 2)}`;
}

export function formatTokenCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
}
