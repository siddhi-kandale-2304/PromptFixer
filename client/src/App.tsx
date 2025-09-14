import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MainLayout } from "@/components/layout/main-layout";
import Dashboard from "./pages/dashboard";
import SmartQuestioning from "./pages/smart-questioning";
import PromptEnhancer from "./pages/prompt-enhancer";
import PromptLibrary from "./pages/prompt-library";
import TokenTracker from "./pages/token-tracker";
import PromptHistory from "./pages/prompt-history";
import DailyChallenge from "./pages/daily-challenge";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <MainLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/smart-questioning" component={SmartQuestioning} />
        <Route path="/prompt-enhancer" component={PromptEnhancer} />
        <Route path="/prompt-library" component={PromptLibrary} />
        <Route path="/token-tracker" component={TokenTracker} />
        <Route path="/prompt-history" component={PromptHistory} />
        <Route path="/daily-challenge" component={DailyChallenge} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
