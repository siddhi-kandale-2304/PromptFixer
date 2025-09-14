import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PromptHistoryList } from "@/components/prompt/prompt-history-list";
import { PromptHistoryManager } from "@/lib/prompt-history";
import { Trash2 } from "lucide-react";

export default function PromptHistory() {
  const stats = PromptHistoryManager.getStats();

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear all prompt history? This action cannot be undone.")) {
      PromptHistoryManager.clearHistory();
      window.location.reload();
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Prompt History</h2>
            <p className="text-muted-foreground mt-1">
              View and manage all your optimized prompts
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={handleClearHistory}
              data-testid="clear-history-btn"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear History
            </Button>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Total Prompts</p>
              <p className="text-sm font-medium" data-testid="total-history-count">{stats.total}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground" data-testid="stats-total-prompts">
                  {stats.total}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Total Prompts Optimized</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary" data-testid="stats-total-savings">
                  ${stats.totalSaved.toFixed(4)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Total Money Saved</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary" data-testid="stats-avg-savings">
                  ${stats.total > 0 ? (stats.totalSaved / stats.total).toFixed(4) : '0.0000'}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Average Savings per Prompt</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Full History */}
        <PromptHistoryList showActions={true} />
      </div>
    </div>
  );
}
