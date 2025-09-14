import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TokenOverviewCards } from "@/components/token/token-overview-cards";
import { PromptHistoryList } from "@/components/prompt/prompt-history-list";
import { HelpCircle, Edit3, Library } from "lucide-react";
import { Link } from "wouter";
import { Prompt } from "@shared/schema";

export default function Dashboard() {
  const { data: prompts = [] } = useQuery<Prompt[]>({
    queryKey: ["/api/prompts"],
  });

  // Calculate total savings from all prompts
  const totalTokensSaved = prompts.reduce((sum: number, prompt: Prompt) => sum + (prompt.tokensSaved || 0), 0);
  const totalMoneySavedUSD = prompts.reduce((sum: number, prompt: Prompt) => sum + (prompt.moneySavedUsd || 0), 0);
  const totalMoneySavedINR = totalMoneySavedUSD * 83.5;
  const efficiencyRatio = totalMoneySavedUSD > 0 ? totalTokensSaved / totalMoneySavedUSD : 0;

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground">PromptMate Dashboard</h2>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent History */}
          <PromptHistoryList limit={4} />

          {/* Quick Tools */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Optimization Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Link href="/smart-questioning">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start h-auto p-4"
                    data-testid="quick-smart-questions"
                  >
                    <HelpCircle className="w-5 h-5 mr-3 text-primary" />
                    <div className="text-left">
                      <div className="font-medium">Smart Questions</div>
                      <div className="text-sm text-muted-foreground">
                        Generate clarifying questions to improve your prompts
                      </div>
                    </div>
                  </Button>
                </Link>

                <Link href="/prompt-enhancer">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start h-auto p-4"
                    data-testid="quick-enhance-prompt"
                  >
                    <Edit3 className="w-5 h-5 mr-3 text-primary" />
                    <div className="text-left">
                      <div className="font-medium">Enhance Prompt</div>
                      <div className="text-sm text-muted-foreground">
                        Get AI-powered suggestions to optimize your prompt
                      </div>
                    </div>
                  </Button>
                </Link>

                <Link href="/prompt-library">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start h-auto p-4"
                    data-testid="quick-browse-library"
                  >
                    <Library className="w-5 h-5 mr-3 text-primary" />
                    <div className="text-left">
                      <div className="font-medium">Browse Library</div>
                      <div className="text-sm text-muted-foreground">
                        Explore ready-made prompts for common tasks
                      </div>
                    </div>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Chart Placeholder */}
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
                  <span className="text-2xl">📈</span>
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
