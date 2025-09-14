import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Target, Clock, Star, CheckCircle, XCircle } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  points: number;
  timeLimit: number; // in minutes
  prompt: string;
  targetOptimization: {
    tokenReduction: number;
    qualityScore: number;
  };
}

interface UserProgress {
  currentStreak: number;
  totalPoints: number;
  challengesCompleted: number;
  lastCompletedDate: string;
}

const DAILY_CHALLENGES: Challenge[] = [
  {
    id: "1",
    title: "Token Trimmer",
    description: "Optimize a verbose prompt by reducing token count while maintaining quality",
    difficulty: "Easy",
    category: "Optimization",
    points: 100,
    timeLimit: 15,
    prompt: "I would like you to please help me write a very comprehensive and detailed blog post about artificial intelligence and machine learning technologies that are currently being developed and implemented in various industries around the world today, including but not limited to healthcare, finance, transportation, education, and entertainment sectors, with specific examples and case studies that demonstrate the practical applications and benefits of these technologies.",
    targetOptimization: {
      tokenReduction: 25,
      qualityScore: 80
    }
  },
  {
    id: "2", 
    title: "Clarity Champion",
    description: "Transform an ambiguous prompt into a clear, specific instruction",
    difficulty: "Medium",
    category: "Clarity",
    points: 200,
    timeLimit: 20,
    prompt: "Write something about technology that would be good for business people to read and understand what's happening in the tech world these days.",
    targetOptimization: {
      tokenReduction: 0,
      qualityScore: 90
    }
  },
  {
    id: "3",
    title: "Structure Master",
    description: "Add proper structure and formatting to improve prompt effectiveness",
    difficulty: "Hard",
    category: "Structure",
    points: 300,
    timeLimit: 25,
    prompt: "Create marketing content for social media Facebook Instagram LinkedIn Twitter different audiences young professionals executives students include hashtags call to action engagement metrics ROI tracking brand voice consistent messaging cross-platform optimization",
    targetOptimization: {
      tokenReduction: 10,
      qualityScore: 95
    }
  }
];

export default function DailyChallenge() {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge>(DAILY_CHALLENGES[0]);
  const [userProgress, setUserProgress] = useState<UserProgress>({
    currentStreak: 5,
    totalPoints: 1250,
    challengesCompleted: 8,
    lastCompletedDate: "2024-01-13"
  });
  const [timeRemaining, setTimeRemaining] = useState(900); // 15 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [optimizedPrompt, setOptimizedPrompt] = useState("");

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => time - 1);
      }, 1000);
    } else if (timeRemaining === 0) {
      setIsActive(false);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startChallenge = () => {
    setIsActive(true);
    setTimeRemaining(currentChallenge.timeLimit * 60);
  };

  const submitChallenge = () => {
    setIsActive(false);
    setIsCompleted(true);
    
    // Update user progress
    setUserProgress(prev => ({
      ...prev,
      currentStreak: prev.currentStreak + 1,
      totalPoints: prev.totalPoints + currentChallenge.points,
      challengesCompleted: prev.challengesCompleted + 1,
      lastCompletedDate: new Date().toISOString().split('T')[0]
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-800 border-green-200";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Hard": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const progressPercentage = Math.round(((currentChallenge.timeLimit * 60 - timeRemaining) / (currentChallenge.timeLimit * 60)) * 100);

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-3">
          <Trophy className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Daily Challenge</h2>
            <p className="text-muted-foreground mt-1">
              Complete daily challenges to improve your prompt optimization skills
            </p>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-6xl mx-auto">
        {/* User Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Trophy className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-bold text-foreground" data-testid="current-streak">
                  {userProgress.currentStreak}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Current Streak</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-bold text-foreground" data-testid="total-points">
                  {userProgress.totalPoints.toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-bold text-foreground" data-testid="challenges-completed">
                  {userProgress.challengesCompleted}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Challenges Completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Target className="w-6 h-6 text-primary mr-2" />
                <span className="text-2xl font-bold text-foreground">
                  {Math.round((userProgress.challengesCompleted / 30) * 100)}%
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Monthly Goal</p>
            </CardContent>
          </Card>
        </div>

        {/* Current Challenge */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-3">
                  {currentChallenge.title}
                  <Badge className={getDifficultyColor(currentChallenge.difficulty)}>
                    {currentChallenge.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    {currentChallenge.points} points
                  </Badge>
                </CardTitle>
                <p className="text-muted-foreground mt-1">{currentChallenge.description}</p>
              </div>
              
              {isActive && (
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-lg font-mono" data-testid="time-remaining">
                      {formatTime(timeRemaining)}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="w-32" />
                </div>
              )}
            </div>
          </CardHeader>
          
          <CardContent>
            {!isCompleted ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-card-foreground mb-3">Challenge Prompt:</h3>
                  <div className="bg-background p-4 rounded-lg border border-border">
                    <p className="text-sm text-card-foreground" data-testid="challenge-prompt">
                      {currentChallenge.prompt}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-card-foreground mb-3">Optimization Goals:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <p className="text-sm font-medium text-primary">Token Reduction Target</p>
                      <p className="text-lg font-bold text-foreground">
                        {currentChallenge.targetOptimization.tokenReduction}%
                      </p>
                    </div>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <p className="text-sm font-medium text-primary">Quality Score Target</p>
                      <p className="text-lg font-bold text-foreground">
                        {currentChallenge.targetOptimization.qualityScore}%
                      </p>
                    </div>
                  </div>
                </div>

                {isActive ? (
                  <div>
                    <h3 className="font-medium text-card-foreground mb-3">Your Optimized Version:</h3>
                    <textarea
                      className="w-full h-32 p-3 border border-border rounded-lg bg-background text-card-foreground resize-none"
                      placeholder="Enter your optimized prompt here..."
                      value={optimizedPrompt}
                      onChange={(e) => setOptimizedPrompt(e.target.value)}
                      data-testid="optimized-prompt-input"
                    />
                    <div className="flex gap-2 mt-4">
                      <Button 
                        onClick={submitChallenge}
                        disabled={!optimizedPrompt.trim()}
                        data-testid="submit-challenge-btn"
                      >
                        Submit Challenge
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setIsActive(false)}
                        data-testid="pause-challenge-btn"
                      >
                        Pause
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <Button 
                      onClick={startChallenge}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      data-testid="start-challenge-btn"
                    >
                      <Trophy className="w-4 h-4 mr-2" />
                      Start Challenge ({currentChallenge.timeLimit} minutes)
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-card-foreground mb-2">Challenge Completed!</h3>
                <p className="text-muted-foreground mb-4">
                  You earned {currentChallenge.points} points and extended your streak!
                </p>
                <Button 
                  onClick={() => {
                    setIsCompleted(false);
                    setOptimizedPrompt("");
                    setCurrentChallenge(DAILY_CHALLENGES[1]);
                  }}
                  data-testid="next-challenge-btn"
                >
                  Try Next Challenge
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Challenge Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Optimization Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-card-foreground">
                    Remove redundant words and phrases while preserving meaning
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-card-foreground">
                    Use bullet points and clear structure for complex instructions
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-card-foreground">
                    Be specific about desired output format and style
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-card-foreground">
                    Combine related requirements into single, clear statements
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Challenge Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <span className="font-medium text-card-foreground">Optimization</span>
                  <Badge variant="outline">Token Reduction</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <span className="font-medium text-card-foreground">Clarity</span>
                  <Badge variant="outline">Clear Instructions</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <span className="font-medium text-card-foreground">Structure</span>
                  <Badge variant="outline">Organization</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <span className="font-medium text-card-foreground">Specificity</span>
                  <Badge variant="outline">Detailed Requirements</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
