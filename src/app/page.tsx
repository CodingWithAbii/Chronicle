
"use client";

import * as React from "react";
import { format, isSameDay } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { PlusCircle } from "lucide-react";

import type { JournalEntry } from "@/types";
import { useJournal } from "@/hooks/use-journal";
import { JournalHeader } from "@/components/journal-header";
import { EntryEditor } from "@/components/entry-editor";
import { EntryCard } from "@/components/entry-card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ChroniclePage() {
  const { entries, addEntry, updateEntry, deleteEntry } = useJournal();
  
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined);
  const [view, setView] = React.useState<"list" | "editor">("list");
  const [editingEntry, setEditingEntry] = React.useState<JournalEntry | null>(null);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
    setSelectedDate(new Date());
  }, []);
  
  const entriesForSelectedDate = React.useMemo(() => {
    if (!selectedDate) return [];
    return entries
      .filter((entry) => isSameDay(new Date(entry.date), selectedDate))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [entries, selectedDate]);

  const entryDates = React.useMemo(() => entries.map(e => new Date(e.date)), [entries]);

  const handleSelectDate = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setView("list");
      setEditingEntry(null);
    }
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setView("editor");
  };

  const handleAddNew = () => {
    setEditingEntry(null);
    setView("editor");
  };

  const handleSave = (entryData: Omit<JournalEntry, "id" | "date">) => {
    if (!selectedDate) return;
    const entryToSave = {
      ...entryData,
      date: format(selectedDate, "yyyy-MM-dd'T'HH:mm:ss"),
    };

    if (editingEntry) {
      updateEntry({ ...editingEntry, ...entryToSave });
    } else {
      addEntry(entryToSave);
    }
    setView("list");
    setEditingEntry(null);
  };

  const handleCancel = () => {
    setView("list");
    setEditingEntry(null);
  };
  
  const formattedDate = selectedDate ? format(selectedDate, "MMMM d, yyyy") : '...';

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <JournalHeader entries={entries} onSelectEntry={(entry) => handleSelectDate(new Date(entry.date))} />
      <main className="flex-1 w-full container mx-auto p-4 md:p-6">
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-[350px_1fr]">
          <aside className="space-y-6 md:sticky md:top-20 h-fit">
            <Card className="shadow-md">
              <CardContent className="p-0">
                {isClient ? (
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleSelectDate}
                    modifiers={{有条目: entryDates}}
                    modifiersClassNames={{有条目: "bg-secondary"}}
                    className="w-full scale-95"
                  />
                ) : (
                  <div className="p-3">
                    <div className="flex justify-between items-center mb-4">
                      <Skeleton className="h-8 w-24" />
                      <div className="flex gap-1">
                        <Skeleton className="h-7 w-7" />
                        <Skeleton className="h-7 w-7" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="grid grid-cols-7 gap-2">
                        {[...Array(7)].map((_, i) => <Skeleton key={i} className="h-9 w-9" />)}
                      </div>
                      {[...Array(5)].map((_, weekIndex) => (
                        <div key={weekIndex} className="grid grid-cols-7 gap-2">
                          {[...Array(7)].map((_, dayIndex) => <Skeleton key={dayIndex} className="h-9 w-9" />)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </aside>

          <section className="min-h-[600px]">
            <AnimatePresence mode="wait">
              {view === "editor" ? (
                <motion.div
                  key="editor"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <EntryEditor
                    entry={editingEntry}
                    onSave={handleSave}
                    onCancel={handleCancel}
                    selectedDate={selectedDate || new Date()}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h2 className="text-2xl font-headline font-semibold text-center md:text-left">
                      Entries for <span className="text-primary-foreground/80">{formattedDate}</span>
                    </h2>
                    <Button onClick={handleAddNew} size="lg" className="font-semibold w-full md:w-auto">
                      <PlusCircle className="mr-2 h-5 w-5" /> New Entry
                    </Button>
                  </div>

                  {entriesForSelectedDate.length > 0 ? (
                    <div className="space-y-4">
                      {entriesForSelectedDate.map((entry) => (
                        <EntryCard
                          key={entry.id}
                          entry={entry}
                          onEdit={handleEdit}
                          onDelete={deleteEntry}
                        />
                      ))}
                    </div>
                  ) : (
                    <Card className="flex flex-col items-center justify-center text-center p-12 border-dashed shadow-none">
                      <h3 className="text-lg font-semibold text-muted-foreground">No entries for this day.</h3>
                      <p className="text-sm text-muted-foreground mt-1">Why not write down a new memory?</p>
                      <Button onClick={handleAddNew} className="mt-4">
                        Create First Entry
                      </Button>
                    </Card>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}
