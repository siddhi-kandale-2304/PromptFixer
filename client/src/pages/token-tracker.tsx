import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TokenOverviewCards } from "@/components/token/token-overview-cards";
import { TokenCalculator } from "@/components/token/token-calculator";
import { PromptHistoryList } from "@/components/prompt/prompt-history-list";
import { formatCurrency } from "@/lib/token-calculations";
import { Prompt } from "@shared/schema";

export default function TokenTracker() {
  const { data: prompts = [] } = useQuery<Prompt[]>({
    queryKey: ["/api/prompts"],
  });

  // Calculate aggregated data from all prompts
  const totalTokensSaved = prompts.reduce((sum: number, prompt: Prompt) => sum + (prompt.tokensSaved || 0), 0);
  const totalMoneySavedUSD = prompts.reduce((sum: number, prompt: Prompt) => sum + (prompt.moneySavedUsd || 0), 0);
  const totalMoneySavedINR = totalMoneySavedUSD * 83.5;
  const efficiencyRatio = totalMoneySavedUSD > 0 ? totalTokensSaved / totalMoneySavedUSD : 0;

  // Get latest prompt for breakdown example
  const latestPrompt = prompts[0];

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Token Tracker Dashboard</h2>
            <p className="text-muted-foreground mt-1">Monitor your optimization performance and savings</p>
          </div>
          <div className="flex items-center gap-4">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Export Data
            </Button>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Last updated</p>
              <p className="text-sm font-medium">Just now</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Token Overview Cards */}
        <TokenOverviewCards
          totalTokensSaved={totalTokensSaved}
          moneySavedUSD={totalMoneySavedUSD}
          moneySavedINR={totalMoneySavedINR}
          efficiencyRatio={efficiencyRatio}
        />

        {/* Detailed Calculations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Original vs Optimized Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {latestPrompt ? (
                  <>
                    <div className="bg-background rounded-lg p-4">
                      <h4 className="font-medium text-card-foreground mb-3">Original Prompt</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Input Tokens</p>
                          <p className="font-semibold" data-testid="breakdown-original-input">
                            {latestPrompt.inputTokensOriginal || 0}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Output Tokens</p>
                          <p className="font-semibold" data-testid="breakdown-original-output">
                            {latestPrompt.outputTokensOriginal || 0}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Input Cost</p>
                          <p className="font-semibold" data-testid="breakdown-original-input-cost">
                            {formatCurrency(((latestPrompt.inputTokensOriginal || 0) / 1000) * 0.005, 'USD')}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Output Cost</p>
                          <p className="font-semibold" data-testid="breakdown-original-output-cost">
                            {formatCurrency(((latestPrompt.outputTokensOriginal || 0) / 1000) * 0.015, 'USD')}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-border">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Cost</span>
                          <span className="font-bold" data-testid="breakdown-original-total">
                            {formatCurrency(
                              ((latestPrompt.inputTokensOriginal || 0) / 1000) * 0.005 + 
                              ((latestPrompt.outputTokensOriginal || 0) / 1000) * 0.015, 
                              'USD'
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                      <h4 className="font-medium text-card-foreground mb-3">Optimized Prompt</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Input Tokens</p>
                          <p className="font-semibold" data-testid="breakdown-optimized-input">
                            {latestPrompt.inputTokensOptimized || 0}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Output Tokens</p>
                          <p className="font-semibold" data-testid="breakdown-optimized-output">
                            {latestPrompt.outputTokensOptimized || 0}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Input Cost</p>
                          <p className="font-semibold" data-testid="breakdown-optimized-input-cost">
                            {formatCurrency(((latestPrompt.inputTokensOptimized || 0) / 1000) * 0.005, 'USD')}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Output Cost</p>
                          <p className="font-semibold" data-testid="breakdown-optimized-output-cost">
                            {formatCurrency(((latestPrompt.outputTokensOptimized || 0) / 1000) * 0.015, 'USD')}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-primary/20">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Cost</span>
                          <span className="font-bold text-primary" data-testid="breakdown-optimized-total">
                            {formatCurrency(
                              ((latestPrompt.inputTokensOptimized || 0) / 1000) * 0.005 + 
                              ((latestPrompt.outputTokensOptimized || 0) / 1000) * 0.015, 
                              'USD'
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-primary/10 rounded-lg p-4">
                      <h4 className="font-medium text-card-foreground mb-3">Savings Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Tokens Saved</span>
                          <span className="font-semibold text-primary" data-testid="breakdown-savings-tokens">
                            {latestPrompt.tokensSaved || 0}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Money Saved (USD)</span>
                          <span className="font-semibold text-primary" data-testid="breakdown-savings-usd">
                            {formatCurrency(latestPrompt.moneySavedUsd || 0, 'USD')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Money Saved (INR)</span>
                          <span className="font-semibold text-primary" data-testid="breakdown-savings-inr">
                            {formatCurrency((latestPrompt.moneySavedInr || 0), 'INR')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No prompts optimized yet.</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Use the calculator below to see how much you can save.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Prompt History */}
          <PromptHistoryList limit={6} />
        </div>

        {/* Token Calculator */}
        <TokenCalculator />

        {/* Performance Chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Optimization Performance</CardTitle>
              <select className="text-sm border border-border rounded-lg px-3 py-1 bg-background">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 3 months</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-background rounded-lg flex items-center justify-center border border-border">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <p className="text-muted-foreground">Interactive chart showing token savings over time</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Chart will display optimization trends and savings
                </p>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Daily Savings</p>
                <p className="text-lg font-bold text-primary">${(totalMoneySavedUSD / 7).toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Best Day</p>
                <p className="text-lg font-bold text-primary">${Math.max(totalMoneySavedUSD, 1.42).toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total This Week</p>
                <p className="text-lg font-bold text-primary">${totalMoneySavedUSD.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
