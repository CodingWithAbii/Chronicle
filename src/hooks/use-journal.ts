"use client";

import * as React from "react";
import { v4 as uuidv4 } from "uuid";
import type { JournalEntry } from "@/types";

const LOCAL_STORAGE_KEY = "chronicle-entries";

export function useJournal() {
  const [entries, setEntries] = React.useState<JournalEntry[]>([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (item) {
        setEntries(JSON.parse(item));
      }
    } catch (error) {
      console.warn("Could not retrieve journal entries from localStorage", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  React.useEffect(() => {
    if (isLoaded) {
      try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries));
      } catch (error) {
        console.warn("Could not save journal entries to localStorage", error);
      }
    }
  }, [entries, isLoaded]);
  
  const addEntry = (entryData: Omit<JournalEntry, "id">) => {
    const newEntry: JournalEntry = {
      ...entryData,
      id: uuidv4(),
    };
    setEntries((prevEntries) => [newEntry, ...prevEntries]);
  };

  const updateEntry = (updatedEntry: JournalEntry) => {
    setEntries((prevEntries) =>
      prevEntries.map((entry) =>
        entry.id === updatedEntry.id ? updatedEntry : entry
      )
    );
  };

  const deleteEntry = (id: string) => {
    setEntries((prevEntries) => prevEntries.filter((entry) => entry.id !== id));
  };
  
  React.useEffect(() => {
    // Clarity script - should only run on the client
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","gq3o9z5r2t");
  }, []);

  return { entries, addEntry, updateEntry, deleteEntry, isLoaded };
}