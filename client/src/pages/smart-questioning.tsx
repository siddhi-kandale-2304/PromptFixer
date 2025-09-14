import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, HelpCircle } from "lucide-react";

export default function SmartQuestioning() {
  const [prompt, setPrompt] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateQuestions = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    
    // Simulate API call - in real implementation, this would call Gemini API
    setTimeout(() => {
      const sampleQuestions = [
        "What specific tone or style should the output have?",
        "Who is the target audience for this content?",
        "What format should the final output be in?",
        "Are there any specific constraints or requirements?",
        "What examples or references should be considered?",
        "How detailed should the response be?",
        "What is the intended use case for this output?",
        "Are there any specific keywords or terms to include or avoid?"
      ];
      
      const randomQuestions = sampleQuestions
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
      
      setQuestions(randomQuestions);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Smart Questioning</h2>
            <p className="text-muted-foreground mt-1">
              Generate clarifying questions to improve your prompts
            </p>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Enter Your Initial Prompt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="initial-prompt">Your Prompt</Label>
              <Textarea
                id="initial-prompt"
                placeholder="Enter your initial prompt here. The system will generate clarifying questions to help you refine it..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-32"
                data-testid="initial-prompt-input"
              />
            </div>
            
            <Button 
              onClick={generateQuestions}
              disabled={!prompt.trim() || isLoading}
              className="w-full"
              data-testid="generate-questions-btn"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Questions...
                </>
              ) : (
                'Generate Clarifying Questions'
              )}
            </Button>
          </CardContent>
        </Card>

        {questions.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Clarifying Questions</CardTitle>
              <p className="text-sm text-muted-foreground">
                Answer these questions to improve your prompt's effectiveness
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {questions.map((question, index) => (
                  <div 
                    key={index} 
                    className="p-4 bg-background rounded-lg border border-border"
                    data-testid={`question-${index}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                        {index + 1}
                      </span>
                      <p className="text-card-foreground">{question}</p>
                    </div>
                    <Textarea
                      placeholder="Your answer..."
                      className="mt-3"
                      data-testid={`answer-${index}`}
                    />
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-border">
                <Button className="w-full" data-testid="create-enhanced-prompt">
                  Create Enhanced Prompt
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>How Smart Questioning Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🤔</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-2">1. Analyze</h3>
                <p className="text-sm text-muted-foreground">
                  AI analyzes your prompt to identify areas that need clarification
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">❓</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-2">2. Question</h3>
                <p className="text-sm text-muted-foreground">
                  Generates targeted questions to gather missing context and details
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="font-medium text-card-foreground mb-2">3. Enhance</h3>
                <p className="text-sm text-muted-foreground">
                  Creates an improved prompt based on your answers
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
