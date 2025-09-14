import { Prompt } from "@shared/schema";

export interface PromptHistoryEntry {
  id: string;
  title: string;
  preview: string;
  timestamp: string;
  tokensSaved: number;
  moneySavedUSD: number;
  originalPrompt: string;
  optimizedPrompt?: string;
}

export class PromptHistoryManager {
  private static readonly STORAGE_KEY = 'promptmate_history';
  private static readonly MAX_ENTRIES = 50;

  static savePrompt(prompt: string, optimizedPrompt: string, tokensSaved: number, moneySavedUSD: number): void {
    const entry: PromptHistoryEntry = {
      id: Date.now().toString(),
      title: this.generateTitle(prompt),
      preview: prompt.substring(0, 100) + (prompt.length > 100 ? '...' : ''),
      timestamp: new Date().toISOString(),
      tokensSaved,
      moneySavedUSD,
      originalPrompt: prompt,
      optimizedPrompt
    };

    const history = this.getHistory();
    history.unshift(entry);
    
    // Keep only the most recent entries
    const trimmedHistory = history.slice(0, this.MAX_ENTRIES);
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(trimmedHistory));
  }

  static getHistory(): PromptHistoryEntry[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load prompt history:', error);
      return [];
    }
  }

  static clearHistory(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  static getEntry(id: string): PromptHistoryEntry | undefined {
    const history = this.getHistory();
    return history.find(entry => entry.id === id);
  }

  static deleteEntry(id: string): void {
    const history = this.getHistory();
    const filtered = history.filter(entry => entry.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
  }

  private static generateTitle(prompt: string): string {
    const words = prompt.trim().split(/\s+/);
    const titleWords = words.slice(0, 6);
    let title = titleWords.join(' ');
    
    if (words.length > 6) {
      title += '...';
    }
    
    return title || 'Untitled Prompt';
  }

  static getStats(): { total: number; totalSaved: number } {
    const history = this.getHistory();
    return {
      total: history.length,
      totalSaved: history.reduce((sum, entry) => sum + entry.moneySavedUSD, 0)
    };
  }

  static convertFromPrompt(prompt: Prompt): PromptHistoryEntry {
    return {
      id: prompt.id,
      title: prompt.title,
      preview: prompt.originalPrompt.substring(0, 100) + (prompt.originalPrompt.length > 100 ? '...' : ''),
      timestamp: prompt.createdAt?.toISOString() || new Date().toISOString(),
      tokensSaved: prompt.tokensSaved || 0,
      moneySavedUSD: prompt.moneySavedUsd || 0,
      originalPrompt: prompt.originalPrompt,
      optimizedPrompt: prompt.optimizedPrompt || undefined
    };
  }
}
