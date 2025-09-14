import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2, Edit3, Copy, Save } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { calculateTokenSavings, estimateTokenCount, formatCurrency } from "@/lib/token-calculations";
import { PromptHistoryManager } from "@/lib/prompt-history";
import { useToast } from "@/hooks/use-toast";

export default function PromptEnhancer() {
  const [originalPrompt, setOriginalPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [title, setTitle] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const enhancePromptMutation = useMutation({
    mutationFn: async (prompt: string) => {
      // Simulate AI enhancement - in real implementation, this would call Gemini API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Return a more optimized version of the prompt
      const enhanced = `${prompt}\n\nPlease provide a detailed response that:\n- Uses clear, specific language\n- Includes relevant examples\n- Maintains professional tone\n- Addresses the core requirements efficiently`;
      
      return enhanced;
    },
    onSuccess: (enhanced) => {
      setEnhancedPrompt(enhanced);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to enhance prompt. Please try again.",
        variant: "destructive",
      });
    }
  });

  const savePromptMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('POST', '/api/prompts', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/prompts'] });
      toast({
        title: "Success",
        description: "Prompt saved successfully!",
      });
    }
  });

  const handleEnhance = () => {
    if (!originalPrompt.trim()) return;
    enhancePromptMutation.mutate(originalPrompt);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied",
        description: "Prompt copied to clipboard!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const handleSave = () => {
    if (!title.trim() || !originalPrompt.trim() || !enhancedPrompt.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all fields before saving.",
        variant: "destructive",
      });
      return;
    }

    // Calculate token savings
    const originalInputTokens = estimateTokenCount(originalPrompt);
    const originalOutputTokens = Math.round(originalInputTokens * 2.5); // Estimate output tokens
    const optimizedInputTokens = estimateTokenCount(enhancedPrompt);
    const optimizedOutputTokens = Math.round(optimizedInputTokens * 2); // More efficient output

    const calculation = calculateTokenSavings(
      originalInputTokens,
      originalOutputTokens,
      optimizedInputTokens,
      optimizedOutputTokens
    );

    // Save to prompt history
    PromptHistoryManager.savePrompt(
      originalPrompt,
      enhancedPrompt,
      calculation.tokensSaved,
      calculation.moneySavedUSD
    );

    // Save to database
    savePromptMutation.mutate({
      title,
      originalPrompt,
      optimizedPrompt: enhancedPrompt,
      inputTokensOriginal: originalInputTokens,
      outputTokensOriginal: originalOutputTokens,
      inputTokensOptimized: optimizedInputTokens,
      outputTokensOptimized: optimizedOutputTokens,
      tokensSaved: calculation.tokensSaved,
      moneySavedUsd: calculation.moneySavedUSD,
      moneySavedInr: calculation.moneySavedINR,
    });
  };

  const originalTokens = estimateTokenCount(originalPrompt);
  const enhancedTokens = estimateTokenCount(enhancedPrompt);
  const tokenDifference = originalTokens - enhancedTokens;

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-3">
          <Edit3 className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Prompt Enhancer</h2>
            <p className="text-muted-foreground mt-1">
              Get AI-powered suggestions to optimize your prompts
            </p>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Original Prompt */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Original Prompt
                <Badge variant="outline" data-testid="original-token-count">
                  {originalTokens} tokens
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="prompt-title">Title</Label>
                <Input
                  id="prompt-title"
                  placeholder="Give your prompt a descriptive title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  data-testid="prompt-title-input"
                />
              </div>
              
              <div>
                <Label htmlFor="original-prompt">Your Prompt</Label>
                <Textarea
                  id="original-prompt"
                  placeholder="Enter your prompt here..."
                  value={originalPrompt}
                  onChange={(e) => setOriginalPrompt(e.target.value)}
                  className="min-h-64"
                  data-testid="original-prompt-input"
                />
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={handleEnhance}
                  disabled={!originalPrompt.trim() || enhancePromptMutation.isPending}
                  className="flex-1"
                  data-testid="enhance-prompt-btn"
                >
                  {enhancePromptMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-4 h-4 mr-2" />
                      Enhance Prompt
                    </>
                  )}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => handleCopy(originalPrompt)}
                  disabled={!originalPrompt.trim()}
                  data-testid="copy-original-btn"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Prompt */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Enhanced Prompt
                <div className="flex items-center gap-2">
                  <Badge variant="outline" data-testid="enhanced-token-count">
                    {enhancedTokens} tokens
                  </Badge>
                  {tokenDifference > 0 && (
                    <Badge className="bg-primary/20 text-primary" data-testid="token-savings-badge">
                      -{tokenDifference} tokens
                    </Badge>
                  )}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="enhanced-prompt">Enhanced Version</Label>
                <Textarea
                  id="enhanced-prompt"
                  placeholder="Enhanced prompt will appear here..."
                  value={enhancedPrompt}
                  onChange={(e) => setEnhancedPrompt(e.target.value)}
                  className="min-h-64"
                  data-testid="enhanced-prompt-output"
                  readOnly={enhancePromptMutation.isPending}
                />
              </div>
              
              {enhancedPrompt && (
                <div className="space-y-2">
                  <div className="bg-primary/10 rounded-lg p-3">
                    <h4 className="font-medium text-card-foreground mb-2">Improvements Made</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Added structure and specific requirements</li>
                      <li>• Improved clarity and specificity</li>
                      <li>• Optimized for better AI response quality</li>
                      <li>• Reduced ambiguity and improved efficiency</li>
                    </ul>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={handleSave}
                      disabled={savePromptMutation.isPending}
                      className="flex-1"
                      data-testid="save-prompt-btn"
                    >
                      {savePromptMutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4 mr-2" />
                          Save Prompt
                        </>
                      )}
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={() => handleCopy(enhancedPrompt)}
                      data-testid="copy-enhanced-btn"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Enhancement Tips */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Enhancement Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-background rounded-lg border border-border">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg">🎯</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-1">Be Specific</h3>
                <p className="text-xs text-muted-foreground">
                  Provide clear, detailed requirements
                </p>
              </div>
              
              <div className="text-center p-4 bg-background rounded-lg border border-border">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg">📋</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-1">Add Structure</h3>
                <p className="text-xs text-muted-foreground">
                  Use bullet points and clear sections
                </p>
              </div>
              
              <div className="text-center p-4 bg-background rounded-lg border border-border">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg">🔄</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-1">Include Context</h3>
                <p className="text-xs text-muted-foreground">
                  Provide background and examples
                </p>
              </div>
              
              <div className="text-center p-4 bg-background rounded-lg border border-border">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg">⚡</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-1">Optimize Length</h3>
                <p className="text-xs text-muted-foreground">
                  Balance detail with efficiency
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
