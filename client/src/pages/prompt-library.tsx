import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Library, Search, Copy, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PROMPT_CATEGORIES = [
  "All",
  "Content Creation",
  "Code & Development",
  "Business & Marketing",
  "Education & Training",
  "Creative Writing",
  "Data Analysis",
  "Research & Analysis"
];

const SAMPLE_PROMPTS = [
  {
    id: "1",
    title: "Blog Post Writer",
    category: "Content Creation",
    description: "Create engaging blog posts on any topic with proper structure and SEO optimization",
    prompt: "Write a comprehensive blog post about [TOPIC]. Include:\n• An engaging introduction that hooks the reader\n• 3-5 main sections with subheadings\n• Practical examples and actionable tips\n• A compelling conclusion with call-to-action\n• SEO-optimized content with relevant keywords\n• Target length: 1000-1500 words\n• Tone: Professional yet conversational",
    tags: ["blogging", "content", "seo"],
    rating: 4.8,
    uses: 1254
  },
  {
    id: "2",
    title: "Code Review Assistant",
    category: "Code & Development",
    description: "Comprehensive code review with suggestions for improvements",
    prompt: "Please review the following code and provide:\n• Code quality assessment\n• Potential bugs or security issues\n• Performance optimization suggestions\n• Best practices recommendations\n• Refactoring opportunities\n• Documentation improvements\n\nCode to review:\n[INSERT CODE HERE]\n\nLanguage: [PROGRAMMING LANGUAGE]\nContext: [PROJECT CONTEXT]",
    tags: ["programming", "review", "debugging"],
    rating: 4.9,
    uses: 892
  },
  {
    id: "3",
    title: "Social Media Content Creator",
    category: "Business & Marketing",
    description: "Generate engaging social media posts for various platforms",
    prompt: "Create social media content for [PLATFORM] about [TOPIC/PRODUCT]. Include:\n• Platform-optimized format and length\n• Engaging hook in the first line\n• Relevant hashtags (5-10 for Instagram, 2-3 for LinkedIn)\n• Call-to-action that drives engagement\n• Tone: [BRAND VOICE]\n• Target audience: [AUDIENCE DESCRIPTION]\n• Visual suggestions for accompanying images/videos",
    tags: ["social media", "marketing", "engagement"],
    rating: 4.7,
    uses: 2103
  },
  {
    id: "4",
    title: "Research Paper Analyzer",
    category: "Research & Analysis",
    description: "Analyze and summarize academic papers with key insights",
    prompt: "Analyze the following research paper and provide:\n• Executive summary (200 words)\n• Key findings and conclusions\n• Methodology analysis\n• Strengths and limitations\n• Practical implications\n• Suggestions for future research\n• Citation information\n\nPaper: [PASTE PAPER CONTENT OR URL]\nFocus area: [SPECIFIC AREA OF INTEREST]",
    tags: ["research", "analysis", "academic"],
    rating: 4.6,
    uses: 567
  },
  {
    id: "5",
    title: "Email Marketing Campaign",
    category: "Business & Marketing",
    description: "Create effective email marketing campaigns with high conversion potential",
    prompt: "Create an email marketing campaign for [PRODUCT/SERVICE]. Include:\n• Subject line variations (3 options)\n• Compelling email body with clear value proposition\n• Personalization elements\n• Strong call-to-action\n• Mobile-optimized format\n• A/B testing suggestions\n• Target audience: [AUDIENCE]\n• Campaign goal: [OBJECTIVE]\n• Tone: [BRAND VOICE]",
    tags: ["email", "marketing", "conversion"],
    rating: 4.8,
    uses: 1456
  },
  {
    id: "6",
    title: "Creative Story Generator",
    category: "Creative Writing",
    description: "Generate creative stories with compelling characters and plots",
    prompt: "Write a creative story with the following elements:\n• Genre: [GENRE]\n• Setting: [TIME/PLACE]\n• Main character: [CHARACTER DESCRIPTION]\n• Central conflict: [CONFLICT TYPE]\n• Word count: [LENGTH]\n• Include dialogue, descriptive scenes, and character development\n• Create an engaging opening and satisfying conclusion\n• Tone: [MOOD/ATMOSPHERE]",
    tags: ["creative", "storytelling", "fiction"],
    rating: 4.5,
    uses: 789
  }
];

export default function PromptLibrary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { toast } = useToast();

  const filteredPrompts = SAMPLE_PROMPTS.filter(prompt => {
    const matchesSearch = prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prompt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prompt.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === "All" || prompt.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleCopyPrompt = async (prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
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

  return (
    <div>
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center gap-3">
          <Library className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold text-foreground">Prompt Library</h2>
            <p className="text-muted-foreground mt-1">
              Explore ready-made prompts for common tasks
            </p>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search prompts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="search-prompts"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {PROMPT_CATEGORIES.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                data-testid={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{SAMPLE_PROMPTS.length}</p>
              <p className="text-sm text-muted-foreground">Total Prompts</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{PROMPT_CATEGORIES.length - 1}</p>
              <p className="text-sm text-muted-foreground">Categories</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">
                {SAMPLE_PROMPTS.reduce((sum, p) => sum + p.uses, 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Uses</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">
                {(SAMPLE_PROMPTS.reduce((sum, p) => sum + p.rating, 0) / SAMPLE_PROMPTS.length).toFixed(1)}
              </p>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Prompts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredPrompts.map(prompt => (
            <Card key={prompt.id} className="h-full">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{prompt.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {prompt.description}
                    </p>
                  </div>
                  <Badge variant="secondary">{prompt.category}</Badge>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{prompt.rating}</span>
                  </div>
                  <span>{prompt.uses.toLocaleString()} uses</span>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-background p-3 rounded-lg border border-border">
                    <pre className="text-sm whitespace-pre-wrap text-card-foreground">
                      {prompt.prompt.length > 200 
                        ? `${prompt.prompt.substring(0, 200)}...` 
                        : prompt.prompt
                      }
                    </pre>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {prompt.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleCopyPrompt(prompt.prompt)}
                      className="flex-1"
                      data-testid={`copy-prompt-${prompt.id}`}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Prompt
                    </Button>
                    <Button
                      variant="outline"
                      data-testid={`view-prompt-${prompt.id}`}
                    >
                      View Full
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPrompts.length === 0 && (
          <div className="text-center py-12">
            <Library className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-card-foreground mb-2">No prompts found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or category filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
