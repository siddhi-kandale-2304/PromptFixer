import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, DollarSign, Banknote, BarChart3 } from "lucide-react";
import { formatCurrency, formatTokenCount } from "@/lib/token-calculations";

interface TokenOverviewCardsProps {
  totalTokensSaved: number;
  moneySavedUSD: number;
  moneySavedINR: number;
  efficiencyRatio: number;
}

export function TokenOverviewCards({ 
  totalTokensSaved, 
  moneySavedUSD, 
  moneySavedINR, 
  efficiencyRatio 
}: TokenOverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="token-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Tokens Saved</p>
              <p className="text-3xl font-bold text-foreground mt-2" data-testid="total-tokens-saved">
                {formatTokenCount(totalTokensSaved)}
              </p>
              <p className="text-sm text-primary mt-1">Optimized prompts</p>
            </div>
            <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="token-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Money Saved (USD)</p>
              <p className="text-3xl font-bold text-foreground mt-2" data-testid="money-saved-usd">
                {formatCurrency(moneySavedUSD, 'USD')}
              </p>
              <p className="text-sm text-primary mt-1">GPT-4.1 pricing</p>
            </div>
            <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="token-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Money Saved (INR)</p>
              <p className="text-3xl font-bold text-foreground mt-2" data-testid="money-saved-inr">
                {formatCurrency(moneySavedINR, 'INR')}
              </p>
              <p className="text-sm text-muted-foreground mt-1">@ ₹83.5 per USD</p>
            </div>
            <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
              <Banknote className="w-6 h-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="token-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Efficiency Ratio</p>
              <p className="text-3xl font-bold text-foreground mt-2" data-testid="efficiency-ratio">
                {Math.round(efficiencyRatio)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">tokens saved per $</p>
            </div>
            <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
