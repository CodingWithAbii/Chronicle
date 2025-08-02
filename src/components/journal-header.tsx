
"use client";

import * as React from "react";
import { BookOpen, Search, Loader2 } from "lucide-react";

import type { JournalEntry } from "@/types";
import { enhanceSearch } from "@/ai/flows/enhance-search";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchResultsDialog } from "@/components/search-results-dialog";

interface JournalHeaderProps {
  entries: JournalEntry[];
  onSelectEntry: (entry: JournalEntry) => void;
}

export function JournalHeader({ entries, onSelectEntry }: JournalHeaderProps) {
  const [query, setQuery] = React.useState("");
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchResults, setSearchResults] = React.useState<JournalEntry[]>([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsSearching(true);
    try {
      const { enhancedQuery } = await enhanceSearch({ query });
      const searchTerms = enhancedQuery.toLowerCase().split(/\s+/).filter(Boolean);
      const results = entries.filter(entry => {
        const entryText = `${entry.title} ${entry.content}`.toLowerCase();
        return searchTerms.some(term => entryText.includes(term));
      });
      setSearchResults(results);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Failed to perform enhanced search:", error);
      toast({
        title: "Search Error",
        description: "Could not perform enhanced search. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectAndClose = (entry: JournalEntry) => {
    onSelectEntry(entry);
    setIsDialogOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto flex flex-col md:flex-row h-auto md:h-20 items-center justify-between gap-4 p-4 md:px-6">
          <div className="flex items-center gap-3 self-start md:self-center">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline tracking-tight">
              Chronicle
            </h1>
          </div>
          <div className="w-full md:flex-1 md:max-w-sm">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search entries with AI..."
                className="w-full pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isSearching}
              />
              {isSearching && (
                <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin" />
              )}
            </form>
          </div>
        </div>
      </header>
      <SearchResultsDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        results={searchResults}
        onSelectEntry={handleSelectAndClose}
      />
    </>
  );
}
