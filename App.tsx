import React, { useState, useEffect } from 'react';
import type { Event } from './types/Event';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import Timeline from './components/Timeline';
import EventModal from './components/EventModal';
import './App.css';


const App: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    fetch('/events.json')
      .then(res => res.json())
      .then(setEvents)
      .catch(console.error);
  }, []);

  return (
    <>
      <Header />
      <FilterPanel />
      <Timeline events={events} onSelect={setSelectedEvent} />
      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    </>
  );
};

export default App;
