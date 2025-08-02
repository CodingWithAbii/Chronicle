"use client";

import { format } from "date-fns";
import type { JournalEntry } from "@/types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "./ui/button";

interface SearchResultsDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  results: JournalEntry[];
  onSelectEntry: (entry: JournalEntry) => void;
}

export function SearchResultsDialog({
  isOpen,
  onOpenChange,
  results,
  onSelectEntry,
}: SearchResultsDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Search Results</DialogTitle>
          <DialogDescription>
            {results.length} {results.length === 1 ? "entry" : "entries"} found.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-4">
            {results.length > 0 ? (
              results.map((entry) => (
                <div
                  key={entry.id}
                  className="p-4 border rounded-lg hover:bg-secondary transition-colors"
                >
                  <button
                    onClick={() => onSelectEntry(entry)}
                    className="w-full text-left focus:outline-none"
                  >
                    <p className="font-semibold font-headline">{entry.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(entry.date), "MMMM d, yyyy")}
                    </p>
                    <p className="mt-2 text-sm text-foreground/80 line-clamp-2">
                      {entry.content}
                    </p>
                  </button>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No matching entries found.
              </p>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
