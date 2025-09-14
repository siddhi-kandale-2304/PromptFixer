import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  HelpCircle, 
  Edit3, 
  Library, 
  BarChart3, 
  History, 
  Trophy 
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Smart Questioning", href: "/smart-questioning", icon: HelpCircle },
  { name: "Prompt Enhancer", href: "/prompt-enhancer", icon: Edit3 },
  { name: "Prompt Library", href: "/prompt-library", icon: Library },
  { name: "Token Tracker", href: "/token-tracker", icon: BarChart3 },
  { name: "Prompt History", href: "/prompt-history", icon: History },
  { name: "Daily Challenge", href: "/daily-challenge", icon: Trophy },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-2xl font-bold text-sidebar-foreground">PromptMate</h1>
        <p className="text-sm text-sidebar-foreground/70 mt-1">AI Prompt Optimization</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <button 
                    className={`sidebar-button w-full flex items-center px-4 py-3 text-left rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                        : 'text-sidebar-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground hover:translate-x-1'
                    }`}
                    data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </button>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-sidebar-border">
        <div className="bg-sidebar-primary/10 p-4 rounded-lg">
          <h3 className="font-semibold text-sm text-sidebar-foreground mb-2">Usage Today</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-sidebar-foreground/70">Prompts Enhanced</span>
              <span className="font-medium" data-testid="daily-prompts-enhanced">0</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-sidebar-foreground/70">Tokens Saved</span>
              <span className="font-medium text-sidebar-primary" data-testid="daily-tokens-saved">0</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
