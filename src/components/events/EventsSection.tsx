"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { Event } from "@/types/events";
import EventCard from "@/components/events/EventCard";
import FilterBar from "@/components/events/FilterBar";

export default function EventsSection({ events }: { events: Event[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedMode, setSelectedMode] = useState("ALL");

  const categories = useMemo(() => {
    const list = new Set(events.map((e) => e.category));
    return Array.from(list);
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch = 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.speaker.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === "All" || event.category === selectedCategory;
        
      const matchesMode = 
        selectedMode === "ALL" || event.mode === selectedMode;

      return matchesSearch && matchesCategory && matchesMode;
    });
  }, [events, searchQuery, selectedCategory, selectedMode]);

  return (
    <div className="flex flex-col">
      <FilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedMode={selectedMode}
        setSelectedMode={setSelectedMode}
        categories={categories}
      />

      <div className="mb-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="type-kicker text-primary">{filteredEvents.length} EXPERIENCES REVEALED</span>
          <span className="h-px w-24 bg-primary/20 hidden md:block" />
        </div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant/70">
          <SlidersHorizontal size={14} className="text-primary" />
          Sorted by Date
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 relative z-10 pointer-events-auto"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredEvents.map((event) => (
            <motion.div
              layout
              key={event.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 400, damping: 30 }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredEvents.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="mb-6 rounded-full bg-surface-container-highest/20 p-8">
            <SlidersHorizontal size={40} className="text-on-surface-variant/30" />
          </div>
          <h3 className="type-heading text-2xl mb-4">No matching events found</h3>
          <p className="text-on-surface-variant max-w-md mx-auto mb-12">
            Try adjusting your search criteria, choosing a different mode, or expanding your category selection to explore more.
          </p>
          <button 
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setSelectedMode("ALL");
            }}
            className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-on-primary-fixed shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-1"
          >
            RESET ALL FILTERS
            <ArrowUpRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
