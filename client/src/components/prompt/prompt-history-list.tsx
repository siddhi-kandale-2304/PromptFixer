import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PromptHistoryManager, type PromptHistoryEntry } from "@/lib/prompt-history";
import { formatCurrency } from "@/lib/token-calculations";
import { Trash2, Eye } from "lucide-react";

interface PromptHistoryListProps {
  limit?: number;
  showActions?: boolean;
}

export function PromptHistoryList({ limit, showActions = true }: PromptHistoryListProps) {
  const [history, setHistory] = useState<PromptHistoryEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<PromptHistoryEntry | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const fullHistory = PromptHistoryManager.getHistory();
    setHistory(limit ? fullHistory.slice(0, limit) : fullHistory);
  };

  const handleDelete = (id: string) => {
    PromptHistoryManager.deleteEntry(id);
    loadHistory();
  };

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  const stats = PromptHistoryManager.getStats();

  if (history.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Prompt History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">No prompts optimized yet.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start optimizing prompts to see your history here.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Prompt History</CardTitle>
          {showActions && (
            <Button variant="outline" size="sm" data-testid="view-all-history">
              View All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {history.map((entry) => (
            <div 
              key={entry.id} 
              className="bg-background rounded-lg p-4 border border-border"
              data-testid={`history-entry-${entry.id}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-card-foreground">
                    {entry.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTimeAgo(entry.timestamp)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {entry.preview}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <div className="text-right">
                    <Badge 
                      variant="secondary" 
                      className="text-xs bg-primary/20 text-primary"
                      data-testid={`tokens-saved-${entry.id}`}
                    >
                      {entry.tokensSaved > 0 ? '+' : ''}{entry.tokensSaved} tokens
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatCurrency(entry.moneySavedUSD, 'USD')} saved
                    </p>
                  </div>
                  {showActions && (
                    <div className="flex flex-col gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedEntry(entry)}
                        data-testid={`view-entry-${entry.id}`}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(entry.id)}
                        data-testid={`delete-entry-${entry.id}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
          <p className="text-sm text-card-foreground">
            <strong data-testid="total-prompts-count">{stats.total}</strong> prompts optimized, saving{' '}
            <strong className="text-primary" data-testid="total-money-saved">
              {formatCurrency(stats.totalSaved, 'USD')}
            </strong> total
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
